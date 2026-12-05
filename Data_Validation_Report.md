# Data Cleaning & Validation Report — Minimalist Body Clarifying Spray GTM Project

**Original Workbook Status:** Strictly Unmodified (`SHA-256`: `5a2611392708fd5e5739111988c3f81a75a2333e8fde30a426c87985ec2995af`)  
**Scope Constraint:** Data Cleaning and Validation Only (No Market Analysis Performed; Zero Synthetic/Invented Data)  

**Generated Deliverables (`D:\p\GTM\`):**
1. `Cleaned_GTM_Dataset.xlsx` — 24 tidy, single-table worksheets (Row 1 headers, 0 merged cells, 24 native Excel Tables, 351 Excel-recalculated formulas)
2. `Data_Cleaning_Log.xlsx` — 5-tab transformation, resolution, flagging, and validation audit log
3. `Data_Validation_Report.md` — This validation summary report

---

## 1. Summary of Issues Corrected (26 Internally Resolved)

Out of **34 total issues** logged in `Data_Quality_Report.xlsx` (**5 Critical, 9 High, 14 Medium, 6 Low**), **26 issues** (`22 Corrected`, `3 Corrected & Flagged`, `1 Verified Compatible`) are fully resolved in `Cleaned_GTM_Dataset.xlsx`, while **8 issues** are schema-corrected and explicitly flagged awaiting external primary fieldwork or source verification:

### Critical & High Issues Addressed
- **`AUD-001` (Critical — Corrected):** Fixed cross-sheet monadic cell labeling conflict. `Marketing_Test_Results` rows `TST002` and `TST004` (`₹599`) were relabeled from `'Cell B @ ₹599'` to `Price_Cell_ID = 'Cell C'`, `Tested_Price_INR = 599` (preserving `Original_Channel_Label`), aligning cleanly with `Monadic_WTP_Tracker` (`Cell A = ₹499`, `Cell B = ₹549`, `Cell C = ₹599`). Added `GTE005` in `Provisional_Decision_Gates` for `Cell C (₹599)` Buy Now intent rate.
- **`AUD-003` (Critical — Corrected & Flagged):** Corrected `Minimalist_Financials` (`FIN005`): fixed label from `'90.5% Stake Deal Value'` to `'100% Pre-Money Enterprise Valuation (HUL Deal)'` (`₹2,955.0 Cr`) and closing date from `'Closed Jan 2026'` to `2025-04-21` (announced Jan 22, 2025). Fixed `SRC017` publication date from `2026-01` to `2025-01-23`. Reattributed `FIN001` (`₹690.2 Cr` FY26 revenue), `FIN002` (`₹235.0 Cr` FY26 ad spend), and `FIN004` (`5.8%` EBITDA margin) from `SRC017` to new `SRC025` (FY26 ROC financial press reports), while setting `FIN003` (`34.0%`) to `INTERNAL_CALC`.
- **`AUD-004` (Critical — Corrected, Sample `n` Pending):** Added structured `Source_ID` columns to `Consumer_Driver_Benchmarks` and `Bundle_Price_Scenarios`, and added `SRC022` (EVERQ / 1Lattice survey), `SRC023` (Hercules study), and `SRC024` (Minimalist D2C `ATC10` live promo) to `Sources_Log`.
- **`AUD-006` (High — Corrected):** Fixed `Competitor_Analysis` Mean-vs-Median bug: added a dedicated `Median_Sale_INR` column across all 6 segments; `All Tracked SKUs (Overall)` now reports true arithmetic **`Mean_Sale_INR = ₹591`** separately from **`Median_Sale_INR = ₹359`**.
- **`AUD-007` (High — Corrected):** Added `'Other'` (Row 8) and `'Total_Coded_Reviews'` (Row 9) to `Customer_Review_Analysis`, matching all 7 dropdown categories in `Customer_Reviews_Raw!J2:J101`.
- **`AUD-010` (High — Corrected & Flagged):** Added `Parent_SKU_ID`, `Is_Duplicate_Pool_Variant`, `Active_Category`, and `Include_In_SA_Spray_Benchmark` to `Competitor_Raw`; added a dedicated **`Leave-On Spray (ml) — SA-Only Dedup`** row in `Competitor_Analysis` (`2` SKUs: `COMP007`, `COMP009`; Mean `₹482`; Vol-Weighted **`₹4.82/ml`**) separating out non-SA HOCl (`COMP002`, `2,476` reviews) and Fixderma's duplicate 50 ml variant (`COMP008`).
- **`AUD-012`, `AUD-013`, `AUD-014` (High — Corrected):** Decomposed all 12 multi-table/merged worksheets into **24 flat, single-table worksheets** (Row 1 headers, `0` merged cells, `24` Excel Tables with `freeze_panes='A2'`). Extracted `MKT_RATIO` (`4.45×`) into `Market_Audit_Checks`, separated `Google_Trends_Raw`, cleared text placeholders (`'N/A (g)'`, `'Compare by Format'`) from numeric columns, and split `Minimalist_Financials` into `Value_INR_Cr` and `Value_Pct`.

### Medium & Low Issues Corrected
- **`AUD-015` (Medium):** Resolved all `24` `Data_Status` taxonomy violations across all 24 sheets (`0` violations remaining against `Data_Dictionary`).
- **`AUD-016`, `AUD-033` (Medium/Low):** Converted all `Access_Date` and date fields (`Observation_Date`, `Event_or_Filing_Date`, `Publication_Date_ISO`) into typed Excel dates (`yyyy-mm-dd`); updated `SRC018` to `2026-11-15`.
- **`AUD-017` (Medium):** Added `Original_Currency`, `Original_Current_Size`, `Original_Unit`, and linked `Assumed_FX_INR_per_USD` (`₹88.00`) and `Macro_BPC_CAGR_Midpoint` (`12.5%`) to centralized `Assumptions_Register`.
- **`AUD-018`, `AUD-021`, `AUD-034` (Medium/Low):** Added dropdown/integer/date validations across `Customer_Reviews_Raw` (plus `Competitor_Record_ID` FK), `Survey_Raw` (plus `Q10–Q12` columns), and `Google_Trends_Raw`; linked `Bundle_Price_Scenarios` dynamically to `Competitor_Raw` & `Monadic_WTP_Tracker`; added Cochran `n >= 385` adequacy & PASS/FAIL formulas to `Monadic_WTP_Tracker`.
- **`AUD-019` (Medium):** Replaced `IFERROR(...,0)` in `Marketing_Test_Results` rows 2–5 with `IF(OR(Denom="",Denom=0),"",...)` so pending/zero denominators never render false `0.0%` or `0.00×`.
- **`AUD-020`, `AUD-022`, `AUD-023`, `AUD-024`, `AUD-025`, `AUD-026`, `AUD-028`, `AUD-029`, `AUD-031`, `AUD-032`:** Parsed composite free-text fields into atomic columns while preserving original verbatim columns; added `Verification_Status` & `Data_Status` to `Paid_Media_Benchmarks` and `Channel_CAC_Benchmarks`; replaced `'Formula'` with `'INTERNAL_CALC'`; linked `SRC016`; expanded `Data_Dictionary` to 22 entries; isolated `Product_Hypotheses` and exposed `HYP004` implicit `₹599` assumption; added `Vol_Weighted_Sale_per_ml_INR`, `Avg_Discount_Pct`, and `₹6/ml` ceiling comparison; replaced static `Summary` statuses with live `Executive_KPIs` and `Workbook_Readiness` formulas.

---

## 2. Issues Still Pending External Action (8 Issues)

These issues are structurally resolved and flagged inside `Cleaned_GTM_Dataset.xlsx`, but cannot be closed without external primary fieldwork or primary document retrieval (per the rule against inventing data):

1. **`AUD-002` (Critical — Primary Fieldwork):** `100` customer reviews (`Customer_Reviews_Raw`), `420` survey responses (`Survey_Raw`), `₹25k` paid media smoke test (`Marketing_Test_Results`, `Smoke_Test_Setup_Costs`), and monthly Google Trends CSV data (`Google_Trends_Raw`) remain `0%` populated.
2. **`AUD-003` (Critical — Direct MCA Filing Check):** `FIN004` (`5.8%` EBITDA margin) remains `Partially Verified` under `SRC025` pending direct MCA/ROC filing extraction.
3. **`AUD-004` (Critical — Sample Sizes `n`):** `Derm_Led_Sample_n` (`SRC022`) and `Hercules_Sample_n` (`SRC023`) remain blank/`Partially Verified` until full-text study PDFs/URLs are retrieved.
4. **`AUD-005` (Critical — Broken URL):** `SRC002` (`https://www.ibef.org/industry/healthcare-india`) returned `HTTP 404 Not Found`; `MKT004` & `MKT005` downgraded to `Requires Primary Check` until the active IBEF URL is confirmed.
5. **`AUD-008` (High — Paywalled MarkNtel Subset):** `MKT006` (`₹10,296 Cr`) vs `MKT008` (`₹2,314 Cr`) `4.45×` conflict (`SRC003`) remains flagged (`MKT006 = Partially Verified`, `MKT008 = Requires Primary Check`) pending full MarkNtel report verification. (`CLN001`–`CLN002` are now properly credited to `SRC020` *CosmoDerma* Nov 2025.)
6. **`AUD-009` (High — Source Page Verification):** `MKT002` (`₹52,000 Cr` Online BPC) and `ASM006` (`₹6/ml` masstige band) were absent from the `SRC001` Redseer digest page and remain flagged `Requires Primary Check`.
7. **`AUD-011` (High — Missing Live Retail Attributes):** `8/11` missing `Avg_Star_Rating` values, `3/11` missing `Reported_Count` values, and distinguishing written review counts from rating counts on `COMP007`/`COMP009` remain pending manual browser capture.
8. **`AUD-027` (Medium — Bot-Blocked Retail Snapshots):** Automated checks were blocked by Nykaa (`>100 headers`), Minimalist/DermaCo/Tira (`HTTP 403`), and Myntra (`HTTP 502`); timestamped browser screenshots/PDFs should be archived.

---

## 3. Records Removed or Flagged

- **Records Removed:** **`0` records removed.** All `11` rows in `Competitor_Raw`, `8` rows in `Market_Demand_Raw`, `2` rows in `Clinical_Citations`, `5` rows in `Minimalist_Financials`, `2` rows in `Paid_Media_Benchmarks`, `5` rows in `Channel_CAC_Benchmarks`, `6` rows in `Consumer_Driver_Benchmarks`, `3` rows in `Bundle_Price_Scenarios`, `5` rows in `Product_Hypotheses`, and `19` original `Sources_Log` rows (`SRC001`–`SRC019`) were retained intact (`MKT_RATIO` was relocated—not deleted—to `Market_Audit_Checks`).
- **Records Flagged (Full Details in `Data_Cleaning_Log.xlsx!Flagged_Records_Register`):**
  - `COMP008` (`Is_Duplicate_Pool_Variant = Yes`, `Include_In_SA_Spray_Benchmark = No`, missing `Reported_Count` & `Observation_Date`).
  - `COMP002` (`Active_Category = Non-SA / Adjacent Active`, `Include_In_SA_Spray_Benchmark = No` — Hypochlorous Acid spray).
  - `COMP003` (`Active_Category = Non-SA / Adjacent Active`, weight-based `180 g` isolated in `Sale_per_g_INR = ₹1.49/g`, `Platform` aligned to `Minimalist D2C`).
  - `COMP007` & `COMP009` (`Count_Metric_Type = Rating Count (Conflated in Raw)`).
  - `COMP010` & `COMP011` (missing count/rating/date preserved as blank; `COMP011` flagged `Is_Prestige_Outlier = Yes`).
  - `MKT006` & `MKT008` (`Scope_Conflict_Flag = Yes — 4.45x Spread (SRC003)`).
  - `MKT001`, `MKT003`, `MKT007` (`Epistemic_Class = Published Secondary + Assumption` linking explicit `₹88/USD` FX & `12.5%` CAGR midpoint).
  - `FIN001`–`FIN005`, `BMK001`–`BMK002`, `CHN001`–`CHN005`, `BEN_S1`–`BEN_S6`, `HYP001`–`HYP005`, `GTE001`–`GTE005`, and all pending primary rows (`REV001–100`, `SUR001–420`, `TST001–004`, `GTR001–004`).

---

## 4. Validation Suite Results (14 Passed, 2 Pending External, 0 Failed)

> **Build-Time Remediation Note:** During initial Microsoft Excel COM validation, Excel rejected the draft file (`0x800A03EC`) due to two OpenPyXL XML issues: (1) documentation formulas in `Data_Dictionary` starting with `"="` without a `"Formula: "` prefix, and (2) setting both worksheet-level `auto_filter` and Excel `Table` filters on the same range. Both were fixed, and the final `Cleaned_GTM_Dataset.xlsx` opened, fully recalculated (`CalculateFullRebuild()`), and saved cleanly in Microsoft Excel.

| Validation ID | Check Description | Observed Outcome | Status |
| :--- | :--- | :--- | :---: |
| **VAL-01** | Source Workbook Immutability | `SHA-256` identical before & after (`5a261139...`) | **PASS** |
| **VAL-02** | Python `pd.read_excel()` All 24 Sheets | `0` `Unnamed:` columns; `0` merged cells | **PASS** |
| **VAL-03** | Excel Native Tables & Freeze Panes | `24/24` native Excel Tables; `24/24` `freeze_panes='A2'` | **PASS** |
| **VAL-04** | Full Microsoft Excel Recalculation | `351` formulas evaluated; `0` `#` errors; `0` uncached values | **PASS** |
| **VAL-05** | Price Cell Label Consistency (`AUD-001`) | `Monadic_WTP_Tracker` Cell C = `₹599`; `Marketing_Test_Results` Cell C = `[599, 599]` | **PASS** |
| **VAL-06** | Competitor Mean vs Median (`AUD-006`) | All Tracked `Mean_Sale_INR = ₹591`; `Median_Sale_INR = ₹359` | **PASS** |
| **VAL-07** | Competitor ₹/ml & `g` Calculations | SA-Only Dedup Vol-Weighted = `₹4.82/ml`; `COMP003` = `₹1.49/g` | **PASS** |
| **VAL-08** | Market Growth & CAGR Math | `MKT001 = 396,447` (`12.50%`), `MKT004 = 11.03%`, `MKT005 = 12.00%` | **PASS** |
| **VAL-09** | `Data_Status` Controlled Taxonomy | `0` violations across all 24 sheets | **PASS** |
| **VAL-10** | `Sources_Log` Foreign-Key Integrity | `0` broken `Source_ID` references across all sheets | **PASS** |
| **VAL-11** | Typed Excel Date Storage | `Access_Date`, `Observation_Date`, `Event_or_Filing_Date`, `Publication_Date_ISO` typed as Excel dates | **PASS** |
| **VAL-12** | Missing Values Preserved (No Zero Fill) | Missing ratings (`8`), counts (`3`), reviews (`100`), surveys (`420`), Trends (`4`), test inputs (`4`) remain blank/`NaN` | **PASS** |
| **VAL-13** | Zero-Denominator Formula Protection | All pending `Marketing_Test_Results` ratios evaluate to blank/`NaN` (not `0%`) | **PASS** |
| **VAL-14** | Record Preservation (`0` Silent Deletions) | `Competitor_Raw = 11` rows; `Market_Demand_Raw = 8` rows; `Sources_Log = 25` rows | **PASS** |
| **VAL-15** | Primary Fieldwork Data Completeness | `0/100` reviews, `0/420` surveys, `₹0/₹25k` test, `0/4` Trends | **PENDING** |
| **VAL-16** | External Source URL & Primary Doc Check | `SRC002` HTTP 404; retail sites bot-blocked; agency `n` undisclosed | **PENDING** |
