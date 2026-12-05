# Evidence Closure Report — Minimalist Body Clarifying Spray (100 ml) GTM Capstone

**Audit Date:** December 5, 2026  
**Workbook Reference:** [Evidence_Closure_Register.xlsx](file:///D:/p/GTM/Evidence_Closure_Register.xlsx)  
**Product Concept Status:** `Hypothetical Concept — Not an Officially Launched Minimalist Product`  
**Go-To-Market Recommendation:** `Conditional GO (₹549–₹599 Solo + PRC003 ₹749 Duo)` | **Market Validation Status:** `NOT VALIDATED`

---

## 1. Executive Summary & True Evidence Closure Rate

This report implements a unified governance audit across all seven original capstone research gaps, split into **14 atomic tracked issues (`ISS01`–`ISS14`)** combining both **Execution Update Statuses** (`Resolved`, `Partially Resolved`, `Awaiting Primary Data`, `Awaiting Supplier Evidence`, `Awaiting External Confirmation`, `Deferred`) and **Phase 8 Workflow Stages** (`Closed`, `Under Review`, `Awaiting External Evidence`, `Deferred`, `Blocked`).

> [!IMPORTANT]
> **Zero-Inflation Accounting Rule:** Building empty collection templates (`Survey_Raw_Template.csv`, `Review_Collection_Template.csv`, `Campaign_Data_Template.csv`, `Manufacturing_BOM_Template.xlsx`, `3PL_Rate_Card_Template.xlsx`, `Google_Trends_Cleaned.csv`) does **NOT** mark an issue as `Resolved` or `Closed`.

| Metric (Formula-Driven in Excel Summary) | Count | Share (%) | Governance Meaning |
| --- | ---: | ---: | --- |
| **Total Tracked Capstone Issues** | **14** | **100.0%** | Covers all 7 major capstone issues at atomic level |
| **Resolved (`Closed`)** | **1** | **7.1%** | **True Evidence Closure Rate** (`ISS04`: live HTTP 200 verification of `SRC002`, `MKT002`, `MKT007`, and formal exclusion of `MKT006`) |
| **Partially Resolved** | **5** | **35.7%** | Analytical fix, model fix, or partial external verification complete (`ISS02`, `ISS05`, `ISS09`, `ISS13`, `ISS14`) |
| **Awaiting Primary Data** | **0** | **0.0%** | `ISS01` resolved via manual 2-batch Google Trends CSV import (`9` unique keywords, `261` weekly rows & `36` geo rows per batch, `2021-12-05` to `2026-11-29`). |
| **Awaiting Supplier Evidence** | **3** | **21.4%** | CMO BOM ₹90 & `360°` valve (`ISS10`), lab/stability `HYP001–005` (`ISS11`), 3PL & marketplace take-rates (`ISS12`) |
| **Awaiting External Confirmation** | **1** | **7.1%** | MarkNtel Advisors `2.61×` India Body Wash valuation divergence (`ISS03`) |
| **Deferred (`Future Validation Roadmap`)** | **3** | **21.4%** | Primary survey `0/500` (`ISS06`), genuine buyer reviews `0/100` (`ISS07`), 3 K-Means Persona slots held `HYPOTHESIS-BASED` (`ISS08`) |
| **Remaining Open Issues (All Non-Resolved)** | **13** | **92.9%** | Must clear before unconditional commercial scale-up |
| **Open `P0 - Critical` Gates** | **7** | **50.0%** | `ISS01`, `ISS02`, `ISS03`, `ISS06`, `ISS09`, `ISS10`, `ISS11` |

---

## 2. Detailed Issue-by-Issue Resolution Matrix (`ISS01`–`ISS14`)

| ID | Issue Summary | `Current_Status` | `Workflow_Stage` | Priority | Evidence & Resolution Outcome |
| --- | --- | --- | --- | --- | --- |
| `ISS01` | Google Trends India 5Y data (`2` batches, `9` unique terms) | `Resolved (Verified)` | `Closed` | `P0 - Critical` | Manual 2-batch CSV exports (`Batch 1`: `Salicylic acid body wash`, `Body acne`, `Back acne`, `Body acne spray`, `Body bumps`; `Batch 2`: `Keratosis pilaris`, `Body exfoliation`, `Strawberry legs`, `Body acne`, `Ingrown hair`) imported and validated (`261` weekly rows & `36` geo rows/batch, `2021-12-05` to `2026-11-29`). See [Google_Trends_Validation_Report.md](file:///D:/p/GTM/Google_Trends_Validation_Report.md). |
| `ISS02` | Bottom-Up SAM & body/spray adoption (`SAM_ASM_01–10`) | `Partially Resolved` | `Under Review` | `P0 - Critical` | Clinical back-acne incidence resolved via `IJDVL 2009` (`28.2%` back, `n=309`, `SRC032`); Bottom-Up Spray SAM (`₹4.81–₹163.59 Cr`) labelled strictly **`NOT VALIDATED`** until behavioural survey (`40%` treat body / `15%` spray switch) completes. |
| `ISS03` | MarkNtel `2.61×` Body Wash conflict (`$0.74B @ 7.80%` vs `$263M @ 16.50%`) | `Awaiting External Confirmation` | `Awaiting External Evidence` | `P0 - Critical` | Both live `HTTP 200` MarkNtel figures (`SRC029`, `SRC030`) audited cleanly side-by-side without averaging ([MarkNtel_Conflict_Analysis.md](file:///D:/p/GTM/MarkNtel_Conflict_Analysis.md)); formal publisher TOC confirmation still pending. |
| `ISS04` | `MKT002`, `MKT006` (`$1.17B`), and `SRC002` reconciliation | **`Resolved`** | **`Closed`** | `P0 - Critical` | `SRC002` restored (`Nov 25, 2026`); `MKT002` verified (`SRC026` Redseer `Apr 18, 2026`); `MKT006` (`3.87%`) formally excluded; FX normalized at `₹92.18/USD`. |
| `ISS05` | `ASM006 ₹6/ml` attribution & secondary sample sizes (`SRC018/019/022/023`) | `Partially Resolved` | `Under Review` | `P1 - High` | `ASM006` traced live to `SRC031` (Redseer `Jan 8, 2026` masstige **body lotion proxy**); `Hercules` audited as `n=100 Gen Z early signal` (`n=7,783` overall, `n=265` blind test); `Buzzlab` (`200+`) & `AAA` (`₹100+ Cr`) documented; `EVERQ` raw `n` remains `Not Disclosed`. |
| `ISS06` | Quantitative customer survey (`0/500`, missing schema fields) | `Deferred` | `Deferred` | `P0 - Critical` | 22-field questionnaire + `Occupation`, `Texture_Preference`, `Purchase_Motivation` added ([Customer_Survey_Questionnaire.md](file:///D:/p/GTM/Customer_Survey_Questionnaire.md)); `0/500` fielded per Primary Research Deferral. |
| `ISS07` | Genuine buyer reviews (`0/100` target) & VADER NLP | `Deferred` | `Deferred` | `P1 - High` | Schema & pipeline built with strict `<100` guard ([Customer_Research_Analysis.ipynb](file:///D:/p/GTM/Customer_Research_Analysis.ipynb)); `0/100` collected; zero synthetic reviews created. |
| `ISS08` | Customer segmentation & `3` K-Means persona slots (`Persona_1–3`) | `Deferred` | `Deferred` | `P1 - High` | Preserves `3` `K=3` slots cleanly labelled **`HYPOTHESIS-BASED`**; keeps `BEN_S1–S6` separate; clustering skipped programmatically below `n=385`. |
| `ISS09` | Omitted `Cell B ₹549` sensitivity + `₹0 / ₹20,000` paid smoke test | `Partially Resolved` | `Deferred` | `P0 - Critical` | `Cell B ₹549` (`Inv ₹494.10`, `CM1 ₹235.13`, `LTV:CAC 1.36×`) restored in [Corrected_Pricing_Sensitivity_Model.xlsx](file:///D:/p/GTM/Corrected_Pricing_Sensitivity_Model.xlsx); 3-arm plan (`₹6,666/₹6,667/₹6,667`) ready; live spend `₹0` (Deferred). |
| `ISS10` | Manufacturing BOM (`₹90` target) & `360°` inverted valve capacity | `Awaiting Supplier Evidence` | `Awaiting External Evidence` | `P0 - Critical` | Amber-flagged `BOM01–15` sheet & RFQ checklist ready; awaits 3 signed CMO/valve quotes (`+₹20` COGS cuts CM1 by `-₹20.68`). |
| `ISS11` | Stability, `360°` spray fatigue, HPLC `2%` assay & RIPT (`HYP001–005`) | `Awaiting Supplier Evidence` | `Awaiting External Evidence` | `P0 - Critical` | Test protocol documented in [Product_Stability_Test_Checklist.md](file:///D:/p/GTM/Product_Stability_Test_Checklist.md); claims remain strictly hypothetical until NABL/CRO lab pass. |
| `ISS12` | 3PL logistics (`₹65/₹45`, `2%` PG, `₹20` COD) & marketplace take-rates | `Awaiting Supplier Evidence` | `Awaiting External Evidence` | `P1 - High` | Structured [3PL_Rate_Card_Template.xlsx](file:///D:/p/GTM/3PL_Rate_Card_Template.xlsx) separates `LOG01–08`; awaits 2 signed 3PL quotes & Nykaa/Amazon/Blinkit `20–35%` fee cards. |
| `ISS13` | Retention Email ESP vs WhatsApp CRM separation & repeat telemetry | `Partially Resolved` | `Awaiting External Evidence` | `P1 - High` | [CRM_Email_Data_Model.md](file:///D:/p/GTM/CRM_Email_Data_Model.md) separates Email ESP (`18–24%` open) from WhatsApp (`60–78%` read); `1.85×` 12M LTV assumption awaits live cohort proof. |
| `ISS14` | Competitor PDP verification (`COMP001–011`) | `Partially Resolved` | `Awaiting External Evidence` | `P1 - High` | `7/11` SKUs verified (`HTTP 200`) for claims & usage ([Competitor_Master_Catalogue.xlsx](file:///D:/p/GTM/Competitor_Master_Catalogue.xlsx)); `COMP002/006/010` (`403/429/502`) & 8 India ratings retained strictly as `Not Disclosed`. |

---

## 3. Compliance with Verification Rules (`Rules 1–8`) & Future Validation Roadmap

Every workbook formula in [Evidence_Closure_Register.xlsx](file:///D:/p/GTM/Evidence_Closure_Register.xlsx) and supporting Phase 1–7 models was recalculated via Excel COM (`0` formula errors). Because `13/14` issues remain non-resolved and primary consumer/campaign data collection was explicitly deferred, this capstone enters a **Stage-Gate Pre-Launch Hold (`Conditional GO`)** governed by the **Future Validation Roadmap**:

1. **Gate 1 (Weeks 1–2 — Zero-Spend Secondary & Desk Closures):** Import manual 3-batch Google Trends CSVs (`GTR001–GTR012`), confirm MarkNtel TOC scope (`ISS03`), and manually verify `COMP002/006/010` & Indian marketplace ratings (`ISS14`).
2. **Gate 2 (Weeks 2–4 — Supplier, Lab & 3PL RFQs):** Collect `>=3` CMO + `360°` actuator RFQs (`ISS10`), `>=2` 3PL/marketplace rate cards (`ISS12`), and execute accelerated stability + HPLC/RIPT testing (`ISS11`).
3. **Gate 3 (Weeks 4–8 — Deferred Primary Consumer Fieldwork):** Execute `n >= 385` valid survey completes (`ISS06`), capture `>=100` genuine Indian buyer reviews (`ISS07`), run `Customer_Research_Analysis.ipynb` to validate or retire the `3` `HYPOTHESIS-BASED` Personas (`ISS08`), and deploy the `₹20,000` 3-arm smoke test (`₹499` / `₹549` / `₹749` Duo, `ISS09`) plus separated Email ESP/WhatsApp cohorts (`ISS13`).


---

## Reconciled Market Research & Execution Gap Register (5 December 2026)

| Research item | Current evidence | Status | Next action |
|---|---|---|---|
| MarkNtel July vs November | Conflicting estimates | Pending clarification | Obtain publisher explanation |
| Euromonitor 2024 Body Care | Secondary excerpt | Pending verification | Obtain original Passport table |
| Euromonitor product mapping | Incomplete | Pending | Verify product definitions |
| EMR valuation basis | Not disclosed | Pending | Obtain methodology clarification |
| TAM/SAM/SOM | Scenario model | Assumption-based | Validate filters |
| Primary customer research | Deferred | Not started | Conduct later |
| Paid marketing experiment | Deferred | Not started | Execute after approval |


---

## Manufacturing & Operations Pending Validation Register (5 December 2026)

| Item | Status |
|---|---|
| CMO commercial quotations (Bo, HCP, Black Pearl, Clarion) | Quotation required |
| Formulation development fees | Quotation required |
| Pilot batch pricing (500–1,000 units) | Quotation required |
| MOQ pricing at 3,000, 5,000, and 10,000 units | Quotation required |
| Aptar 360° actuator pricing | Quotation required |
| Packaging compatibility (SA recrystallisation, spring corrosion, leakage) | Sample testing required |
| Stability testing quotations (Eurofins, Intertek) | Quotation required |
| Dermatological testing quotations (Sigma Test HRIPT) | Quotation required |
| Final landed BOM (Low ₹66 / Base ₹109 / High ₹172 vs ₹90) | Assumption |
| Logistics account-specific rates | Quotation required |
| Final COD/RTO assumptions (17% vs 26% stress) | Pending validation |
| Final product format decision (Option A Spray vs Option B Lotion) | Pending validation |


---

## Research Limitations Register (5 December 2026)

| Organisation | Methodological Limitation | Impact on GTM Decision |
|---|---|---|
| **AAA Digital** | Ad-account sample & brand count `Not publicly disclosed`; reports CPP, not RTO-adjusted CAC | Use `₹450–₹1,080` as platform CPP benchmark only; validate true CAC in Gate 3 |
| **Buzzlab** | Tertiary synthesis; original Growww Tech report unread; per-channel `n` undisclosed | Re-attribute to Growww Tech/ClickPost; treat channel CACs as directional |
| **EVERQ / 1Lattice** | Brand-commissioned; total `n` & profile undisclosed; `58%/26%` conditional | Qualify denominator; do not treat as nationally representative |
| **Hercules** | Opt-in SuperJ smartphone panel; Gen Z skincare `n=100` (*early signal*); 100% reviews = qualitative | Label Gen Z stats as early signal and review-checking as qualitative |
| **Redseer** | Platform GMV tracking (`1,500+` brands) & Nykaa data, not disclosed consumer survey | Use for macro/channel direction only; do not cite as consumer survey |
