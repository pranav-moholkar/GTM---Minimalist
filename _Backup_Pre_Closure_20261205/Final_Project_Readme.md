# Minimalist 100 ml Body Clarifying Spray (2% Salicylic Acid) — D2C GTM Capstone Index & Governance Guide

**Organization:** Minimalist (`Uprising Science Pvt. Ltd.`) — Category Expansion Analytics  
**Proposed SKU:** `100 ml` Leave-On Body Clarifying Spray (`2% Salicylic Acid`, India D2C + Marketplace + Q-Commerce)  
**Market Validation Ruling:** **`NOT VALIDATED AT SPRAY / CONCERN LEVEL`** (Macro/Body-Lotion/Clinical ceilings reconciled; spray-specific demand & pricing await `n~500` survey, `0/100` buyer reviews, `0/12` Trends CSV imports, and `₹20k` smoke test)  
**Strategic Verdict:** **`CONDITIONAL GO` (`₹549–₹599` MRP + `PRC003 ₹749` Wash + Spray Regimen Duo)** — strictly rejecting `₹499` standalone paid growth.

---

## 1. Capstone & Gap-Resolution Deliverables (Final Architecture)

| Deliverable | Format & Location | Description & Scope |
| :--- | :--- | :--- |
| **Interactive Web Dashboard** | [Minimalist_GTM_Dashboard/index.html](file:///d:/p/GTM/Minimalist_GTM_Dashboard/index.html) (`index.html`, [styles.css](file:///d:/p/GTM/Minimalist_GTM_Dashboard/styles.css), [data.js](file:///d:/p/GTM/Minimalist_GTM_Dashboard/data.js), [app.js](file:///d:/p/GTM/Minimalist_GTM_Dashboard/app.js)) | Self-contained 7-page dashboard supporting reconciled `MKT006–008` FX toggles, interactive `TAM/SAM/SOM` explorer (`NOT VALIDATED` SAM badges), 3-state Google Trends governance (`Verified Imported`, `Unavailable [Retained N/A]`, `Illustrative`), `12`-term table (`GTR001–012`), live in-browser CSV validator, and `SRC001–030` register. |
| **Market Reconciliation Workbook** | [Market_Estimate_Reconciliation.xlsx](file:///d:/p/GTM/Market_Estimate_Reconciliation.xlsx) | `6`-sheet Excel-formula model (`0` errors) resolving `MKT006–008` `4.45×` gap (`MKT006` excluded, `MKT007` + live `SRC029` retained, `MKT008` pending verification; never averaged), RBI/FBIL FX rates (`₹84.5756` FY25 / `₹88.3071` FY26), `TAM/SAM/SOM` layer math, and `12`-term Trends registry. |
| **Updated Source Register** | [Updated_Source_Register.xlsx](file:///d:/p/GTM/Updated_Source_Register.xlsx) | Complete `SRC001–SRC030` log restoring broken `SRC002` (`HTTP 200` Nov 25, 2026) and verifying `MKT002` (`SRC026` Apr 18, 2026), `SRC027`, `SRC028` (RBI FX), and `SRC029–030`. |
| **Google Trends Data Dictionary** | [Google_Trends_Data_Dictionary.md](file:///d:/p/GTM/Google_Trends_Data_Dictionary.md) | Documents `HTTP 429` block (`2026-12-05`), `8`-field schema (`keyword`, `date`, `geography`, `interest_index`, `category`, `search_type`, `source_url`, `extraction_date`), `12`-term `3`-batch anchor (`salicylic acid body wash`) protocol, and `VAL01–05` checks. |
| **Trends CSV Validator & Template** | [validate_and_import_trends.py](file:///d:/p/GTM/validate_and_import_trends.py) · [Google_Trends_CSV_Import_Template.csv](file:///d:/p/GTM/Google_Trends_CSV_Import_Template.csv) | Standalone Python CLI + CSV schema rejecting missing dates, duplicate keys, inconsistent geographies, and invalid `0–100` indices while strictly forbidding volume conversion. |
| **Market Sizing Methodology** | [Market_Sizing_Methodology.md](file:///d:/p/GTM/Market_Sizing_Methodology.md) | 6-factor forensic investigation of `MKT006–008`, RBI FX documentation, separate `TAM/SAM/SOM` equations isolating sourced anchors vs scenario hypotheses, and unresolved gaps table. |
| **Master Strategy Report (MD + PDF)** | [GTM_Strategy_Report.md](file:///d:/p/GTM/GTM_Strategy_Report.md) · [GTM_Strategy_Report.pdf](file:///d:/p/GTM/GTM_Strategy_Report.pdf) | Updated 14-chapter blueprint (`5`-page print PDF) incorporating reconciled `MKT006–008` rulings, `TAM/SAM/SOM`, and `12`-keyword Trends protocol. |
| **Executive Presentation (PPTX)** | [Minimalist_GTM_Presentation.pptx](file:///d:/p/GTM/Minimalist_GTM_Presentation.pptx) | Widescreen (`16:9`) **18-slide executive deck** verified via Microsoft PowerPoint COM PDF/PNG inspection, including dedicated Reconciliation (Slide 5), 12-Term Trends CSV Workflow (Slide 6), and `TAM/SAM/SOM` Separation (Slide 7). |
| **Dashboard Data Model Spec** | [Dashboard_Data_Model.md](file:///d:/p/GTM/Dashboard_Data_Model.md) | Star-schema contracts covering all Phase 1–7 semantic tables, DAX/JS measures, and non-fabrication guards. |

---

## 2. Phase-by-Phase Analytical Archive (Phases 0–7)

| Phase | Notebooks & Spreadsheets | Written Reports & Visual Assets | Key Quantitative Headline |
| :--- | :--- | :--- | :--- |
| **0 · Raw Audit** | [00_Data_Audit.ipynb](file:///d:/p/GTM/00_Data_Audit.ipynb) · [Data_Quality_Report.xlsx](file:///d:/p/GTM/Data_Quality_Report.xlsx) | [Data_Audit_Summary.md](file:///d:/p/GTM/Data_Audit_Summary.md) | Audited all `12` source worksheets; logged structural, unit, formula, and missingness risks without mutating raw input. |
| **1 · Cleaning & Validation** | [Cleaned_GTM_Dataset.xlsx](file:///d:/p/GTM/Cleaned_GTM_Dataset.xlsx) · [Data_Cleaning_Log.xlsx](file:///d:/p/GTM/Data_Cleaning_Log.xlsx) | [Data_Validation_Report.md](file:///d:/p/GTM/Data_Validation_Report.md) | Resolved `26` critical/high audit items; preserved `8` open gates; tagged `Observed` vs `Assumed` vs `Pending`. |
| **2 · Market Demand & Reconciliation** | [01_Market_Demand_Analysis.ipynb](file:///d:/p/GTM/01_Market_Demand_Analysis.ipynb) · [Market_Demand_Analysis.xlsx](file:///d:/p/GTM/Market_Demand_Analysis.xlsx) · [Market_Estimate_Reconciliation.xlsx](file:///d:/p/GTM/Market_Estimate_Reconciliation.xlsx) | [Market_Demand_Report.md](file:///d:/p/GTM/Market_Demand_Report.md) · [Market_Sizing_Methodology.md](file:///d:/p/GTM/Market_Sizing_Methodology.md) · [Google_Trends_Data_Dictionary.md](file:///d:/p/GTM/Google_Trends_Data_Dictionary.md) · [Market_Demand_Charts/](file:///d:/p/GTM/Market_Demand_Charts/01_market_hierarchy_and_scale.png) | `MKT006` (`$1.17B / 3.87%`) excluded; `MKT007` (`$686.62M CY25`) + live `SRC029` (`$0.74B CY26 @ 7.80%`) match `<0.1%` (`₹5,807–₹6,535 Cr` RBI FX); `SRC002` & `MKT002` restored `HTTP 200`; `0/12` Trends (`N/A`). |
| **3 · Competitor Bench** | [02_Competitor_Analysis.ipynb](file:///d:/p/GTM/02_Competitor_Analysis.ipynb) · [Competitor_Analysis.xlsx](file:///d:/p/GTM/Competitor_Analysis.xlsx) | [Competitor_Analysis_Report.md](file:///d:/p/GTM/Competitor_Analysis_Report.md) · [Competitor_Charts/](file:///d:/p/GTM/Competitor_Charts/03_competitor_positioning_matrix.png) | `11` rows (`10` unique SKUs); `2` SA Spray brands (`₹4.82/ml` vol-wt 100 ml, `2,149` ratings) vs `4` Washes (`151,483` reviews, `70.5×`); Minimalist owned `9,843` reviews (`COMP001–003`). |
| **4 · Customer Reviews** | [03_Customer_Review_Analysis.ipynb](file:///d:/p/GTM/03_Customer_Review_Analysis.ipynb) · [Customer_Review_Analysis.xlsx](file:///d:/p/GTM/Customer_Review_Analysis.xlsx) | [Customer_Review_Insights_Report.md](file:///d:/p/GTM/Customer_Review_Insights_Report.md) · [Customer_Review_Charts/](file:///d:/p/GTM/Customer_Review_Charts/01_review_collection_coverage_and_gaps.png) | `0/100` buyer review texts collected (retailer anti-bot blocks); VADER + `8`-topic NLP pipeline ready; `HYP001–005` kept strictly unverified. |
| **5 · Survey & Pricing** | [04_Customer_Survey_Analysis.ipynb](file:///d:/p/GTM/04_Customer_Survey_Analysis.ipynb) · [Customer_Survey_Analysis.xlsx](file:///d:/p/GTM/Customer_Survey_Analysis.xlsx) | [Customer_Segmentation_Report.md](file:///d:/p/GTM/Customer_Segmentation_Report.md) · [Pricing_Analysis_Report.md](file:///d:/p/GTM/Pricing_Analysis_Report.md) · [Customer_Insights_Charts/](file:///d:/p/GTM/Customer_Insights_Charts/02_secondary_consumer_drivers_comparison.png) | `0/420` survey responses; `3` schema gaps (`Occupation`, `Texture_Preference`, `Purchase_Motivation`); `K=3` Personas pending; `BEN_S1–S6` shows Reviews (`100%`) & Derms (`36–56%`) vs Influencer Buy (`2–8%`). |
| **6 · Financial Model** | [05_Financial_Model.ipynb](file:///d:/p/GTM/05_Financial_Model.ipynb) · [Minimalist_GTM_Financial_Model.xlsx](file:///d:/p/GTM/Minimalist_GTM_Financial_Model.xlsx) | [Unit_Economics_Report.md](file:///d:/p/GTM/Unit_Economics_Report.md) · [Financial_Scenario_Analysis.md](file:///d:/p/GTM/Financial_Scenario_Analysis.md) · [Financial_Charts/](file:///d:/p/GTM/Financial_Charts/01_unit_economics_waterfall_and_prices.png) | Base Hybrid (`70% ₹549 + 30% ₹749 Duo`) delivers `₹132.52L` (`₹1.33 Cr`) Net Ex-GST SOM & `+₹5.35L` Y1 EBITDA (`CumBE M9`); `₹499` loses `-₹16.96L`; `±20%` MRP swing (`₹305.69`) is `#1` lever. |
| **7 · Marketing & 90D Plan** | [06_Marketing_Analysis.ipynb](file:///d:/p/GTM/06_Marketing_Analysis.ipynb) · [Marketing_Performance_Analysis.xlsx](file:///d:/p/GTM/Marketing_Performance_Analysis.xlsx) | [Marketing_Strategy_Report.md](file:///d:/p/GTM/Marketing_Strategy_Report.md) · [90_Day_Marketing_Roadmap.md](file:///d:/p/GTM/90_Day_Marketing_Roadmap.md) · [Marketing_Charts/](file:///d:/p/GTM/Marketing_Charts/03_budget_allocation_scenarios.png) | Smoke test `₹0 / ₹20k` spent (`Cell B ₹549` missing); Owned SEO (`₹94`) & CRM (`₹132`) beat solo 3:1 caps; Plan C `₹10.0L` yields `6,330` orders (`₹33.65L` Net Rev), `₹157.97` CAC, `3.37×` ROAS, `+₹9.71L` `CM2`. |

---

## 3. Data Immutability & Verification Ledger

Both foundational Excel workbooks remained completely unmodified throughout the project and gap-resolution sprint:

- **Original Uploaded Research Workbook:** `media_1796396618866_1e593709.xlsx`  
  - **`SHA-256`:** `5a2611392708fd5e5739111988c3f81a75a2333e8fde30a426c87985ec2995af`
- **Phase 2 Approved Cleaned Dataset:** [Cleaned_GTM_Dataset.xlsx](file:///d:/p/GTM/Cleaned_GTM_Dataset.xlsx)  
  - **`SHA-256`:** `49c869b10b011cbd20e931c0775caf139e0de975c0c901fadd729560d4a612d9`
- **Formula Audit Status:** [Minimalist_GTM_Financial_Model.xlsx](file:///d:/p/GTM/Minimalist_GTM_Financial_Model.xlsx), [Marketing_Performance_Analysis.xlsx](file:///d:/p/GTM/Marketing_Performance_Analysis.xlsx), [Market_Estimate_Reconciliation.xlsx](file:///d:/p/GTM/Market_Estimate_Reconciliation.xlsx), and [Updated_Source_Register.xlsx](file:///d:/p/GTM/Updated_Source_Register.xlsx) verified via Excel COM with **`0` formula evaluation errors**.

---

## 4. Complete Unresolved Issues & Exact Evidence Needed to Close

| Unresolved Issue | Current Status | Exact Evidence Needed to Close |
| :--- | :--- | :--- |
| **1. Google Trends Demand Data (`GTR001–012`)** | `0/12` imported; `/trends/api/explore` returned `HTTP 429` (`2026-12-05`) | Export `Batch 1–3` `multiTimeline.csv` & `geoMap.csv` from `trends.google.com` (`salicylic acid body wash` anchor) & validate via `validate_and_import_trends.py` or dashboard CSV uploader |
| **2. SAM Body-Care & Spray Conversion Shares** | `Clinical SAM ₹29.5–₹185.9 Cr` & `Lotion SAM ₹34.8–₹212.2 Cr` remain `NOT VALIDATED` scenarios | Licensed `1Lattice` body-vs-face split + `n~500` gross primary survey results quantifying incidence and spray vs wash switching |
| **3. MarkNtel `2.61×` Internal Variance (`MKT008`) & Paywalls** | `$263M / 16.5%` (`Top-5 57%`) vs `$740M / 7.8%` (`Top-5 48%`) unresolved across 2 live MarkNtel URLs | MarkNtel analyst boundary disclosure + EMR/R&M methodology appendix clarifying Retail RSP vs Manufacturer MSP valuation |
| **4. Primary Customer Reviews (`0/100`) & Survey (`0/420`)** | Retail scraping blocked; `3` survey schema fields (`Occupation/Texture/Motivation`) missing; Personas `K=3` pending | Manual browser-captured `>=100` buyer reviews + upgraded `n~500` gross survey responses (`>=385` Cochran valid) |
| **5. Paid Smoke Test (`₹0 / ₹20,000`) & `Cell B ₹549`** | Zero live ad impressions/clicks/orders; `Cell B ₹549` excluded | Launch `3`-price Meta/Google smoke test enforcing `GTE001–005`, UTM tracking, and strict `₹99` escrow exclusion |
| **6. Supply-Chain BOM (`₹90`), `360°` Valve Capacity & Channel Actuals** | `₹90` COGS, `>=3k–5k/mo` bottle capacity, `3PL`, PG/COD, and Email ESP rates unverified | Signed CMO BOM + `HYP001–005` lab stability tests, 3PL rate card, and Email ESP historical cohort benchmark |
| **7. Competitor Catalog & Secondary Sample Size Gaps** | `8/11` star ratings & `3/11` counts missing, `11/11` verbatim PDP texts missing, `COMP009` SA% undisclosed; `SRC018/019/022/023` `n` undisclosed; `ASM006` `₹6/ml` citation missing | Manual PDP capture across all `11` rows + original sample disclosures from AAA Digital, Buzzlab, EVERQ/1Lattice, Hercules & Redseer |
