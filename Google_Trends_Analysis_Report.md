# Google Trends 2-Group Analysis Report — Minimalist Body Clarifying GTM

**Data Sources (Preserved Raw in `D:\p\GTM\googletrends\`):**
- **Group 1 – Core Demand:** [multiTimeline.csv](file:///d:/p/GTM/googletrends/group1/multiTimeline.csv), [geoMap (2).csv](file:///d:/p/GTM/googletrends/group1/geoMap%20(2).csv)
- **Group 2 – Adjacent Skin Concerns:** [multiTimeline (1).csv](file:///d:/p/GTM/googletrends/group2/multiTimeline%20(1).csv), [geoMap (1).csv](file:///d:/p/GTM/googletrends/group2/geoMap%20(1).csv)
- **Pipeline & Cleaned Outputs:** [trends_2group_pipeline.py](file:///d:/p/GTM/trends_2group_pipeline.py) | `D:\p\GTM\data\` | `D:\p\GTM\outputs\`
- **Scope:** India · `2021-12-05` to `2026-11-29` (`261` weeks) · `Category: All categories` · Shared Anchor: **`Body acne`**

> [!IMPORTANT]
> Google Trends scores are **relative indices (`0–100`)** within each comparison group—**not** absolute search volumes. `geoMap` values represent **regional percentage shares** across available terms, and blank cells represent **missing regional data** (below threshold), distinct from `0` interest.

---

## A. Trend Analysis (Weekly Interest, Growth, Volatility & Peaks)

### Group 1 – Core Demand (`261` Weeks)
| Keyword | 5Y Mean | Median | Std Dev | 5Y Peak (Date) | Zero Weeks | 2022–23 Mean | 2024–26 Mean |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **`Body acne` (Anchor)** | `61.98` | `62.0` | `14.32` | `100.0` (`2026-03-08`) | `0` | `53.87` | `68.38` (`+26.9%`) |
| **`Salicylic acid body wash`** | `19.31` | `19.0` | `8.03` | `43.0` (`2026-03-08`) | `7` | `14.58` | `23.03` (`+58.0%`) |
| `Back acne` | `0.05` | `0.0` | `0.50` | `5.0` (`2026-06-28`) | `258` | `0.04` | `0.07` |
| `Body acne spray` | `0.02` | `0.0` | `0.31` | `5.0` (`2024-11-17`) | `260` | `0.00` | `0.03` |
| `Body bumps` | `0.00` | `0.0` | `0.00` | `0.0` (`—`) | `261` | `0.00` | `0.00` |

### Group 2 – Adjacent Skin Concerns (`261` Weeks)
| Keyword | 5Y Mean | Median | Std Dev | 5Y Peak (Date) | Zero Weeks | 2022–23 Mean | 2024–26 Mean |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **`Body acne` (Anchor)** | `16.59` | `16.0` | `3.81` | `27.0` (`2026-03-08`) | `0` | `14.44` | `18.29` (`+26.7%`) |
| `Keratosis pilaris` | `9.12` | `8.0` | `5.94` | `100.0` (`2021-12-26`) | `0` | `8.77` | `8.84` (`+0.8%`) |
| `Ingrown hair` | `6.42` | `6.0` | `1.10` | `11.0` (`2024-03-17`) | `0` | `6.25` | `6.58` (`+5.3%`) |
| `Strawberry legs` | `5.49` | `5.0` | `2.13` | `14.0` (`2022-07-03`) | `1` | `7.13` | `4.43` (`-37.9%`) |
| `Body exfoliation` | `0.10` | `0.0` | `0.37` | `3.0` (`2026-03-29`) | `240` | `0.07` | `0.12` |

- **Visualizations Generated:**
  - [group1_core_demand_weekly_trends.png](file:///d:/p/GTM/outputs/group1_core_demand_weekly_trends.png) & [group1_core_demand_keyword_comparison.png](file:///d:/p/GTM/outputs/group1_core_demand_keyword_comparison.png)
  - [group2_adjacent_concerns_weekly_trends.png](file:///d:/p/GTM/outputs/group2_adjacent_concerns_weekly_trends.png) & [group2_adjacent_concerns_keyword_comparison.png](file:///d:/p/GTM/outputs/group2_adjacent_concerns_keyword_comparison.png)

---

## B. Geographic Analysis & Regional Availability Report (`36` States/UTs)

- **Group 1 Regional Availability:** `Body acne` (`35/36` observed, `1` missing), `Salicylic acid body wash` (`32/36` observed, `4` missing; top shares: Andhra Pradesh `27%`, Jharkhand `26%`, Madhya Pradesh `26%`), `Back acne` (`0` observed, `34` missing, `2` trace), `Body acne spray` (`0` observed, `36` missing), `Body bumps` (`0` observed, `36` missing).
- **Group 2 Regional Availability:** `Keratosis pilaris` (`33/36` observed, `3` missing; top: Andaman & Nicobar `35%`, Manipur `32%`, Puducherry `32%`), `Ingrown hair` (`32/36` observed, `4` missing; top: Goa `24%`, Mizoram `23%`, J&K `20%`), `Strawberry legs` (`32/36` observed, `4` missing; top: Chandigarh `19%`, Haryana `19%`, Delhi `18%`), `Body exfoliation` (`21/36` observed, `15` missing).
- **Regional Heatmaps:** [group1_core_demand_regional_heatmap.png](file:///d:/p/GTM/outputs/group1_core_demand_regional_heatmap.png) & [group2_adjacent_concerns_regional_heatmap.png](file:///d:/p/GTM/outputs/group2_adjacent_concerns_regional_heatmap.png).

---

## C. Market Insights & GTM Implications

1. **Core Problem Demand (`Body acne`):** `Body acne` is the dominant problem-level search term (`mean 61.98` in Group 1, growing `+26.9%` from `2022–23` to `2024–26`).
2. **Existing Product/Category Interest (`Salicylic acid body wash`):** `Salicylic acid body wash` grew `+58.0%` (`14.58` -> `23.03`), whereas `Body acne spray` (`mean 0.02`, `260/261` zero weeks) has negligible standalone search demand. Consumers search for the **problem** (`Body acne`) and the **wash format**, not yet for a spray.
3. **Adjacent Skincare Concerns:** `Keratosis pilaris` (`9.12`) and `Ingrown hair` (`6.42`) show steady multi-year search interest, while `Strawberry legs` (`5.49`) softened `-37.9%` after its 2022 peak.
4. **GTM Implication:** Do **not** rely on `"body acne spray"` or `"body exfoliation"` as primary cold-search acquisition keywords. Anchor SEO, Meta creatives, and PDP copy on **`Body acne`**, **`Salicylic acid body wash`** (via the `PRC003 ₹749` Wash + Spray Duo), and secondary **`Keratosis pilaris` / `Ingrown hair`** concerns.

---

## D. Research Evidence Table

| Finding | Supporting CSV & Keyword | Actual Observed Values | Interpretation | Limitation | GTM Implication |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **1. Problem-first search demand** | `group1/multiTimeline.csv` (`Body acne`) | `mean 61.98`, `max 100.0` (`2026-03-08`), `+26.9%` (`53.87` -> `68.38`) | Sustained, growing consumer interest in body acne | Relative index (`0–100`), not absolute search volume | Lead top-of-funnel messaging with `Body acne` |
| **2. Wash format dominates spray** | `group1/multiTimeline.csv` (`Salicylic acid body wash` vs `Body acne spray`) | Wash: `mean 19.31` (`+58.0%`); Spray: `mean 0.02` (`260/261` zero weeks) | Consumers actively search SA body wash; spray format is not yet searched | Zero weeks do not prove zero offline/social demand | Use `PRC003` Wash + Spray Duo to capture wash-led intent |
| **3. Adjacent KP & ingrown hair interest** | `group2/multiTimeline (1).csv` (`Keratosis pilaris`, `Ingrown hair`) | KP: `mean 9.12` (`max 100.0`); Ingrown hair: `mean 6.42` (`0` zero weeks) | Steady secondary concerns alongside body acne | Group 2 `Body acne` (`mean 16.59`) is scaled down by KP's 2021 spike | Include KP & ingrown hair in secondary PDP/SEO copy |
| **4. Regional data sparsity on niche terms** | `group1/geoMap (2).csv` (`Back acne`, `Body acne spray`, `Body bumps`) | `34/36` to `36/36` regions missing (blank) | Regional search volume is below Google Trends reporting threshold | Cannot rank states for niche spray terms | Target regional ads using `Body acne` & `SA body wash` geo signals |
