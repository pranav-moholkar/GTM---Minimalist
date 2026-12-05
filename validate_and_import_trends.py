"""Google Trends Manual CSV Ingestion & Validation Pipeline (Phase 1 Gap Closure).

Features:
- Scans Google_Trends_Raw/ (Batch 1/2/3 multiTimeline.csv & geoMap.csv) OR a single CSV
- Enforces 7 validation checks:
    VAL01: Missing or malformed ISO dates
    VAL02: Duplicate composite keys (keyword, date, geography, category, search_type)
    VAL03: Inconsistent geography normalization
    VAL04: Invalid interest indices (<0, >100, non-numeric, handles '<1' flag)
    VAL05: Missing or unrecognized keywords
    VAL06: Inconsistent date ranges across multi-batch files
    VAL07: CSV encoding issues (UTF-8-SIG / UTF-8 / UTF-16 / Latin-1 fallback check)
- Preserves scores strictly as relative 0-100 indices (NEVER converts to search volumes)
- Retains 'N/A' ('unavailable') cleanly when zero empirical CSVs are supplied
"""
from __future__ import annotations

import argparse
import csv
import io
import json
import re
from dataclasses import asdict, dataclass
from datetime import datetime
from pathlib import Path

SUPPORTED_KEYWORDS: dict[str, str] = {
    "back acne spray": "GTR001",
    "salicylic acid body lotion": "GTR002",
    "salicylic acid body wash": "GTR003",
    "bacne treatment india": "GTR004",
    "body acne": "GTR005",
    "back acne": "GTR006",
    "body acne spray": "GTR007",
    "strawberry legs": "GTR008",
    "body exfoliation": "GTR009",
    "keratosis pilaris": "GTR010",
    "body bumps": "GTR011",
    "ingrown hair": "GTR012",
}

ALLOWED_CATEGORIES = {"Beauty & Fitness", "All categories", "Health"}
ALLOWED_SEARCH_TYPES = {
    "Web Search",
    "Google Shopping",
    "YouTube Search",
    "Image Search",
    "News Search",
}

INDIAN_STATES_UTS = {
    "andaman and nicobar islands", "andhra pradesh", "arunachal pradesh", "assam",
    "bihar", "chandigarh", "chhattisgarh", "dadra and nagar haveli and daman and diu",
    "delhi", "goa", "gujarat", "haryana", "himachal pradesh", "jammu and kashmir",
    "jharkhand", "karnataka", "kerala", "ladakh", "lakshadweep", "madhya pradesh",
    "maharashtra", "manipur", "meghalaya", "mizoram", "nagaland", "odisha",
    "puducherry", "punjab", "rajasthan", "sikkim", "tamil nadu", "telangana",
    "tripura", "uttar pradesh", "uttarakhand", "west bengal",
}

DATE_RE = re.compile(r"^(\d{4}-\d{2}(-\d{2})?|ALL_PERIODS_5Y)$")


@dataclass
class ValidationIssue:
    file: str
    row_num: int
    rule_id: str
    severity: str
    keyword: str
    message: str


def read_csv_with_encoding_check(csv_path: Path) -> tuple[str, str, str | None]:
    """VAL07: Read CSV safely and report non-UTF8 or encoding fallback."""
    raw_bytes = csv_path.read_bytes()
    if raw_bytes.startswith(b"\xff\xfe") or raw_bytes.startswith(b"\xfe\xff"):
        return raw_bytes.decode("utf-16"), "utf-16", "VAL07 WARNING: UTF-16 encoding decoded (export UTF-8 recommended)"
    try:
        return raw_bytes.decode("utf-8-sig"), "utf-8-sig", None
    except UnicodeDecodeError:
        text = raw_bytes.decode("latin-1")
        return text, "latin-1", "VAL07 WARNING: Non-UTF-8 file decoded via latin-1 fallback; verify special chars"


def normalize_geography(raw: str) -> tuple[str, str | None]:
    g = " ".join((raw or "").strip().split())
    if not g:
        return "", "Missing geography value"
    gl = g.lower()
    if gl in {"in", "india", "india (all)"}:
        return "India", None
    if gl.startswith("india - ") or gl.startswith("india-"):
        sub = g.split("-", 1)[1].strip()
        if sub.lower() in INDIAN_STATES_UTS:
            return f"India - {sub.title()}", None
        return g, f"Unrecognized Indian State/UT '{sub}'"
    if gl in INDIAN_STATES_UTS:
        return f"India - {g.title()}", "Normalized bare state name to 'India - <State>'"
    return g, f"Inconsistent or non-India geography '{g}'"


def parse_interest_index(raw: str) -> tuple[float | None, bool, str | None]:
    s = (raw or "").strip()
    if not s or s.upper() in {"N/A", "NA", "NONE", "NULL", "PENDING"}:
        return None, False, "Missing or placeholder interest_index"
    if s == "<1":
        return 0.5, True, None
    try:
        val = float(s)
    except ValueError:
        return None, False, f"Non-numeric interest_index '{s}'"
    if val < 0 or val > 100:
        return None, False, f"Out-of-bounds interest_index {val} (expected 0-100)"
    return round(val, 2), False, None


def detect_and_unpivot_google_export(text: str, default_url: str, default_extract: str, fname: str) -> list[dict]:
    lines = text.splitlines()
    detected_cat = "Beauty & Fitness"
    header_idx = 0
    for i, ln in enumerate(lines[:10]):
        s = ln.strip()
        if s.lower().startswith("category:"):
            detected_cat = s.split(":", 1)[1].strip() or "Beauty & Fitness"
        if s.startswith(("keyword_id,", "keyword,", "Month,", "Week,", "Day,", "Region,", "Subregion,")):
            header_idx = i
            break
    body = "\n".join(lines[header_idx:])
    reader = list(csv.DictReader(io.StringIO(body)))
    if not reader:
        return []
    cols = set(reader[0].keys())
    if {"keyword", "date", "geography", "interest_index"}.issubset(cols):
        return reader

    time_col = next((c for c in ("Month", "Week", "Day", "Region", "Subregion") if c in cols), None)
    if not time_col:
        return []
    is_geo = time_col in {"Region", "Subregion"}
    batch_tag = "Batch_1" if "batch1" in fname.lower() else ("Batch_2" if "batch2" in fname.lower() else ("Batch_3" if "batch3" in fname.lower() else "Unspecified_Batch"))
    rows_out: list[dict] = []
    for row in reader:
        raw_period = (row.get(time_col) or "").strip()
        for col_name, val in row.items():
            if col_name == time_col:
                continue
            kw_clean = re.sub(r":\s*\([^)]*\)\s*$", "", col_name).strip()
            rows_out.append({
                "keyword": kw_clean,
                "date": "ALL_PERIODS_5Y" if is_geo else raw_period,
                "geography": raw_period if is_geo else "India",
                "interest_index": val,
                "category": detected_cat,
                "search_type": "Web Search",
                "source_url": default_url,
                "extraction_date": default_extract,
                "batch_id": batch_tag,
            })
    return rows_out


def validate_trends_files(
    paths: list[Path],
    default_url: str = "https://trends.google.com/trends/explore?geo=IN&date=today%205-y&cat=44",
    default_extract: str = "",
) -> dict:
    issues: list[ValidationIssue] = []
    valid_rows: list[dict] = []
    seen_keys: dict[tuple, float | None] = {}
    batch_date_spans: dict[str, tuple[str, str]] = {}
    raw_count = 0

    for p in paths:
        if not p.exists() or p.suffix.lower() != ".csv":
            continue
        text, enc, enc_warn = read_csv_with_encoding_check(p)
        if enc_warn:
            issues.append(ValidationIssue(p.name, 1, "VAL07", "WARNING", "", enc_warn))

        raw_rows = detect_and_unpivot_google_export(
            text, default_url, default_extract or datetime.now().strftime("%Y-%m-%d"), p.name
        )
        raw_count += len(raw_rows)
        file_ts_dates: list[str] = []

        for idx, row in enumerate(raw_rows, start=2):
            kw_raw = (row.get("keyword") or "").strip()
            kw_low = kw_raw.lower()
            state = (row.get("data_state") or "").strip().lower()

            if state == "unavailable" and (row.get("interest_index") or "").strip().upper() in {"", "N/A", "NONE"}:
                continue

            if not kw_low:
                issues.append(ValidationIssue(p.name, idx, "VAL05", "ERROR", "", "Missing keyword value"))
                continue
            if kw_low not in SUPPORTED_KEYWORDS:
                issues.append(ValidationIssue(p.name, idx, "VAL05", "WARNING", kw_raw, "Keyword outside GTR001-GTR012 whitelist"))

            dt = (row.get("date") or "").strip()
            if not dt or not DATE_RE.match(dt):
                issues.append(ValidationIssue(p.name, idx, "VAL01", "ERROR", kw_raw, f"Missing or invalid ISO date '{dt}'"))
                continue
            if dt != "ALL_PERIODS_5Y":
                file_ts_dates.append(dt)

            geo_norm, geo_note = normalize_geography(row.get("geography", ""))
            if geo_note:
                sev = "ERROR" if not geo_norm else "WARNING"
                issues.append(ValidationIssue(p.name, idx, "VAL03", sev, kw_raw, geo_note))
                if sev == "ERROR":
                    continue

            val, is_lt1, val_err = parse_interest_index(row.get("interest_index", ""))
            if val_err:
                issues.append(ValidationIssue(p.name, idx, "VAL04", "ERROR", kw_raw, val_err))
                continue

            cat = (row.get("category") or "Beauty & Fitness").strip() or "Beauty & Fitness"
            stype = (row.get("search_type") or "Web Search").strip() or "Web Search"
            if cat not in ALLOWED_CATEGORIES:
                issues.append(ValidationIssue(p.name, idx, "VAL05", "WARNING", kw_raw, f"Non-standard category '{cat}'"))
            if stype not in ALLOWED_SEARCH_TYPES:
                issues.append(ValidationIssue(p.name, idx, "VAL05", "WARNING", kw_raw, f"Non-standard search_type '{stype}'"))

            src_url = (row.get("source_url") or "").strip()
            if "trends.google.com" not in src_url:
                issues.append(ValidationIssue(p.name, idx, "VAL05", "WARNING", kw_raw, "Missing canonical trends.google.com source_url"))

            ext_dt = (row.get("extraction_date") or "").strip()
            if not ext_dt or not re.match(r"^\d{4}-\d{2}-\d{2}$", ext_dt):
                issues.append(ValidationIssue(p.name, idx, "VAL05", "WARNING", kw_raw, f"Missing/non-ISO extraction_date '{ext_dt}'"))

            comp_key = (kw_low, dt, geo_norm, cat, stype)
            if comp_key in seen_keys:
                prev_val = seen_keys[comp_key]
                sev = "ERROR" if prev_val != val else "WARNING"
                issues.append(ValidationIssue(p.name, idx, "VAL02", sev, kw_raw, f"Duplicate key {comp_key} (prev={prev_val}, new={val})"))
                continue
            seen_keys[comp_key] = val

            valid_rows.append({
                "keyword_id": SUPPORTED_KEYWORDS.get(kw_low, "CUSTOM"),
                "keyword": kw_low,
                "date": dt,
                "geography": geo_norm,
                "interest_index": val if not is_lt1 else "<1 (0.5 flag)",
                "numeric_index_for_plot": val,
                "is_less_than_one": is_lt1,
                "category": cat,
                "search_type": stype,
                "batch_id": row.get("batch_id", "Unspecified_Batch"),
                "anchor_keyword": "salicylic acid body wash",
                "source_url": src_url,
                "extraction_date": ext_dt,
                "data_state": "verified_imported",
            })

        if file_ts_dates:
            batch_date_spans[p.name] = (min(file_ts_dates), max(file_ts_dates))

    # VAL06: Inconsistent date ranges across time-series files
    if len(batch_date_spans) > 1:
        spans = set(batch_date_spans.values())
        if len(spans) > 1:
            issues.append(ValidationIssue(
                "CROSS_FILE", 0, "VAL06", "ERROR", "ALL_BATCHES",
                f"Inconsistent time-series date ranges across imported CSVs: {batch_date_spans}"
            ))

    return {
        "files_scanned": [str(p) for p in paths],
        "raw_row_count": raw_count,
        "verified_row_count": len(valid_rows),
        "error_count": sum(1 for i in issues if i.severity == "ERROR"),
        "warning_count": sum(1 for i in issues if i.severity == "WARNING"),
        "data_state": "verified_imported" if valid_rows else "unavailable",
        "issues": [asdict(i) for i in issues],
        "verified_rows": valid_rows,
    }


def write_cleaned_csv(res: dict, out_csv: Path) -> None:
    cols = [
        "keyword_id", "keyword", "date", "geography", "interest_index",
        "category", "search_type", "batch_id", "anchor_keyword",
        "source_url", "extraction_date", "data_state", "notes",
    ]
    with out_csv.open("w", encoding="utf-8", newline="") as f:
        w = csv.DictWriter(f, fieldnames=cols)
        w.writeheader()
        if res["verified_rows"]:
            for r in res["verified_rows"]:
                w.writerow({c: r.get(c, "") for c in cols})
        else:
            for kw, kid in sorted(SUPPORTED_KEYWORDS.items(), key=lambda kv: kv[1]):
                w.writerow({
                    "keyword_id": kid,
                    "keyword": kw,
                    "date": "",
                    "geography": "India",
                    "interest_index": "N/A",
                    "category": "Beauty & Fitness",
                    "search_type": "Web Search",
                    "batch_id": "Batch_1/2/3",
                    "anchor_keyword": "salicylic acid body wash",
                    "source_url": "https://trends.google.com/trends/explore?geo=IN&date=today%205-y&cat=44",
                    "extraction_date": "",
                    "data_state": "unavailable",
                    "notes": "HTTP 429 API blocked; zero CSV rows supplied — retained strictly as N/A",
                })


def main() -> None:
    parser = argparse.ArgumentParser(description="Validate & ingest Google Trends CSVs (Batches 1-3).")
    parser.add_argument("--input", default="D:/p/GTM/Google_Trends_CSV_Import_Template.csv", help="Single CSV path")
    parser.add_argument("--raw-dir", default="", help="Optional Google_Trends_Raw folder to scan")
    parser.add_argument("--out-csv", default="D:/p/GTM/Google_Trends_Cleaned.csv", help="Cleaned output CSV")
    parser.add_argument("--out-json", default="", help="Optional summary JSON path")
    args = parser.parse_args()

    if args.raw_dir and Path(args.raw_dir).exists():
        paths = sorted(Path(args.raw_dir).glob("*.csv"))
        if not paths:
            paths = [Path(args.input)]
    else:
        paths = [Path(args.input)]

    res = validate_trends_files(paths)
    if args.out_csv:
        write_cleaned_csv(res, Path(args.out_csv))
    print(json.dumps({k: v for k, v in res.items() if k != "verified_rows"}, indent=2))
    if args.out_json:
        Path(args.out_json).write_text(json.dumps(res, indent=2), encoding="utf-8")


if __name__ == "__main__":
    main()
