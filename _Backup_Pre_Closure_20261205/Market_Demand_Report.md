# Market Demand Analysis Report — Minimalist 100 ml Body Clarifying Spray (India)

**Source Dataset:** `Cleaned_GTM_Dataset.xlsx` (`SHA-256`: `49c869b10b011cbd20e931c0775caf139e0de975c0c901fadd729560d4a612d9`, strictly unmodified)  
**Original Workbook:** Unmodified (`SHA-256`: `5a2611392708fd5e5739111988c3f81a75a2333e8fde30a426c87985ec2995af`)  
**Generated Artifacts (`D:\p\GTM\`):**
- `01_Market_Demand_Analysis.ipynb` (reproducible Python / Pandas / Matplotlib / Seaborn notebook)
- `Market_Demand_Analysis.xlsx` (9-tab workbook with market pools, CAGR validation, FX sensitivity, and evidence assessment)
- `Google_Trends_CSV_Import_Template.csv` (ready-to-import CSV template for time-series, geographic, and related-query exports)
- `Market_Demand_Charts/` (`01_market_hierarchy_and_scale.png`, `02_cagr_growth_and_forecasts.png`, `03_fx_sensitivity_and_retail_proxies.png`, `04_google_trends_framework_and_gaps.png`)

---

## 1. Executive Summary

1. **Macro BPC vs. Relevant Clinical & Body-Care Pools:** Total Indian BPC (`₹2,20,000 Cr` in 2026; `$25.0 Bn @ ₹88/USD`, `SRC001`) is **not** an addressable market for a leave-on body-acne spray. The closest relevant upper-bound pools are **Derma-Led Skin & Hair** (`₹5,900 Cr` in 2025 -> `₹10,400 Cr` in 2030, `12.00%` CAGR) and **India Cosmeceuticals** (`₹14,400 Cr` -> `₹24,300 Cr`, `11.03%` CAGR) — though both combine face, hair, and body categories and currently carry `Requires Primary Check` status due to a broken `SRC002` IBEF URL (`HTTP 404`).
2. **Adjacent Body-Care Pool Spread (`4.45×`):** Three secondary estimates for **India Body Lotion** span **`₹2,314 Cr` to `₹10,296 Cr`** (`2025`, `@ ₹88/USD`), confirming incomparable scope definitions across MarkNtel broad (`3.87%` CAGR), EMR core (`₹6,042 Cr`, `7.80%` CAGR), and MarkNtel narrow (`16.50%` CAGR, unverified subset).
3. **Clinical & Retail Demand Signals Show Strong Category Interest but Nascent Leave-On Spray Adoption:**
   - A peer-reviewed *CosmoDerma* (Nov 2025, `n=106`) national survey (`SRC020`) shows **88.7%** of Indian dermatologists endorse daily gentle exfoliation for oily/acne-prone skin (`63.2%` endorse micro-dosed salicylic acid for sensitive skin) and **29.2%** for keratosis pilaris / rough limbs.
   - Observed marketplace counts (`Competitor_Raw`) reveal **`151,483` reviews across 4 rinse-off SA Body Washes** vs. **`2,149` star-rating counts across 2 deduplicated 100 ml SA Body Sprays** (`Fixderma Salyzap 2% SA` `2,127` @ `4.4★`; `The Love Co Bacne Warrior` `22` @ `4.1★`) — a **`70.5×` observed wash-to-SA-spray volume gap**.
4. **Google Trends Status (All 4 Keywords Unavailable):** `Google_Trends_Raw` is `0%` populated (`Pending Primary Data`), and automated `trends.google.com` queries returned **`HTTP 429 Too Many Requests`**. Zero scores, geographic splits, seasonal patterns, or related queries were fabricated; `Google_Trends_CSV_Import_Template.csv` and an auto-plotting loader in `01_Market_Demand_Analysis.ipynb` are ready for manual CSV export.
5. **Addressable Market (TAM/SAM) Verdict — Insufficient Evidence:** Available secondary pools lack face-vs-body splits and spray-format adoption rates, while primary fieldwork (`n=420` survey, `n=100` reviews, `₹25k` smoke test, Google Trends) is `0%` populated. **A defensible point TAM/SAM estimate cannot yet be calculated without fabricating unverified shares.** Minimalist's total FY26 company revenue (`₹690.2 Cr` across all categories, `FIN001`/`SRC025`) serves as an empirical upper ceiling anchor.

---

## 2. Indian BPC & Category Market Hierarchy (Tasks 1–2)

| Analytical Tier | Record ID | Market Scope | Original Quote | FX Rate (`ASM001`) | INR Cr (Base) | Ref Year | Forecast INR Cr (Year) | Epistemic Class | Verification Status |
| :--- | :---: | :--- | :---: | :---: | :---: | :---: | :---: | :--- | :--- |
| **1. Macro BPC (Non-Addressable)** | `MKT001` | Total India BPC | `$25.0 Bn` | `₹88.00` (Assumed) | `₹2,20,000` | `2026` | `₹3,96,447` (`2031`) | Published + Assumption | `Partially Verified` |
| **2. Channel Pool** | `MKT002` | India Online BPC | `₹52,000 Cr` | Native INR | `₹52,000` | `2025` | *Not Published* | Published Secondary | `Requires Primary Check` |
| **2. Channel Pool** | `MKT003` | Quick Commerce BPC | `$1.0 Bn` | `₹88.00` (Assumed) | `₹8,800` | `2026` | *Not Published* | Published + Assumption | `Verified` |
| **3. Clinical Category Pool** | `MKT004` | India Cosmeceuticals | `₹14,400 Cr` | Native INR | `₹14,400` | `2025` | `₹24,300` (`2030`) | Published Secondary | `Requires Primary Check` (`SRC002` 404) |
| **3. Clinical Category Pool** | `MKT005` | Derma-Led Skin & Hair | `₹5,900 Cr` | Native INR | `₹5,900` | `2025` | `₹10,400` (`2030`) | Published Secondary | `Requires Primary Check` (`SRC002` 404) |
| **4. Adjacent Body Care** | `MKT006` | India Body Lotion (Broad) | `$1.17 Bn` | `₹88.00` (Assumed) | `₹10,296` | `2025` | *Not Published* | Published + Assumption | `Partially Verified` (`4.45×` spread) |
| **4. Adjacent Body Care** | `MKT007` | India Body Lotion (Core) | `$686.6 Mn` | `₹88.00` (Assumed) | `₹6,042` | `2025` | *Not Published* | Published + Assumption | `Partially Verified` |
| **4. Adjacent Body Care** | `MKT008` | India Body Lotion (Narrow) | `$263.0 Mn` | `₹88.00` (Assumed) | `₹2,314` | `2025` | *Not Published* | Published + Assumption | `Requires Primary Check` (`4.45×` spread) |

![Indian BPC Market Hierarchy](file:///d:/p/GTM/Market_Demand_Charts/01_market_hierarchy_and_scale.png)

### Key Separation Takeaways
- **Channel Context (`SRC001`):** Redseer's JFM 2026 digest highlights two structural channel behaviors relevant to a `100 ml` spray: (1) quick commerce beauty pack architecture shifts down from `500 ml–1 L` general-trade bottles toward **`100 ml–200 ml` packs**, and (2) **masstige & premium SKUs represent `59%` of quick commerce BPC spend** vs. `37%` overall.
- **FX Sensitivity (`₹83–₹90/USD`):** All USD-quoted estimates (`MKT001`, `MKT003`, `MKT006`–`MKT008`) shift by **`7.95%`** across `₹83` vs. `₹90/USD` (e.g., `MKT007` Core Body Lotion ranges from `₹5,699 Cr` at `₹83/USD` to `₹6,179 Cr` at `₹90/USD`).

---

## 3. Growth Rate (CAGR) Validation & Projections (Task 3)

| Record ID | Market Scope | Base (`Ref Year`) | Ending Value / Forecast | Workbook CAGR | Recomputed Exact CAGR | Implied 2030 Value (`INR Cr`) | Calculation Basis |
| :---: | :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| `MKT001` | Total India BPC | `₹2,20,000 Cr` (`2026`) | `₹3,96,447 Cr` (`2031`) | `12.50%` | `12.5000%` | `₹3,52,397` (2030) | **Assumption:** Midpoint of Redseer `11%–14%` range (`₹3,70,713–₹4,23,591 Cr` in 2031) |
| `MKT002` | India Online BPC | `₹52,000 Cr` (`2025`) | *None* | *None* | *N/A* | *N/A* | **Insufficient Data** (no forecast or CAGR published) |
| `MKT003` | Quick Commerce BPC | `₹8,800 Cr` (`2026`) | *None* | *None* | *N/A* | *N/A* | **Insufficient Data** (note `SRC001` prose cites `~90%` YoY JFM 2026 GMV growth) |
| `MKT004` | India Cosmeceuticals | `₹14,400 Cr` (`2025`) | `₹24,300 Cr` (`2030`) | `11.03%` | **`11.0322%`** | `₹24,300` | **Published Endpoints** -> exact 5-yr CAGR calculation |
| `MKT005` | Derma-Led Skin & Hair | `₹5,900 Cr` (`2025`) | `₹10,400 Cr` (`2030`) | `12.00%` | **`12.0047%`** | `₹10,400` | **Published Endpoints** -> exact 5-yr CAGR calculation |
| `MKT006` | India Body Lotion (Broad) | `₹10,296 Cr` (`2025`) | *Not Published* | `3.87%` | `3.8700%` | `₹12,449` *(Scenario)* | **Calculated Scenario Only** using published `3.87%` CAGR |
| `MKT007` | India Body Lotion (Core) | `₹6,042 Cr` (`2025`) | *Not Published* | `7.80%` | `7.8000%` | `₹8,796` *(Scenario)* | **Calculated Scenario Only** using published `7.80%` CAGR |
| `MKT008` | India Body Lotion (Narrow) | `₹2,314 Cr` (`2025`) | *Not Published* | `16.50%` | `16.5000%` | `₹4,966` *(Scenario)* | **Calculated Scenario Only** (unverified subset) |

![CAGR Growth and Projections](file:///d:/p/GTM/Market_Demand_Charts/02_cagr_growth_and_forecasts.png)

![FX Sensitivity and Retail Proxies](file:///d:/p/GTM/Market_Demand_Charts/03_fx_sensitivity_and_retail_proxies.png)

---

## 4. Google Trends Analysis, Geographic & Seasonal Gaps, and CSV Import Instructions (Tasks 4–7)

### Current Availability Status
- **Target Keywords (`Google_Trends_Raw`):**
  1. `GTR001`: **`back acne spray`** (*Format-Specific Spray*)
  2. `GTR002`: **`salicylic acid body lotion`** (*Leave-On Active Lotion*)
  3. `GTR003`: **`salicylic acid body wash`** (*Wash-Off Active*)
  4. `GTR004`: **`bacne treatment India`** (*Problem / Concern*)
- **Empirical Status:** `0` historical rows exist in `Cleaned_GTM_Dataset.xlsx!Google_Trends_Raw`, and programmatic queries to `trends.google.com` returned **`HTTP 429: Too Many Requests`**. Consequently, **search interest over time, geographic distribution across Indian states/UTs, seasonality patterns, and related/rising queries cannot be empirically reported yet** without violating the rule against fabricating search volumes.
- **Qualitative Secondary Direction (`SRC005`):** `Nykaa / Redseer Beauty Trends Report (2024–2025)` notes directional growth in ingredient-led (`salicylic acid`) and concern-led beauty searches in India, without providing quantitative keyword-level scores.

![Google Trends Framework and Gaps](file:///d:/p/GTM/Market_Demand_Charts/04_google_trends_framework_and_gaps.png)

### How to Obtain & Import Google Trends Data (Step-by-Step)
1. **Why Google Trends Scores Are NOT Absolute Search Volumes:** Every Google Trends figure (`0–100`) is a **normalized relative index** scaled against the highest search-interest point within the specific query group, region (`India`), and time span. A score of `50` means half the peak relative share of that comparison batch—not `50` searches.
2. **Exporting from `trends.google.com`:**
   - Navigate to `https://trends.google.com/trends/` and set **Geography = `India`**, **Timeframe = `Past 5 years`** (gives monthly data for seasonality & multi-year growth; optionally export `Past 12 months` for weekly detail), **Category = `All categories`** (note `Beauty & Fitness` as a sensitivity check).
   - Enter **all 4 keywords simultaneously** in one comparison (`back acne spray`, `salicylic acid body lotion`, `salicylic acid body wash`, `bacne treatment India`) so all 4 terms share one common `0–100` denominator.
   - Download **`multiTimeline.csv`** (Interest over time) and **`geoMap.csv`** (Interest by subregion).
   - For each keyword individually, scroll to **Related queries** (`Top` and `Rising`) and download **`relatedQueries.csv`**.
3. **Populating the Template:** Paste rows into [Google_Trends_CSV_Import_Template.csv](file:///d:/p/GTM/Google_Trends_CSV_Import_Template.csv) under `TIME_SERIES`, `GEO_SUBREGION`, and `RELATED_QUERY`, then re-run [01_Market_Demand_Analysis.ipynb](file:///d:/p/GTM/01_Market_Demand_Analysis.ipynb) (`render_live_google_trends_if_available()` will generate the time-series and regional charts automatically).

---

## 5. Addressable Market Opportunity Assessment (Task 8)

**Can we estimate a defensible INR Crore TAM / SAM for Minimalist 100 ml Body Clarifying Spray today?**  
**No — Insufficient Evidence.** Calculating an INR Crore TAM right now would require fabricating unverified assumptions (e.g., guessing `% of Derma-Led Skin & Hair that is Body Care`, `% that is Body Acne`, and `% willing to adopt a Leave-On Spray over a ₹314–₹399 Body Wash`). Instead, observed evidence establishes clear **structural bounds and empirical realities**:

1. **Upper Category Ceilings (Strict Upper Bounds, Not Addressable TAM):**
   - `Derma-Led Skin & Hair` (`MKT005`): `₹5,900 Cr` (`2025`) -> `₹10,400 Cr` (`2030`, `12.00%` CAGR) — includes face serums, sunscreens, hair actives, and body treatments.
   - `India Body Lotion` (`MKT007` Core): `₹6,042 Cr` (`2025`, `7.80%` CAGR) — dominated by basic moisturizing lotions rather than medicated acne sprays.
2. **Brand-Scale Reality Check (`FIN001`):**
   - Minimalist's **entire multi-category company revenue** in FY26 was **`₹690.2 Cr`** (`11.7%` of the `₹5,900 Cr` Derma-Led pool, `SRC025`). A single body-acne spray SKU is strictly a sub-segment within Minimalist's portfolio scale.
3. **Observed Category Opportunity Tension (Clinical Pull vs. Format Friction):**
   - **Positive Demand Signal:** High clinical relevance (`88.7%` derms endorsing gentle exfoliation for oily/acne-prone skin; `29.2%` for KP, `SRC020`), plus a `100–200 ml` quick-commerce pack shift favoring masstige (`59%` QC spend, `SRC001`).
   - **Adoption Hurdle:** Existing retail demand concentrates overwhelmingly in rinse-off washes (`151,483` reviews across 4 SA washes vs. `2,149` ratings across 2 deduplicated 100 ml SA sprays — a `70.5×` gap). Converting wash users to a higher-unit-price leave-on spray (`₹4.49–₹5.14/ml` peer pricing vs. `₹1.06–₹1.57/ml` washes) remains unvalidated until the `n=420` survey and `₹25k` smoke test run.

---

## 6. Source References Preserved (Task 10)

| Source ID | Source Title | Publisher | Pub Date / Period | HTTP / Verification Status | URL |
| :---: | :--- | :--- | :---: | :---: | :--- |
| `SRC001` | BPC Brands & Quick Commerce India Digest | Redseer Strategy Consultants | `2026-08-12` (`2026-08`) | `HTTP 200` / `Partially Verified` | https://redseer.com/digests/bpc-brands-quick-commerce-india/ |
| `SRC002` | Healthcare & Cosmeceuticals India (1Lattice) | IBEF / 1Lattice | `2025-2026` | **`HTTP 404`** / `Requires Primary Check` | https://www.ibef.org/industry/healthcare-india |
| `SRC003` | India Body Lotion Market Study 2027–2033 | MarkNtel Advisors | `2026-06-01` (`2026-06`) | `HTTP 200` / `Partially Verified` | https://www.marknteladvisors.com/research-library/india-body-lotion-market-study.html |
| `SRC004` | India Body Lotion Market Report | Expert Market Research | `CY2025` | `HTTP 200` / `Partially Verified` | https://www.expertmarketresearch.com/reports/india-body-lotion-market |
| `SRC005` | Nykaa Beauty Trends Report (Google Trends) | Nykaa / Redseer | `2024-2025` | `HTTP >100 headers` / `Verified` | https://www.nykaa.com/beauty-trends-report/lp |
| `SRC006`–`SRC015` | Live Competitor Retail Listings (`COMP001`–`011`) | Nykaa / Minimalist / Myntra / Derma Co / Tira | `Live Snapshot` (`2026-12-04`) | Bot-protected (`>100 hdrs`/`403`/`502`) / `Verified` | Preserved verbatim in `Market_Demand_Analysis.xlsx!Sources_&_Audit_Trace` |
| `SRC017` | HUL Acquires 90.5% Stake in Minimalist | 5paisa / Startupory | `2025-01-23` | `HTTP 200` / `Verified` | https://www.5paisa.com/news/hindustan-unilever-acquires-minimalist-for-rs2955-crore |
| `SRC020` | Dermatologists' perspectives on daily gentle exfoliation | CosmoDerma (Das et al.) | `2025-11-01` (`2025-11`) | `Search Verified` / `Verified` | https://cosmoderma.org/ |
| `SRC021` | Google Trends Monthly Search Export (India) | Google Trends | `Pending Export` | `HTTP 429` / `Pending Primary` | https://trends.google.com/trends/ |
| `SRC025` | Uprising Science Pvt Ltd FY26 Financial Filings | ROC / Press Coverage | `FY26 (2026)` | `Search Verified` / `Partially Verified` | *(Pending direct MCA/ROC filing URL)* |

---

## 7. Complete List of Missing Data & Limitations (Task 9)

1. **Google Trends Monthly Time Series (`GTR001`–`GTR004`):** `0` monthly rows populated; `trends.google.com` blocked automated collection (`HTTP 429`).
2. **Google Trends Geographic Split (`geoMap.csv`):** No state/UT-level demand concentration available.
3. **Google Trends Seasonality & Related Queries (`relatedQueries.csv`):** Cannot test summer/monsoon humidity seasonality or rising sub-queries (`salicylic acid spray`, `back acne mist`, etc.).
4. **Category-Level Body vs. Face Split:** `MKT004` (`₹14,400 Cr`) and `MKT005` (`₹5,900 Cr`) do not disaggregate body care from facial serums/haircare.
5. **Broken `SRC002` URL (`HTTP 404`):** Active IBEF/1Lattice report URL needs restoration.
6. **`MKT002` (`₹52,000 Cr`) Missing on `SRC001` Digest Page:** Needs link to the original Redseer CY25 online BPC report.
7. **`MKT006` vs. `MKT008` `4.45×` Body Lotion Spread & Paywalled Forecasts:** MarkNtel broad (`$1.17 Bn`) vs. subset (`$263 Mn`) methodology unverified; `MKT006`–`MKT008` omit ending forecast values.
8. **Implicit `₹88/USD` & `12.5%` CAGR Assumptions:** Translates historical 2025/2026 USD figures at a uniform `₹88/USD` (`±7.95%` spread across `₹83–₹90/USD`) and uses a midpoint for Redseer's `11%–14%` range.
9. **Retail Count Gaps & Rating Conflation:** `8/11` competitor star ratings missing, `3/11` review counts missing, and `COMP007`/`COMP009` counts reflect total ratings rather than written reviews.
10. **Pending Primary Validation:** `Customer_Reviews_Raw` (`0/100`), `Survey_Raw` (`0/420`), and `Marketing_Test_Results` (`0/4`) remain empty pending fieldwork.
