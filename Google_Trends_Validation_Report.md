# Google Trends Import & Validation Report

**Geography:** India  
**Period:** 5 December 2021 – 29 November 2026  
**Files processed:** Four exports (two weekly time series and two geographic maps).

## 1. Batch structure

| Batch | Keywords |
|---|---|
| Batch 1 | Salicylic acid body wash; Body acne; Back acne; Body acne spray; Body bumps |
| Batch 2 | Keratosis pilaris; Body exfoliation; Strawberry legs; Body acne; Ingrown hair |

Each batch has 261 weekly observations and 36 geographic region rows. `Body acne` is the shared anchor keyword.

## 2. Time-series summary

| Batch | Keyword | Mean raw index | Peak | Peak week | Latest | Last 13-week avg | Zero weeks |
|---|---|---:|---:|---|---:|---:|---:|
| Batch 1 | Salicylic acid body wash | 19.31 | 43 | 2026-03-08 | 23 | 25.62 | 7 |
| Batch 1 | Body acne | 61.98 | 100 | 2026-03-08 | 79 | 79.0 | 0 |
| Batch 1 | Back acne | 0.05 | 5 | 2026-06-28 | 0 | 0.38 | 258 |
| Batch 1 | Body acne spray | 0.02 | 5 | 2024-11-17 | 0 | 0.0 | 260 |
| Batch 1 | Body bumps | 0.0 | 0 | 2021-12-05 | 0 | 0.0 | 261 |
| Batch 2 | Keratosis pilaris | 9.12 | 100 | 2021-12-26 | 6 | 6.46 | 0 |
| Batch 2 | Body exfoliation | 0.1 | 3 | 2026-03-29 | 1 | 0.15 | 240 |
| Batch 2 | Strawberry legs | 5.49 | 14 | 2022-07-03 | 2 | 2.92 | 1 |
| Batch 2 | Body acne | 16.59 | 27 | 2026-03-08 | 21 | 21.15 | 0 |
| Batch 2 | Ingrown hair | 6.42 | 11 | 2024-03-17 | 5 | 6.69 | 0 |

## 3. Findings

- **Body acne** is the strongest consistently represented term in both batches. Batch 1 mean raw index: 61.98; latest: 79. Batch 2 mean raw index: 16.59; latest: 21. These values are normalized separately and must not be compared directly.
- **Salicylic acid body wash:** Batch 1 mean raw index 19.31; latest 23; last-13-week average 25.62.
- **Keratosis pilaris:** historical peak 100 on 2021-12-26; the single-week peak is not evidence of sustained demand.
- **Ingrown hair:** Batch 2 mean raw index 6.42; latest 5.
- **Strawberry legs:** Batch 2 mean raw index 5.49; latest 2.
- **Back acne:** 258 of 261 weeks are zero. **Body acne spray:** 260 of 261 weeks are zero. **Body bumps:** 261 of 261 weeks are zero. **Body exfoliation:** 240 of 261 weeks are zero.
- Zero-heavy series indicate very low or insufficient relative search interest at this query resolution; they do not prove that no one searches for these topics.

## 4. Geographic findings

- Batch 1: Salicylic acid body wash has the highest reported relative share in Andhra Pradesh (27%), followed by Jharkhand and Madhya Pradesh (26% each).
- Batch 2: Keratosis pilaris is highest in Andaman and Nicobar Islands (35%), followed by Manipur and Puducherry (32% each).
- Batch 2: Strawberry legs is highest in Chandigarh and Haryana (19% each).
- Batch 2: Ingrown hair is highest in Goa (24%), followed by Mizoram (23%).
- These geographic percentages are relative shares within each compared keyword set in a region. They are not prevalence, population percentages or total search volume.

## 5. Interpretation and dashboard rules

1. Google Trends indices are relative-interest scores, not absolute search volumes.
2. Do not compare raw scores across Batch 1 and Batch 2. The shared `Body acne` anchor is independently normalized in each batch.
3. Do not convert 0 to zero actual searches or zero demand.
4. Do not interpret geo percentages as incidence or market share.
5. Preserve the raw batch values. If cross-batch calibration is later required, document the shared-anchor method and retain the original scores.
6. Keep this dataset separate from customer incidence, purchase intent and TAM/SAM/SOM calculations.

## 6. Generated files

- `Google_Trends_Validated_Import.xlsx` — validation, time series, geo map, keyword summary and top-five regional rankings.
- `Google_Trends_Cleaned_TimeSeries.csv` — long-format weekly time series.
- `Google_Trends_Cleaned_GeoMap.csv` — long-format geographic data preserving the original reported percentage.

**Conclusion:** The four exports are successfully imported and structurally usable for directional search-interest analysis. They do not establish absolute search volume, clinical prevalence, customer adoption or product demand.