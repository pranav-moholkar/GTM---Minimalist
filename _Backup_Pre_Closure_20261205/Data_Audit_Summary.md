# Data Audit Summary — Minimalist Body Clarifying Spray GTM Workbook

**Audit Mode:** Strictly Read-Only (Zero Modifications to Source Workbook)  
**Source Workbook:** `media_1796396618866_1e593709.xlsx` (12 worksheets, 63,531 bytes)  
**Source SHA-256 Fingerprint (Before & After Audit):** `5a2611392708fd5e5739111988c3f81a75a2333e8fde30a426c87985ec2995af`  
**Audit Deliverables Generated in `D:\p\GTM\`:**
- `00_Data_Audit.ipynb` (reproducible Python / Pandas / OpenPyXL audit notebook, fully executed)
- `Data_Quality_Report.xlsx` (9-tab structured audit workbook)
- `Data_Audit_Summary.md` (this executive summary & complete issue register)

---

## Executive Summary & Overall Verdict

| Audit Dimension | Key Finding |
| :--- | :--- |
| **Workbook Scope** | 12 worksheets; 174 formula cells; 36 merged ranges; 5 data validation rules; 19 hyperlinks; 0 Excel Named Tables; 0 Freeze Panes |
| **Total Issues Identified** | **34 issues**: **5 Critical**, **9 High**, **14 Medium**, **6 Low** |
| **Python/Pandas Readiness** | **NOT READY** — 0 of 12 sheets ingest cleanly via naive `pd.read_excel()`, 2 primary sheets are 0%-populated templates, and 6 sheets stack multiple disparate tables vertically |
| **Critical Cross-Sheet Blocker** | **Price Cell Naming Conflict:** `Survey_Pricing_Analysis` defines **Cell B = ₹549** and **Cell C = ₹599**, whereas `Marketing_Test_Results` labels the **₹599** ad split as **Cell B** (`TST002`, `TST004`) |
| **Primary Fieldwork Status** | **0% Populated:** 100 Customer Reviews (`REV001`–`REV100`), 420 Survey Responses (`SUR001`–`SUR420`), 4 Google Trends series, and ₹25k Smoke Test actuals are all pending |
| **Source Verification Status** | **1 broken link (`SRC002` HTTP 404)**, **1 severe financial misattribution (`SRC017`)**, **2 unlogged consumer studies (`Derm_Led_Survey`, `Hercules_Study`)**, **1 unlogged promo (`ATC10`)**, and **4 partially verified sources** |

---

## 1. Workbook Structure & Population Classification (Tasks 1–2)

No worksheet is 100% blank, because every tab contains title banners, column headers, and/or pre-seeded IDs. Classified by **actual analytical payload**:

| Worksheet | Tab # | Layer / Purpose | Population Status | Data Fill Rate (Excl. Col 1 ID) | Key Structural Notes |
| :--- | :---: | :--- | :--- | :---: | :--- |
| `Summary` | 1 | Dashboard & Register | **Partially Populated** | 100.0% (3 formula KPIs + 1 hardcoded `'Pending'` + 12-tab register) | 14 merged cells; static `Data Status` strings; `G5` hardcoded `'Pending'` |
| `Market_Demand_Raw` | 2 | Market Sizing, Derm & Trends | **Partially Populated** | A: 82.2%, B: 100.0%, C: 80.0% (metadata only; values 0%) | 3 stacked tables; `MKT_RATIO` row inside Table A; Trends `D25:D28` & `F25:F28` 100% empty |
| `Competitor_Raw` | 3 | Live Retail SKU Snapshot | **Partially Populated** | 91.6% (11/11 rows; missing 8/11 ratings, 3/11 review counts) | Single flat table (rows 4–15); composite `Promo_Condition_&_Date` column |
| `Competitor_Analysis` | 4 | Format-Segmented Pricing | **Populated (Calculated)** | 100.0% (5 rollup rows; `H9:H10` text placeholders) | Uses `_xlfn.MINIFS`/`_xlfn.MAXIFS`; `G10` puts Median inside `Avg_Sale_INR` |
| `Customer_Reviews_Raw` | 5 | Primary Review Ingestion | **Empty Template (0% Data)** | **0.0%** (`B5:K104` = 1,000 empty cells; `REV001`–`REV100` prefilled) | 3 dropdown validations (`H, I, J`); missing validations on `D, E, F` |
| `Customer_Review_Analysis` | 6 | Sentiment Rollup & Hypotheses | **Partially Populated** | A: 62.5% (counts `0`, shares blank), B: 100.0% (hypotheses) | 2 stacked tables; omits `Other` theme from Table A; banner cites `A5:J104` |
| `Survey_Raw` | 7 | Primary Survey Ingestion | **Empty Template (0% Data)** | **0.0%** (`B5:J424` = 3,780 empty cells; `SUR001`–`SUR420` prefilled) | 2 validation rules (`F` & `G,I`); missing dropdowns on 4 segmentation columns |
| `Survey_Pricing_Analysis` | 8 | Secondary Drivers, Bundles, WTP | **Partially Populated** | A: 94.4%, B: 100.0%, C: 83.3% (counts `0`, shares blank) | 3 stacked tables; Table A lacks `Source_ID`; Cell B = ₹549 vs Cell C = ₹599 |
| `Marketing_Benchmarks` | 9 | Brand Financials & Media CAC | **Populated (Secondary)** | 100.0% across 3 tables | 3 stacked tables; `FIN001–005` attribution/label flaws; agency benchmarks unverified |
| `Marketing_Test_Results` | 10 | ₹25k Smoke Test Tracker | **Partially Populated** | A: 24.3% (planned only), B: 83.3%, C: 83.3% (all `'Pending'`) | 3 stacked tables; 30 shaded input cells (`#EEF2F6`) 100% empty; labels ₹599 as Cell B |
| `Data_Dictionary` | 11 | Governance & Formula Docs | **Populated (Incomplete)** | 100.0% (8 governance rows) | Covers <20% of workbook fields; `E5, E12` violate own `Data_Status` taxonomy |
| `Sources_Log` | 12 | Source Audit Registry | **Populated (Audit Issues)** | 100.0% (19 entries with hyperlinks) | `SRC002` HTTP 404; `SRC017` misdated/misattributed; 5 date formats |

---

## 2. Summary of Key Findings Across Audit Tasks 3–9

### Task 3 — Missing Values & Duplicate / Non-Independent Records
- **Primary Templates (100% Empty Data):** `Customer_Reviews_Raw!B5:K104` (1,000 cells), `Survey_Raw!B5:J424` (3,780 cells), `Marketing_Test_Results!D6:N9, D15:D16` (30 shaded input cells), and `Market_Demand_Raw!D25:D28, F25:F28` (8 Trends cells). All pre-seeded IDs (`REV001`–`REV100`, `SUR001`–`SUR420`) are contiguous and duplicate-free.
- **Populated-Table Missing Values:**
  - `Competitor_Raw`: **`Avg_Star_Rating` missing for 8/11 SKUs (72.7%)**; **`Review_Count` missing for 3/11 SKUs (27.3%)** (`COMP008`, `COMP010`, `COMP011`).
  - `Market_Demand_Raw`: `Forecast_Size_INR_Cr` & `Forecast_Year` missing on **5/8 sizing rows** (`MKT002`, `MKT003`, `MKT006`–`MKT008`); `CAGR_Pct` missing on **2/8 sizing rows** (`MKT002`, `MKT003`).
  - `Survey_Pricing_Analysis`: `Derm_Led_Survey_Pct` missing for `BEN_S1`; `Hercules_Study_Pct` missing for `BEN_S5` (and exact respondent `n` missing for Hercules).
- **Duplicate / Non-Independent Records:**
  - `Competitor_Raw` `COMP007` (100 ml) & `COMP008` (50 ml) are pack-size variants of the exact same Fixderma listing (`SRC012`), sharing one review pool (2,127 ratings) and double-weighting Fixderma in `Leave-On Spray (ml)` averages.
  - `Market_Demand_Raw` `MKT006` (`₹10,296 Cr`, `3.87%`) & `MKT008` (`₹2,314 Cr`, `16.50%`) cite the same `SRC003` (`MarkNtel`) yet differ **4.45×**.

### Task 4 — Data Types, Formats & Taxonomy Violations
- **24 `Data_Status` Taxonomy Violations** against `Data_Dictionary!D12` (`Published Secondary Data | Live Retail Observation | Calculated | Hypothesis / Target | Pending Primary Data`): unauthorized labels include `Published + Calculated`, `Pending Raw`, `Assumption / Scenario`, `Provisional Hypothesis`, `Secondary + Pending`, `Live Retail Obs.`, `Calculated + Hyp.`, `Secondary Data`, `Pending Primary`, `Reference`, `Audit Log`, and `Governance`.
- **Mixed Types Inside Numeric Columns:** `MKT_RATIO` (`4.45×`) sits inside `Market_Demand_Raw!D14` (`Current_Size_INR_Cr`); `'N/A (g)'` and `'Compare by Format'` sit in `Competitor_Analysis!H9:H10`; `Marketing_Benchmarks!D6:D10` mixes INR Crore and Percentages in one `Value` column.
- **Text-Stored Dates & 5 Date Formats:** `Access_Date` (`Summary!H10:H21`, `Market_Demand_Raw!K19:K28`, `Sources_Log!E5:E23`) is stored as text (`data_type='s'`), and `Sources_Log!D5:D23` mixes `YYYY-MM`, `YYYY–YYYY`, `CY2025`, `YYYY-MM-DD`, and `'Live'`.

### Task 5 — Excel Formula & Mathematical Verification (174 Formulas)
All 174 formulas have valid cached values (`0` `#REF!`/`#DIV/0!`/`#VALUE!`/`#NAME?` errors), **but exhibit 6 substantive defects:**
1. **`Competitor_Analysis!G10` Semantic Error:** Column header is `Avg_Sale_INR`, yet `G10` computes **`MEDIAN` (`₹359`)** instead of arithmetic mean (**`₹591`**).
2. **`Customer_Review_Analysis!A6:I11` Omitted Theme:** Dropdown permits `Other`, which is completely absent from the analysis table.
3. **`Competitor_Analysis!H7:H8` Unweighted Unit Averages:** Simple `AVERAGEIF` gives `₹4.49/ml` for `Leave-On Spray (ml)` (vs **₹3.66/ml** volume-weighted; **₹5.39/ml** simple / **₹5.16/ml** weighted when excluding non-SA `COMP002` Minimalist HOCl).
4. **`Marketing_Test_Results!G6:O9` Zero-Denominator Masking:** `IFERROR(..., 0)` returns `0` when denominator is `0`, contradicting Row 10 (`=IF(D10=0,"",...)`) and `Data_Dictionary!D10:D11`.
5. **`Marketing_Test_Results!E24` (`GTE003`) Incomplete Gate:** Evaluates only `₹499` (`H6+H8`), omitting `₹599` intent and lift gates.
6. **`Competitor_Analysis!E6:F9` Compatibility:** `_xlfn.MINIFS`/`_xlfn.MAXIFS` require Excel 2019+/365.

### Task 6 — Inconsistent Product Names, Units, Prices & Dates
- **Cell B Naming Conflict:** `Survey_Pricing_Analysis` assigns **Cell B = ₹549** and **Cell C = ₹599**, while `Marketing_Test_Results` assigns **Cell B = ₹599**.
- **HUL-Minimalist Deal Mislabeling & Misdating (`FIN005` / `SRC017`):** `₹2,955 Cr` is labeled `'90.5% Stake Deal Value'` (`Closed Jan 2026`), whereas HUL's disclosure reports `₹2,955 Cr` as **100% pre-money EV** (`90.5%` cash consideration `~₹2,670 Cr` + `₹45 Cr` primary infusion), announced **Jan 22, 2025** and closed **Apr 21, 2025** (`5paisa` article dated **Jan 23, 2025**, not `2026-01`).
- **Ratings vs Reviews Conflation:** `Competitor_Raw!K11, K13` store Nykaa/Myntra star-rating counts (`2,127`, `22`) inside `Review_Count`, while `Summary!E5` (`4,625` Spray reviews) is 53.5% Minimalist's own HOCl Spray (`2,476`).
- **Product & Unit Mix:** Fixderma embeds pack size in `Product_SKU` (`(100 ml)`, `(50 ml)`); active names alternate (`SA`, `Salicylic Acid`, `BHA`); `COMP009` % is undisclosed; `COMP003` is 180 g vs `ml` peers; `Promo_Condition_&_Date` omits capture dates on 3 rows (`N12, N14, N15`).

### Task 7 — Source URLs & Documentation Audit
- **`SRC002` (`ibef.org/industry/healthcare-india`):** Returns **HTTP 404 Not Found**, despite being marked `Verified`.
- **`SRC017` (`5paisa.com/...`):** HTTP 200, **lacks** `₹690.2 Cr`, `₹235 Cr`, `FY26`, and `5.8% EBITDA` (`FIN001`–`FIN004` belong to FY26 ROC filings, not the Jan 2025 acquisition article).
- **`SRC001` (`redseer.com/...`):** HTTP 200, supports `$25B` (`11–14%` CAGR) & `$1B` Q-comm GMV, **lacks** explicit `₹52,000 Cr` Online BPC (`MKT002`) and `₹6/ml masstige band` claimed in `Sources_Log!G5`.
- **Missing `Sources_Log` Entries:** `Derm_Led_Survey` (EVERQ/1Lattice) and `Hercules_Study` in `Survey_Pricing_Analysis` Table A, plus `beminimalist.co ATC10` promo (`PRC002`), have **zero** `Sources_Log` entries or `Source_ID` links. `SRC016` has zero structured `Source_ID` links.
- **Bot-Blocked Retail URLs:** Nykaa (`>100 headers`), Minimalist/DermaCo/Tira (`403 Forbidden`), and Myntra (`502 Bad Gateway`) blocked automated HTTP verification; timestamped manual snapshots are needed.

### Task 8 — Assumptions, Actual Observations & Unverified Figures
- **Actual Observations:** `Competitor_Raw` prices/packs/actives (with missing ratings/reviews & ratings conflation); Minimalist FY26 revenue (`₹690.2 Cr`) & ad spend (`₹235 Cr`) (misattributed to `SRC017`); HUL deal `₹2,955 Cr` EV (mislabeled as 90.5% stake value).
- **Published Secondary (Partially Verified / Conflicting):** `MKT006–008` (4.45× spread), `CLN001–002` (CosmoDerma via MarkNtel; wording generalized from gentle exfoliation to SA), `BEN_S1–S6` (unlogged sources), `BMK001–002` & `CHN001–005` (agency datasets without sample sizes), `FIN004` (`5.8%` EBITDA margin).
- **Assumptions & Unverified Hypotheses:** `₹88/USD` implicit FX across 2025/2026 estimates; `12.5%` CAGR midpoint (`MKT001`); `Delivered_CAC_AllOrder_Upper` assuming 100% COD RTO; all 5 `HYP001`–`HYP005` claims (`<10s` dry-down, `₹700–₹900/mo` assuming `₹599` price); `GTE001`–`GTE004` Kill/Go thresholds; `PRC003` (`₹549`/`₹749`).

### Task 9 — Python Readiness Verdict: **NOT READY**
Out-of-the-box `pd.read_excel()` fails on **all 12 sheets** due to title/banner rows (`1–3`), 6 multi-table stacked layouts, 36 merged ranges, 0 Named Tables, mixed units/strings in numeric columns, composite text columns, text dates, conflicting `Cell B` labels, and 0%-populated primary tabs (`Reviews`, `Survey`, `Trends`, `Smoke Test`).

---

## 3. Complete Issue Register (34 Issues)

| Issue ID | Worksheet(s) | Cell / Column Ref | Problem Identified | Severity | Recommended Correction |
| :--- | :--- | :--- | :--- | :---: | :--- |
| **AUD-001** | `Survey_Pricing_Analysis`; `Marketing_Test_Results` | `Survey_Pricing_Analysis!B24:C25`; `Marketing_Test_Results!B7, B9` | Conflicting Price Cell labels: Survey defines `Cell B = ₹549` & `Cell C = ₹599`, whereas Smoke Test labels `₹599` as `Cell B` (`TST002`, `TST004`). | **Critical** | Rename `TST002` & `TST004` to `Cell C @ ₹599` and add explicit numeric `Price_Cell_INR` column. |
| **AUD-002** | `Customer_Reviews_Raw`; `Survey_Raw`; `Marketing_Test_Results`; `Market_Demand_Raw` | `B5:K104`; `B5:J424`; `D6:N9,D15:D16`; `D25:D28,F25:F28` | Primary data collection tables are 0% populated (1,000 review cells, 3,780 survey cells, 30 smoke-test input cells, 8 Trends cells). | **Critical** | Complete primary scraping, n=420 survey fieldwork, ₹25k smoke test, and Google Trends CSV export. |
| **AUD-003** | `Marketing_Benchmarks`; `Sources_Log` | `Marketing_Benchmarks!C10,F6:F10,I6:I9`; `Sources_Log!D21,G21,H21 (SRC017)` | `SRC017` (Jan 23, 2025 5paisa article) lacks FY26 revenue (`₹690.2 Cr`), ad spend (`₹235 Cr`), & EBITDA (`5.8%`); `FIN005` mislabels ₹2,955 Cr (100% EV) as `90.5% Stake Deal Value` (`~₹2,670 Cr` cash + `₹45 Cr` primary); dates misstated as `2026-01` / `Closed Jan 2026` (closed Apr 21, 2025). | **Critical** | Split `SRC017` into corrected HUL deal source (`2025-01-23` / `Closed Apr 2025`, 100% EV `₹2,955 Cr`) and new Source_ID for FY26 ROC filing. |
| **AUD-004** | `Survey_Pricing_Analysis`; `Sources_Log` | `Survey_Pricing_Analysis!A5:G11, B17`; `Sources_Log!A5:H23` | `Derm_Led_Survey_Pct`, `Hercules_Study_Pct`, and `PRC002` (`ATC10` promo) have no `Source_ID` column and no entries in `Sources_Log`. | **Critical** | Add `Source_ID` columns to Tables A & B and log EVERQ/1Lattice, Hercules Study, and `beminimalist.co` promo in `Sources_Log`. |
| **AUD-005** | `Sources_Log`; `Market_Demand_Raw` | `Sources_Log!H6, F6 (SRC002)`; `Market_Demand_Raw!K9:K10` | `SRC002` URL (`ibef.org/industry/healthcare-india`) returns **HTTP 404**, despite `Verified` status. | **Critical** | Update `SRC002` URL to active IBEF cosmeceuticals page hosting 1Lattice data and archive snapshot. |
| **AUD-006** | `Competitor_Analysis` | `Competitor_Analysis!G5, G10` | `G10` (`All Tracked SKUs`) computes `MEDIAN` (`₹359`) inside `Avg_Sale_INR` column (`G6:G9` compute Mean; true Mean = `₹591`). | **High** | Add a dedicated `Median_Sale_INR` column across all rows and compute true Mean (`₹591`) in `G10`. |
| **AUD-007** | `Customer_Review_Analysis`; `Customer_Reviews_Raw` | `Customer_Review_Analysis!A6:I11` vs `Customer_Reviews_Raw!I5:I104` | Dropdown allows `Other`, which is omitted from `Customer_Review_Analysis` (no `Other` or `Total` row). | **High** | Add `Other` (Row 12) and `Total / Coverage Check` (Row 13) to `Customer_Review_Analysis`. |
| **AUD-008** | `Market_Demand_Raw`; `Sources_Log` | `D11:D13,H11:H13,J11,J13,H19:H20,I19:I20`; `Sources_Log!F7` | `MKT006` (`₹10,296 Cr`) & `MKT008` (`₹2,314 Cr`) cite `SRC003` with 4.45× spread and conflicting `Verification_Status` (`Verified` vs `Requires Primary Check` vs `Partially Verified`); `CLN001–002` cite MarkNtel instead of primary *CosmoDerma* (Nov 2025) DOI. | **High** | Harmonize `Verification_Status`, add direct *CosmoDerma* DOI `Source_ID` for `CLN001–002`, and reconcile/drop `MKT008`. |
| **AUD-009** | `Sources_Log`; `Market_Demand_Raw` | `Sources_Log!G5 (SRC001)`; `Market_Demand_Raw!D6:H8` | `SRC001` page lacks `₹52,000 Cr` Online BPC (`MKT002`) and `₹6/ml` band claimed in `G5`; `MKT001` assumes `12.5%` midpoint of `11–14%` range & hidden `₹88/USD` conversion. | **High** | Fix `SRC001` `Metrics_Supported`, cite true source URLs for `MKT002` & `₹6/ml`, and expose FX & midpoint inputs. |
| **AUD-010** | `Competitor_Raw`; `Competitor_Analysis`; `Summary` | `Competitor_Raw!A6,A11:A12`; `Competitor_Analysis!B7:H7`; `Summary!E5` | `COMP007`/`COMP008` are variants of one Fixderma listing sharing `SRC012` (double-weighting Fixderma); `COMP002` (Minimalist HOCl non-SA spray) accounts for 53.5% of `Summary!E5` and pulls spray ₹/ml down from `₹5.39/ml` to `₹4.49/ml`. | **High** | Add `Parent_SKU_ID` & `Active_Category` columns; deduplicate Fixderma and separate SA-only sprays from HOCl. |
| **AUD-011** | `Competitor_Raw`; `Summary` | `Competitor_Raw!K5:L15`; `Summary!E12` | `Avg_Star_Rating` missing on 8/11 (72.7%) SKUs; `Review_Count` missing on 3/11 (27.3%) SKUs; `K11` & `K13` record star-rating counts inside `Review_Count`. | **High** | Capture missing ratings/review counts and split Col K into `Rating_Count` and `Written_Review_Count`. |
| **AUD-012** | All 12 Worksheets | Rows 1–3, Merged cells (36 ranges), Stacked tables (6 sheets) | Title/blank rows, vertically stacked multi-schemas, 36 merged ranges, and 0 Excel Named Tables break direct `pd.read_excel()` across all 12 sheets. | **High** | Normalize into flat single-table sheets (Row 1 headers, no merged cells) or define Excel Named Tables. |
| **AUD-013** | `Market_Demand_Raw`; `Competitor_Analysis`; `Marketing_Benchmarks` | `Market_Demand_Raw!D14`; `Competitor_Analysis!H9:H10`; `Marketing_Benchmarks!D6:D10` | Numeric columns contain incompatible ratios/text/mixed units (`4.45×` in INR Cr column, `'N/A (g)'`/`'Compare by Format'` in ₹/ml column, INR Cr + `%` in `Value` column). | **High** | Isolate `MKT_RATIO`, replace `H9:H10` strings with blank/`NaN`, and split INR vs `%` metrics in `Marketing_Benchmarks`. |
| **AUD-014** | `Market_Demand_Raw` | `Market_Demand_Raw!A24:K28` (Table C) | Only 4 single rows (`GTR001`–`GTR004`) pre-seeded for multi-month CSV time-series; `Source_ID` points to `SRC005` (Nykaa) instead of Google Trends. | **High** | Move to dedicated tidy `Google_Trends_Raw` sheet with composite `(Keyword, Month)` key and `trends.google.com` `Source_ID`. |
| **AUD-015** | `Summary`; `Market_Demand_Raw`; `Customer_Review_Analysis`; `Marketing_Test_Results`; `Data_Dictionary` | `Summary!D10:D21`; `Market_Demand_Raw!I6`; `Customer_Review_Analysis!I6:I11,F19`; `Marketing_Test_Results!G22:G25`; `Data_Dictionary!E5,E12` | 24 `Data_Status` cells violate `Data_Dictionary!D12` controlled list using 12 unauthorized labels. | **Medium** | Enforce `Data_Dictionary!D12` list via Excel Data Validation on all `Data_Status` columns. |
| **AUD-016** | `Sources_Log`; `Summary`; `Market_Demand_Raw` | `Sources_Log!D5:E23`; `Summary!H10:H21`; `Market_Demand_Raw!K19:K20,K25:K28` | `Publication_Date` mixes 5 string formats (`YYYY-MM`, `YYYY–YYYY`, `CY2025`, `YYYY-MM-DD`, `'Live'`); `Access_Date` stored as strings (`dt=s`). | **Medium** | Split `Publication_Date` into ISO date + period label + `Is_Live` flag; convert `Access_Date` to Excel date type. |
| **AUD-017** | `Market_Demand_Raw` | `Market_Demand_Raw!C11:C13,F6:H13` | Implicit `₹88/USD` FX rate applied across 2025/2026 estimates; 5/8 rows lack forecasts, 2/8 lack CAGR; formula direction flips (`F6` vs `H9:H10`). | **Medium** | Add `Original_Currency`, `Original_Value`, and explicit `FX_Rate` parameter cell; unify CAGR/Forecast formulas. |
| **AUD-018** | `Customer_Reviews_Raw`; `Survey_Raw`; `Summary` | `Customer_Reviews_Raw!B5:F104,K5:K104`; `Survey_Raw!B5:E424,H5:H424,J5:J424`; `Summary!F16` | Missing validations/formats on segmentation, rating, platform, and date fields; `Summary!F16` cites 12 survey questions while `Survey_Raw` has 9 data columns. | **Medium** | Add dropdown/numeric/date validations and align `Survey_Raw` columns with all 12 survey questions. |
| **AUD-019** | `Marketing_Test_Results` | `Marketing_Test_Results!G6:O9, E24, C22:D25` | `IFERROR(...,0)` in rows 6–9 returns `0` on zero denominator (inconsistent with Row 10); `GTE003` tests only Cell A (`₹499`); provisional gates lack power check. | **Medium** | Align zero-denominator checks with Row 10 (`=IF(denom=0,"",...)`), add `₹599` & lift gates, and document sample power. |
| **AUD-020** | `Competitor_Raw`; `Marketing_Test_Results` | `Competitor_Raw!N5:N15`; `Marketing_Test_Results!B6:B9` | Composite free-text fields mix platform, date, notes (3 rows omit dates in `N12,N14,N15`) and channel + cell + price. | **Medium** | Split into atomic columns (`Platform`, `Promo_Status`, `Observation_Date`, `Notes`; `Channel`, `Price_Cell_ID`, `Price_INR`). |
| **AUD-021** | `Survey_Pricing_Analysis`; `Survey_Raw` | `Survey_Pricing_Analysis!C16:D18,E17,D23:G25`; `Survey_Raw!F5:F424` | Hardcoded bundle MRPs (`349`, `549`, `599`); `ROUND(948*0.9,0)=853` causes `10.02%` vs `10.0%`; missing Total `n>=385` check & decision-rule formulas; text price dropdown risks `COUNTIFS` mismatch. | **Medium** | Link bundle MRPs dynamically, add Total/MoE & PASS/FAIL rule formulas, and use numeric validation on `F5:F424`. |
| **AUD-022** | `Marketing_Benchmarks` | `Marketing_Benchmarks!B15:L16, C21:I25` | Tables B & C omit `Verification_Status` (Table B omits `Data_Status`) despite `SRC018`/`019` lacking sample sizes; `AllOrder_Upper` applies COD RTO to 100% of orders; `CHN002` vs `BMK002` Meta CAC unreconciled. | **Medium** | Add `Data_Status` & `Verification_Status` to Tables B & C, document `AllOrder_Upper`, and add reconciliation note. |
| **AUD-023** | `Market_Demand_Raw`; `Marketing_Benchmarks`; `Sources_Log` | `Market_Demand_Raw!K14`; `Marketing_Benchmarks!I8`; `Sources_Log!A20 (SRC016)` | Invalid `'Formula'` string in `Source_ID` foreign-key column; `SRC016` unreferenced in any structured `Source_ID` column. | **Medium** | Replace `'Formula'` with `'INTERNAL_CALC'` or blank (`Calculated`), and link `SRC016` in `Survey_Pricing_Analysis` Table B. |
| **AUD-024** | `Data_Dictionary` | `Data_Dictionary!A4:F12` | Only 8 rows documented for 60+ fields; `D10:D11` mismatch Row 10 formulas; omits `AllOrder_Upper`, `MKT004/005` CAGR, `Verification_Status`, and raw enums. | **Medium** | Expand `Data_Dictionary` to cover all columns, formulas, and controlled vocabularies. |
| **AUD-025** | `Customer_Review_Analysis` | `Customer_Review_Analysis!A15:G20 (HYP001–HYP005)` | All 5 product/consumer claims are unverified targets/hypotheses; `HYP004` (`₹700–₹900/mo`) implicitly assumes unvalidated `₹599` price without disclosing it. | **Medium** | Keep strictly flagged as unverified hypotheses and parameterize `HYP004` across ₹499/₹549/₹599 scenarios. |
| **AUD-026** | `Competitor_Analysis`; `Summary` | `Competitor_Analysis!A5:J10`; `Summary!F13` | Uses unweighted `AVERAGEIF` of ₹/ml (`₹4.49/ml` vs `₹3.66/ml` weighted for Sprays); omits `Avg_MRP_INR`, `Avg_Discount_Pct`, `Avg_Star_Rating`, and the `₹6/ml` benchmark mentioned in `Summary!F13`. | **Medium** | Add volume-weighted ₹/ml, `Avg_Discount_Pct`, `Avg_Star_Rating`, and explicit `₹6/ml` comparison column. |
| **AUD-027** | `Sources_Log`; `Competitor_Raw` | `Sources_Log!H9:H20`; `Competitor_Raw!N7` | E-commerce URLs blocked automated checks (Nykaa `>100 headers`, D2C/Tira `403`, Myntra `502`); `N7` states `'D2C / Nykaa'` while `SRC008` is D2C-only. | **Medium** | Archive timestamped browser screenshots/PDFs for retail listings and align `N7` with `SRC008`. |
| **AUD-028** | `Customer_Review_Analysis`; `Survey_Pricing_Analysis`; `Summary` | `Customer_Review_Analysis!A4`; `Survey_Pricing_Analysis!A21`; `Summary!G5, D10:D21` | Section banners cite `A5:J104` (misses Col `K`) and `A5:I424` (misses Col `J`); `Summary!G5` & `D10:D21` statuses are static text instead of dynamic formulas. | **Medium** | Correct banner ranges and convert `Summary` status fields to `COUNTA`-driven formulas. |
| **AUD-029** | All 12 Worksheets | Sheet Views & Tables | Zero `freeze_panes`, `auto_filter`, or Excel Table definitions across all 12 sheets. | **Low** | Freeze header rows and apply AutoFilters / Excel Tables on flat raw tabs. |
| **AUD-030** | `Competitor_Analysis` | `Competitor_Analysis!E6:F9` | Uses Excel 2019+/365 `_xlfn.MINIFS` / `_xlfn.MAXIFS` functions. | **Low** | Document Excel 2019+ dependency or replace with legacy-compatible formulas if needed. |
| **AUD-031** | `Competitor_Raw` | `Competitor_Raw!C5:C15, M5:M15` | `C11:C12` duplicate pack size in `Product_SKU`; `SA`/`Salicylic Acid`/`BHA` notation varies; `COMP009` SA % undisclosed. | **Low** | Normalize `Product_SKU` names and split `Primary_Active` + `Active_Concentration_Pct`. |
| **AUD-032** | `Market_Demand_Raw`; `Marketing_Benchmarks`; `Marketing_Test_Results`; `Sources_Log` | `D14,C19:C20,H6:H13`; `D8:D9,J15:K16`; `M6:O10`; `G21` | Mixed `0.0%` vs `0.00%` and `0.0×` vs `0.00×` formats; `Sources_Log!G21` omits EBITDA margin (`FIN004`). | **Low** | Standardize display precision across metrics and update `Metrics_Supported`. |
| **AUD-033** | `Sources_Log` | `Sources_Log!D22 (SRC018)` | Logged as `2026-11-16` vs article header `November 15, 2026` (1-day offset). | **Low** | Verify timestamp and align `Publication_Date` to `2026-11-15` if matching article header. |
| **AUD-034** | `Customer_Reviews_Raw`; `Competitor_Raw`; Analysis Tabs | `Customer_Reviews_Raw!B5:C104`; Formula `""` cells | Missing `COMP_ID` foreign key in `Customer_Reviews_Raw`; 52 `""` formula outputs read as `None`/`NaN` in Pandas. | **Low** | Add `Competitor_Record_ID` dropdown in `Customer_Reviews_Raw` and coerce numeric columns in ETL. |

---

## Next Step (Awaiting Your Approval)

Per your instructions, **zero edits have been made to the original workbook**. Please review these findings and confirm if you approve proceeding to the **Data Cleaning & Restructuring Phase** (remediating the Critical/High structural, naming, formula, and source-documentation issues into a clean, Python-ready version of the workbook).
