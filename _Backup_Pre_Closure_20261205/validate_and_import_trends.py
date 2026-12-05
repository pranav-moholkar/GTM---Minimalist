"""Google Trends Manual CSV Ingestion & Validation Pipeline (GTR001-GTR012).

Supports both the Minimalist canonical 8+ field CSV template and native
Google Trends multiTimeline.csv / geoMap.csv exports. Never fabricates data
and never converts relative 0-100 indices into search volumes.
"""
from __future__ import annotations

import argparse
import csv
import io
import json
import re
from dataclasses import dataclass, asdict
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

ALLOWED_CATEGORIES = {"All categories", "Beauty & Fitness", "Health"}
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
    row_num: int
    rule_id: str
    severity: str
    keyword: str
    message: str


def normalize_geography(raw: str) -> tuple[str, str | None]:
    """Normalize raw geography into 'India' or 'India - <Canonical>' or warn."""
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
    """Validate Google Trends 0-100 relative index strictly (handles '<1' token)."""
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


def detect_and_unpivot_google_export(text: str, default_url: str, default_extract: str) -> list[dict]:
    """Support native Google Trends multiTimeline.csv / geoMap.csv OR canonical schema."""
    lines = text.splitlines()
    # Strip leading 'Category: All categories' preamble lines from official Trends CSVs
    header_idx = 0
    for i, ln in enumerate(lines[:10]):
        if ln.strip().startswith(("keyword_id,", "keyword,", "Month,", "Week,", "Day,", "Region,", "Subregion,")):
            header_idx = i
            break
    body = "\n".join(lines[header_idx:])
    reader = list(csv.DictReader(io.StringIO(body)))
    if not reader:
        return []
    cols = set(reader[0].keys())
    if {"keyword", "date", "geography", "interest_index"}.issubset(cols):
        return reader

    # Unpivot native Google Trends wide CSV (e.g., Month / Week + keyword: (India) columns)
    time_col = next((c for c in ("Month", "Week", "Day", "Region", "Subregion") if c in cols), None)
    if not time_col:
        return []
    rows_out: list[dict] = []
    for row in reader:
        raw_period = (row.get(time_col) or "").strip()
        is_geo = time_col in {"Region", "Subregion"}
        for col_name, val in row.items():
            if col_name == time_col:
                continue
            kw_clean = re.sub(r":\s*\([^)]*\)\s*$", "", col_name).strip()
            rows_out.append({
                "keyword": kw_clean,
                "date": "ALL_PERIODS_5Y" if is_geo else raw_period,
                "geography": raw_period if is_geo else "India",
                "interest_index": val,
                "category": "All categories",
                "search_type": "Web Search",
                "source_url": default_url,
                "extraction_date": default_extract,
            })
    return rows_out


def validate_trends_csv(
    csv_path: Path,
    default_url: str = "https://trends.google.com/trends/",
    default_extract: str = "",
) -> dict:
    """Run VAL01-VAL05 validation checks across a manual Google Trends CSV."""
    text = csv_path.read_text(encoding="utf-8-sig")
    raw_rows = detect_and_unpivot_google_export(
        text, default_url, default_extract or datetime.now().strftime("%Y-%m-%d")
    )
    issues: list[ValidationIssue] = []
    valid_rows: list[dict] = []
    seen_keys: dict[tuple, float | None] = {}

    for idx, row in enumerate(raw_rows, start=2):
        kw_raw = (row.get("keyword") or "").strip()
        kw_low = kw_raw.lower()
        state = (row.get("data_state") or "").strip().lower()

        if state == "unavailable" and (row.get("interest_index") or "").strip().upper() in {"", "N/A", "NONE"}:
            # Explicit unavailable template placeholder: document as unavailable, not corrupt error
            continue

        if kw_low not in SUPPORTED_KEYWORDS:
            issues.append(ValidationIssue(idx, "VAL05", "WARNING", kw_raw, "Keyword not in GTR001-GTR012 registry"))
        dt = (row.get("date") or "").strip()
        if not dt or not DATE_RE.match(dt):
            issues.append(ValidationIssue(idx, "VAL01", "ERROR", kw_raw, f"Missing or invalid ISO date '{dt}'"))
            continue

        geo_norm, geo_note = normalize_geography(row.get("geography", ""))
        if geo_note:
            sev = "ERROR" if not geo_norm else "WARNING"
            issues.append(ValidationIssue(idx, "VAL03", sev, kw_raw, geo_note))
            if sev == "ERROR":
                continue

        val, is_lt1, val_err = parse_interest_index(row.get("interest_index", ""))
        if val_err:
            issues.append(ValidationIssue(idx, "VAL04", "ERROR", kw_raw, val_err))
            continue

        cat = (row.get("category") or "All categories").strip() or "All categories"
        stype = (row.get("search_type") or "Web Search").strip() or "Web Search"
        if cat not in ALLOWED_CATEGORIES:
            issues.append(ValidationIssue(idx, "VAL05", "WARNING", kw_raw, f"Non-standard category '{cat}'"))
        if stype not in ALLOWED_SEARCH_TYPES:
            issues.append(ValidationIssue(idx, "VAL05", "WARNING", kw_raw, f"Non-standard search_type '{stype}'"))

        src_url = (row.get("source_url") or "").strip()
        if "trends.google.com" not in src_url:
            issues.append(ValidationIssue(idx, "VAL05", "WARNING", kw_raw, "Missing canonical trends.google.com source_url"))

        ext_dt = (row.get("extraction_date") or "").strip()
        if not ext_dt or not re.match(r"^\d{4}-\d{2}-\d{2}$", ext_dt):
            issues.append(ValidationIssue(idx, "VAL05", "WARNING", kw_raw, f"Missing/non-ISO extraction_date '{ext_dt}'"))

        comp_key = (kw_low, dt, geo_norm, cat, stype)
        if comp_key in seen_keys:
            prev_val = seen_keys[comp_key]
            sev = "ERROR" if prev_val != val else "WARNING"
            issues.append(
                ValidationIssue(
                    idx, "VAL02", sev, kw_raw,
                    f"Duplicate key {comp_key} (prev={prev_val}, new={val})"
                )
            )
            continue
        seen_keys[comp_key] = val

        valid_rows.append({
            "keyword_id": SUPPORTED_KEYWORDS.get(kw_low, "CUSTOM"),
            "keyword": kw_low,
            "date": dt,
            "geography": geo_norm,
            "interest_index": val,
            "is_less_than_one": is_lt1,
            "category": cat,
            "search_type": stype,
            "source_url": src_url,
            "extraction_date": ext_dt,
            "data_state": "verified_imported",
            "index_type_note": "Relative 0-100 index only — NEVER convert to absolute search volume",
        })

    return {
        "file": str(csv_path),
        "raw_row_count": len(raw_rows),
        "verified_row_count": len(valid_rows),
        "error_count": sum(1 for i in issues if i.severity == "ERROR"),
        "warning_count": sum(1 for i in issues if i.severity == "WARNING"),
        "data_state": "verified_imported" if valid_rows else "unavailable",
        "issues": [asdict(i) for i in issues],
        "verified_rows": valid_rows,
    }


def main() -> None:
    parser = argparse.ArgumentParser(description="Validate & ingest Google Trends CSV export.")
    parser.add_argument("--input", default="D:/p/GTM/Google_Trends_CSV_Import_Template.csv", help="Path to CSV")
    parser.add_argument("--out-json", default="", help="Optional output JSON summary path")
    args = parser.parse_args()

    res = validate_trends_csv(Path(args.input))
    print(json.dumps({k: v for k, v in res.items() if k != "verified_rows"}, indent=2))
    if args.out_json:
        Path(args.out_json).write_text(json.dumps(res, indent=2), encoding="utf-8")


if __name__ == "__main__":
    main()
