"""Reproducible 2-Group Google Trends Integration & Analysis Pipeline.
Reads raw exports from D:/p/GTM/googletrends/ without modifying them,
parses metadata rows, strips trailing dots/percents, distinguishes 0 interest
from missing regional cells, and generates cleaned CSVs, charts, and metrics.
"""
from __future__ import annotations

import json
from pathlib import Path
import numpy as np
import pandas as pd
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

DATA_DIR = Path("D:/p/GTM/data")
OUT_DIR = Path("D:/p/GTM/outputs")

GROUPS = {
    "Group1_Core_Demand": {
        "timeline": Path("D:/p/GTM/googletrends/group1/multiTimeline.csv"),
        "geo": Path("D:/p/GTM/googletrends/group1/geoMap (2).csv"),
    },
    "Group2_Adjacent_Concerns": {
        "timeline": Path("D:/p/GTM/googletrends/group2/multiTimeline (1).csv"),
        "geo": Path("D:/p/GTM/googletrends/group2/geoMap (1).csv"),
    },
}


def read_gt_csv(path: Path) -> tuple[list[str], pd.DataFrame]:
    """Read Google Trends CSV with encoding fallback, preserving metadata lines."""
    text = None
    for enc in ("utf-8-sig", "utf-16", "latin-1"):
        try:
            text = path.read_text(encoding=enc)
            break
        except UnicodeDecodeError:
            continue
    if text is None:
        raise ValueError(f"Unable to decode {path}")
    lines = [ln for ln in text.splitlines() if ln.strip()]
    hdr_idx = 0
    for i, ln in enumerate(lines[:10]):
        if ln.split(",")[0].strip().lower() in ("week", "month", "day", "region", "subregion"):
            hdr_idx = i
            break
    meta = lines[:hdr_idx]
    df = pd.read_csv(path, skiprows=hdr_idx, encoding="utf-8-sig")
    return meta, df


def normalize_val(val) -> tuple[float | None, bool, str]:
    """Distinguish missing (NaN/blank), '<1' trace, 0 interest, and 1-100 index/pct."""
    if pd.isna(val) or str(val).strip() == "":
        return None, False, "missing"
    s = str(val).strip().rstrip("%").strip()
    if s == "<1":
        return 0.5, True, "trace_<1"
    num = float(s)
    if num == 0:
        return 0.0, False, "zero_interest"
    return num, False, "observed"


def clean_kw(raw_col: str) -> str:
    return pd.Series([raw_col]).str.replace(r":\s*\([^)]*\)\s*$", "", regex=True).iloc[0].strip().rstrip(".")


def process_group(group_name: str, cfg: dict) -> dict:
    tl_path, geo_path = cfg["timeline"], cfg["geo"]
    tl_meta, tl_df = read_gt_csv(tl_path)
    geo_meta, geo_df = read_gt_csv(geo_path)

    # 1. Timeline cleaning
    date_col = tl_df.columns[0]
    tl_long = tl_df.melt(id_vars=[date_col], var_name="raw_col", value_name="raw_val")
    tl_long["keyword"] = tl_long["raw_col"].apply(clean_kw)
    parsed = tl_long["raw_val"].apply(normalize_val)
    tl_long["interest_index"] = [p[0] for p in parsed]
    tl_long["is_lt1"] = [p[1] for p in parsed]
    tl_long["value_state"] = [p[2] for p in parsed]
    tl_long["group"] = group_name
    tl_long.rename(columns={date_col: "date"}, inplace=True)
    tl_long["date_dt"] = pd.to_datetime(tl_long["date"])
    tl_long["year"] = tl_long["date_dt"].dt.year
    tl_long["month"] = tl_long["date_dt"].dt.month
    tl_long.to_csv(DATA_DIR / f"{group_name.lower()}_timeline_cleaned.csv", index=False)

    # Timeline summary stats per keyword
    tl_stats = []
    for kw, sub in tl_long.groupby("keyword"):
        sub_s = sub.sort_values("date_dt")
        vals = sub_s["interest_index"].dropna()
        pk_row = sub_s.loc[vals.idxmax()] if len(vals) else None
        h1_mean = sub_s[sub_s["year"].isin([2022, 2023])]["interest_index"].mean()
        h2_mean = sub_s[sub_s["year"].isin([2024, 2025, 2026])]["interest_index"].mean()
        tl_stats.append({
            "keyword": kw,
            "weeks": int(len(sub_s)),
            "mean": round(float(vals.mean()), 2),
            "median": round(float(vals.median()), 2),
            "std": round(float(vals.std()), 2),
            "max": round(float(vals.max()), 1),
            "peak_date": str(pk_row["date"]) if pk_row is not None else None,
            "zero_weeks": int((sub_s["value_state"] == "zero_interest").sum()),
            "missing_weeks": int((sub_s["value_state"] == "missing").sum()),
            "mean_2022_23": round(float(h1_mean), 2) if pd.notna(h1_mean) else None,
            "mean_2024_26": round(float(h2_mean), 2) if pd.notna(h2_mean) else None,
        })

    # Plot 1: Weekly interest-over-time
    fig, ax = plt.subplots(figsize=(10.5, 4.8))
    for kw, sub in tl_long.groupby("keyword"):
        sub_s = sub.sort_values("date_dt")
        ax.plot(sub_s["date_dt"], sub_s["interest_index"], label=kw, linewidth=1.5)
    ax.set_title(f"{group_name.replace('_', ' ')} — Weekly Relative Search Interest (India, 0–100)")
    ax.set_ylabel("Google Trends Relative Index (0–100)")
    ax.set_xlabel("Week")
    ax.legend(frameon=False, fontsize=8.5, ncol=2)
    ax.grid(axis="y", alpha=0.25)
    fig.tight_layout()
    fig.savefig(OUT_DIR / f"{group_name.lower()}_weekly_trends.png", dpi=150)
    plt.close(fig)

    # Plot 2: Keyword comparison bar chart (mean & max)
    st_df = pd.DataFrame(tl_stats).sort_values("mean", ascending=True)
    fig, ax = plt.subplots(figsize=(8.5, 4.0))
    y = np.arange(len(st_df))
    ax.barh(y - 0.18, st_df["mean"], height=0.35, label="5Y Mean Index", color="#0f766e")
    ax.barh(y + 0.18, st_df["max"], height=0.35, label="5Y Peak Index", color="#94a3b8")
    ax.set_yticks(y)
    ax.set_yticklabels(st_df["keyword"], fontsize=9)
    ax.set_xlabel("Relative Index (0–100)")
    ax.set_title(f"{group_name.replace('_', ' ')} — Mean vs. Peak Relative Interest")
    ax.legend(frameon=False, fontsize=8.5)
    fig.tight_layout()
    fig.savefig(OUT_DIR / f"{group_name.lower()}_keyword_comparison.png", dpi=150)
    plt.close(fig)

    # 2. GeoMap cleaning
    reg_col = geo_df.columns[0]
    geo_long = geo_df.melt(id_vars=[reg_col], var_name="raw_col", value_name="raw_val")
    geo_long["keyword"] = geo_long["raw_col"].apply(clean_kw)
    gparsed = geo_long["raw_val"].apply(normalize_val)
    geo_long["share_pct"] = [p[0] for p in gparsed]
    geo_long["value_state"] = [p[2] for p in gparsed]
    geo_long["group"] = group_name
    geo_long.rename(columns={reg_col: "region"}, inplace=True)
    geo_long.to_csv(DATA_DIR / f"{group_name.lower()}_geo_cleaned.csv", index=False)

    # Geo availability report
    geo_avail = []
    for kw, sub in geo_long.groupby("keyword"):
        obs = sub[sub["value_state"] == "observed"]
        top_reg = obs.sort_values("share_pct", ascending=False).head(3)
        geo_avail.append({
            "keyword": kw,
            "total_regions": int(len(sub)),
            "observed_regions": int(len(obs)),
            "zero_regions": int((sub["value_state"] == "zero_interest").sum()),
            "missing_regions": int((sub["value_state"] == "missing").sum()),
            "top_3_regions": [(r["region"], r["share_pct"]) for _, r in top_reg.iterrows()],
        })

    # Plot 3: Regional heatmap (top 20 regions by non-null count)
    piv = geo_long.pivot(index="region", columns="keyword", values="share_pct")
    piv = piv.loc[piv.notna().sum(axis=1) > 0].head(20)
    if len(piv) > 0:
        fig, ax = plt.subplots(figsize=(9.5, max(4.5, len(piv) * 0.32)))
        im = ax.imshow(piv.fillna(-5).values, aspect="auto", cmap="YlGnBu", vmin=0, vmax=100)
        ax.set_xticks(np.arange(len(piv.columns)))
        ax.set_xticklabels(piv.columns, rotation=25, ha="right", fontsize=8.5)
        ax.set_yticks(np.arange(len(piv.index)))
        ax.set_yticklabels(piv.index, fontsize=8.5)
        for i in range(len(piv.index)):
            for j in range(len(piv.columns)):
                val = piv.iloc[i, j]
                txt = f"{val:.0f}%" if pd.notna(val) else "N/A"
                ax.text(j, i, txt, ha="center", va="center", fontsize=7.5, color="black" if (pd.isna(val) or val < 55) else "white")
        ax.set_title(f"{group_name.replace('_', ' ')} — State/UT Interest Share (%) (N/A = Missing Regional Data)")
        fig.colorbar(im, ax=ax, label="Regional Share (%)")
        fig.tight_layout()
        fig.savefig(OUT_DIR / f"{group_name.lower()}_regional_heatmap.png", dpi=150)
        plt.close(fig)

    return {
        "group": group_name,
        "timeline_date_min": str(tl_long["date"].min()),
        "timeline_date_max": str(tl_long["date"].max()),
        "timeline_meta": tl_meta,
        "geo_meta": geo_meta,
        "timeline_stats": tl_stats,
        "geo_availability": geo_avail,
    }


def main() -> None:
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    summary = [process_group(name, cfg) for name, cfg in GROUPS.items()]
    (DATA_DIR / "trends_2group_summary.json").write_text(json.dumps(summary, indent=2), encoding="utf-8")
    print(json.dumps(summary, indent=2))


if __name__ == "__main__":
    main()
