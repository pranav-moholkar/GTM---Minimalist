# Minimalist GTM Dashboard — Technical Data Model & Architecture Specification

**Target Application:** [Minimalist_GTM_Dashboard](file:///d:/p/GTM/Minimalist_GTM_Dashboard/index.html) (Self-contained 7-page offline interactive analytics dashboard)  
**Primary Authoritative Source:** [Cleaned_GTM_Dataset.xlsx](file:///d:/p/GTM/Cleaned_GTM_Dataset.xlsx) (`SHA-256`: `49c869b10b011cbd20e931c0775caf139e0de975c0c901fadd729560d4a612d9`)  
**Phase Model Sources:** [Market_Demand_Analysis.xlsx](file:///d:/p/GTM/Market_Demand_Analysis.xlsx), [Market_Estimate_Reconciliation.xlsx](file:///d:/p/GTM/Market_Estimate_Reconciliation.xlsx), [Updated_Source_Register.xlsx](file:///d:/p/GTM/Updated_Source_Register.xlsx), [SAM_Validation_Model.xlsx](file:///d:/p/GTM/SAM_Validation_Model.xlsx), [Competitor_Master_Catalogue.xlsx](file:///d:/p/GTM/Competitor_Master_Catalogue.xlsx), [Competitor_Analysis.xlsx](file:///d:/p/GTM/Competitor_Analysis.xlsx), [Customer_Review_Analysis.xlsx](file:///d:/p/GTM/Customer_Review_Analysis.xlsx), [Customer_Survey_Analysis.xlsx](file:///d:/p/GTM/Customer_Survey_Analysis.xlsx), [Minimalist_GTM_Financial_Model.xlsx](file:///d:/p/GTM/Minimalist_GTM_Financial_Model.xlsx), [Corrected_Pricing_Sensitivity_Model.xlsx](file:///d:/p/GTM/Corrected_Pricing_Sensitivity_Model.xlsx), [Manufacturing_BOM_Template.xlsx](file:///d:/p/GTM/Manufacturing_BOM_Template.xlsx), [3PL_Rate_Card_Template.xlsx](file:///d:/p/GTM/3PL_Rate_Card_Template.xlsx), [Marketing_Performance_Analysis.xlsx](file:///d:/p/GTM/Marketing_Performance_Analysis.xlsx), [Evidence_Closure_Register.xlsx](file:///d:/p/GTM/Evidence_Closure_Register.xlsx)

---

## 1. Conceptual Star & Hybrid Semantic Layer

The dashboard enforces strict separation between **Observed Facts** (`dim_competitors`, `fact_market_reconciliation`, `fact_fx_rates`, `fact_financials_entity`, `fact_consumer_drivers`, `fact_channel_benchmarks`), **Pending Fieldwork Tables** (`fact_reviews_raw [0/100]`, `fact_survey_raw [0/420]`, `fact_google_trends_12 [0/12]`, `fact_smoke_test [0/4]`), and **Parameterized Pro-Forma / Unvalidated Models** (`model_tam_sam_som`, `model_financial_inputs`, `model_cohort_12m`, `model_budget_plans`):

```
                    +-------------------------------+
                    |    dim_epistemic_governance    |
                    |  (Data_Status, Verif_Status,   |
                    |   Source_ID, HTTP_Status)      |
                    +---------------+---------------+
                                    |
        +---------------------------+---------------------------+
        |                           |                           |
        v                           v                           v
+---------------+          +------------------+        +--------------------+
| dim_product   |          | dim_scenario     |        | dim_channel        |
| Solo ₹499/549/|          | Conservative     |        | Meta/IG, Google,   |
| 599, PRC003   |          | Base (Default)   |        | Influencer, CRM,   |
| Duo, 11 SKUs  |          | Optimistic       |        | Organic SEO        |
+-------+-------+          +--------+---------+        +---------+----------+
        |                           |                            |
        +-------------+-------------+--------------+-------------+
                      |                            |
                      v                            v
       +-----------------------------+   +------------------------------+
       | fact_unit_econ_waterfall    |   | fact_12m_cohort_projection   |
       | Net_Rev, COGS, GM, CM1,     |   | M1..M12 New/Repeat Orders,   |
       | CAC, CM2, 12M_LTV, BEP      |   | Rev, GST_Excl, Mktg, EBITDA  |
       +-----------------------------+   +------------------------------+
```

### Core Source Mapping Table
| Semantic Table in Dashboard (`data.js`) | Authoritative Workbook & Worksheet | Record Count | Completeness | Missing-Data / Null Rule |
| :--- | :--- | :---: | :---: | :--- |
| `market_reconciliation` & `fx_rates` | `Market_Estimate_Reconciliation.xlsx` (`MKT006_008_Reconciliation`, `FX_Conversion_Rates`) | `9` rows + `3` FX benchmarks | `100%` | Excludes conflicting `MKT006` (`$1.17B / 3.87%`); retains `MKT007` + live `SRC029`; holds `MKT008` `Pending verification`; applies RBI/FBIL FY25 (`₹84.5756`) / FY26 (`₹88.3071`) without averaging |
| `tam_sam_som` | `Market_Estimate_Reconciliation.xlsx!TAM_SAM_SOM_Model` | `4` TAM, `8` SAM, `5` SOM rows | `100%` *(Mixed Sourced/Scenario)* | Clearly separates `[SOURCED]` TAM & Online Shares (`20%–35%`) from `[UNVALIDATED]` SAM assumptions & `[OPERATIONAL]` Phase 5–6 SOM (`Base Hybrid ₹1.33 Cr`) |
| `google_trends_12` & `trends_spec` | `Market_Estimate_Reconciliation.xlsx!Google_Trends_Registry_&_Spec` | `12` (`GTR001–012`) | **`0%`** | Enforces 3-state monitor (`verified_imported`, `unavailable`, `illustrative`), retains `N/A` on `0` CSV rows, & supports live client-side CSV `VAL01–05` validation |
| `sources` | `Updated_Source_Register.xlsx!Updated_Source_Register` | `32` (`SRC001–032`) | `100%` | Restores `SRC002` (`Nov 25, 2026`), `MKT002` (`SRC026`), adds `SRC031` (`Redseer Body Lotion ASM006`), `SRC032` (`IJDVL 2009 Truncal`) & sample-size audits (`Hercules n=100`, `EVERQ Not Disclosed`) |
| `sam_exec` & `sam_bottom_up` | `SAM_Validation_Model.xlsx` (`Executive_SAM_Summary`, `Bottom_Up_&_Top_Down_Model`) | `5` summary + `10` funnel rows | `Scenario Only` | Computes Bottom-Up Spray SAM (`₹4.81–₹163.59 Cr`, Base `₹34.36 Cr` Ex-GST) using `IJDVL 28.2%` non-double-counted ceiling; strictly `NOT VALIDATED` |
| `markntel_conflict` | `MarkNtel_Conflict_Analysis.md` / `Updated_Source_Register.xlsx` | `2` snapshots (`SRC029` vs `SRC030`) | `Unresolved` | Holds `2.61×` India Body Wash conflict (`$0.74B @ 7.80%` vs `$263M @ 16.50%`) strictly separate without averaging |
| `competitor_master` & `asm006_audit` | `Competitor_Master_Catalogue.xlsx` (`18` cols) | `11` (`10` unique) + `5` completeness checks | `Partial` | Captures verified HTTP 200 claims/directions (`7/11`), locks blocked `COMP002/006/010` & `SA%` as `Not Disclosed`, detaches `ASM006 ₹6/ml` to `SRC031` Cross-Format proxy |
| `reviews_status` | `Customer_Review_Analysis.xlsx` / `Review_Collection_Template.csv` | `0 / 100` (`REV001–100`) | **`DEFERRED`** | Pipeline guarded against `<100` genuine texts; zero synthetic sentiment bars; deferred to `Future Validation Roadmap` |
| `product_hypotheses` | `Cleaned_GTM_Dataset.xlsx!Product_Hypotheses` | `5` (`HYP001–005`) | `Unverified` | Explicitly isolated from observed reviews (`Unverified Targets`; gated by `Product_Stability_Test_Checklist.md`) |
| `survey_status`, `personas_hypothesis` & `power_audit` | `Customer_Survey_Analysis.xlsx` & `Survey_Raw_Template.csv` (`28` cols) | `0 / 500` (`385` valid target) + `3` Persona slots | **`DEFERRED`** | Adds `Occupation`, `Texture_Preference`, `Purchase_Motivation`; holds `Persona_1–3` (`K=3`) strictly `HYPOTHESIS-BASED` and separate from `BEN_S1–S6` |
| `smoke_test_3arm`, `bom_sheet` & `tpl_sheet` | `Corrected_Pricing_Sensitivity_Model.xlsx`, `Manufacturing_BOM_Template.xlsx`, `3PL_Rate_Card_Template.xlsx` | `17` pricing + `16` BOM + `8` 3PL lines | `Model Fixed / Quotes Pending` | Restores `Cell B (₹549)` cleanly (`CM1 ₹235.13`, `LTV:CAC 1.36×`); shades all `₹90` BOM & `₹65/₹45` 3PL assumptions amber |
| `retention_channels_separated` | `CRM_Email_Data_Model.md` | `3` isolated channels | `Schema Ready` | Isolates `Email ESP` (`18–24%` open) from `WhatsApp` (`60–78%` read) and `SMS`; live ESP telemetry pending cohort launch |
| `evidence_summary`, `evidence_register` & `future_validation_roadmap` | `Evidence_Closure_Register.xlsx` | `14` atomic issues (`ISS01–14`) + `3` gates | `7.1% Resolved` | Tracks both `Current_Status` & `Workflow_Stage`; never counts empty templates as `Closed` (`1/14 = 7.1%` Verified Closed) |
| `consumer_drivers` | `Cleaned_GTM_Dataset.xlsx!Consumer_Driver_Benchmarks` | `6` (`BEN_S1–S6`) | `100%` | Both `SRC022` & `SRC023` flagged `Partially Verified` (`n = N/A`); separates Discovery (`BEN_S4`) from Purchase (`BEN_S6`) |
| `financial_assumptions` & `unit_econ` | `Minimalist_GTM_Financial_Model.xlsx` (`Assumptions`, `Unit_Economics`, `Break_Even`, `Sensitivity`, `12M_Monthly`) | `3` Scenarios × `3` MRPs + `Duo` | `100%`*(Assumed)* | Blue/Amber visual cue on all unverified vendor costs (`COGS`, `Fulfilment`, `Repeats`); `18%` GST & `₹99` escrow excluded from revenue |
| `marketing_actuals` & `channel_bmk` | `Marketing_Performance_Analysis.xlsx` (`Actual_Tracker`, `Channel_Benchmarks`, `Budget_Models`, `Retention_LTV`) | `9` Tracker rows, `5` Channels, `3` ₹10L Plans | **`0% Actual`** | Never calculates ROAS from `Paid_Deposits_99 × ₹99`; separates Cold Acquisition from Owned/CRM |

---

## 2. Standard KPI Formulas & DAX-Equivalent Logic

1. **Net Ex-GST Revenue per Delivered Order (`Net_Rev`):**
   $$\text{Net\_Rev} = \frac{\text{MRP} \times (1 - \text{Promo\_Discount\_Pct})}{1 + \text{GST\_Rate}} \quad (\text{GST\_Rate} = 0.18)$$
   *Output GST Remitted* (`= Invoice - Net_Rev`) is never summed into Net Revenue or Gross Profit.

2. **Net Delivered & Retained Order Rate (`k`):**
   $$k = 1 - (\text{COD\_Share} \times \text{COD\_RTO\_Rate} + \text{Post\_Delivery\_Return\_Rate})$$
   *Base Value:* `1 - (0.43 * 0.17 + 0.02) = 0.9069` (`90.69%`).

3. **Contribution Margin 1 (`CM1`, Pre-Marketing):**
   $$\text{CM1} = (\text{Net\_Rev} - \text{COGS}) - \frac{\text{Fwd\_Ship}}{k} - \frac{\text{Fail\_Rate} \times \text{Rev\_Ship} + (\text{RTO\_Share} \times \text{Dmg\_Pct} + \text{Post\_Ret}) \times \text{COGS}}{k} - \text{PG\_COD\_Fee}$$

4. **Effective Delivered CAC (`Eff_CAC`) & 1st-Order `CM2`:**
   $$\text{Eff\_CAC} = \frac{\text{Pre\_RTO\_CAC}}{k}, \qquad \text{CM2} = \text{CM1} - \text{Eff\_CAC}$$

5. **12-Month Contribution Margin LTV (`LTV_CM`) & Max Affordable CAC:**
   $$\text{LTV\_CM} = \text{CM1} + (\text{Orders}_{12\text{M}} - 1) \times (\text{CM1} - \text{CRM\_Repeat\_Cost})$$
   - **Max CAC (1st-Order Break-Even):** `= CM1`
   - **Max CAC (12M `1:1` Payback):** `= LTV_CM`
   - **Max CAC (Healthy `3:1` LTV:CAC):** `= LTV_CM / 3`

6. **Allowable Paid CPC at Click-to-Order Rate `CVR`:**
   $$\text{Max\_CPC}_{\text{1st-Ord}} = (\text{CM1} \times k) \times \text{CVR}$$

7. **Guarded Telemetry Aggregation (`Actual_Campaign_Tracker`):**
   ```javascript
   // Strict zero-denominator and non-deposit ROAS protection
   const calcCTR = (imp, clk) => (imp > 0 ? clk / imp : null); // Renders "Pending" when null, NEVER 0.0%
   const calcROAS = (revExclDeposits, spend) => (spend > 0 && revExclDeposits !== null ? revExclDeposits / spend : null);
   ```

---

## 3. Interactive Filter Architecture & Cross-Page Propagation

| Page / Global Filter Control | Target Pages | Linked Dataset Slices & Measures Updated |
| :--- | :--- | :--- |
| **Scenario Switcher** (`Conservative`, `Base`, `Optimistic`) | Pages 1, 5, 6, 7 | Recomputes Discount `%`, COGS, Delivery Rate `k`, Blended CAC, Repeat Orders, Monthly Opex, Break-Even Units/Rev, M1–M12 P&L, & Max CAC |
| **Product / Price Tier Filter** (`Solo ₹499`, `Solo ₹549`, `Solo ₹599`, `Duo PRC003 ₹749`, `All`) | Pages 1, 5, 6, 7 | Updates Unit Waterfall, GST vs Net Rev cards, Max CPC curves, Break-Even thresholds, and Smoke-Test cell comparison |
| **Competitor Category & Brand Filters** | Pages 1, 3 | Filters `competitor_skus`, recalculates visible count/avg ₹/ml & positioning matrix highlights (preserving wash vs spray warning & excluding `g` from `₹/ml`) |
| **Market Scope Filter** (`All`, `Macro vs Clinical`, `Body Care`) | Page 2 | Dynamically updates Market Size bar chart & CAGR table without merging incompatible scopes |
| **Time Horizon Selector** (`M1–M3 Q1`, `M1–M6 H1`, `M1–M12 Full Year`) | Pages 1, 6 | Slices 12-Month cohort orders, cumulative revenue, marketing spend, and cash-flow break-even curves |
| **Live Unit-Economics Sandbox Sliders** (`COGS`, `Blended CAC`, `Fail Rate`, `12M Orders`) | Page 5 | Real-time client-side recalculation of `CM1`, `CM2`, `LTV_CM`, `LTV:CAC`, and `Max CPC @ 2% CVR` |
| **Geography & Channel Selectors** (`Geography: All India [Trends Pending]`, `Channel Filter`) | Pages 2, 7 | Updates geographic disclosure panel (`SRC021 Pending`) and filters Channel Benchmark & ₹10L Budget Plan tables |

---

## 4. Visual Governance & ElevenLabs Editorial Bento Architecture
- **Palette & Typography:** Adopted the ElevenLabs-inspired Obsidian Hero + Bento Editorial system (`#0c0a09` atmospheric fluted dark banner, `EB Garamond` serif hero/display KPIs, `#f5f5f5` canvas, `#ffffff` 20px-radius cards, high-contrast `#0c0a09` dark anchor cards, pastel status pills `mint/sky/peach/rose/stone`, custom dark glass pill dropdowns, interactive `CAC Multiplier` popover, `Diff vs. Base` comparisons, SVG crosshair scrubbing, and `Command Menu` `/` / `Ctrl+K`).
- **Zero-vs-Null & Grounded Strictness:** Zero fabricated curves (`Trends` retains `N/A` on `0/12` CSV rows; `94–142` mock curves rejected), zero fabricated TAM (`₹4,850 Cr` mock rejected in favor of `₹6,063 / ₹5,900 Cr` TAM & `₹34.36 Cr` Base Bottom-Up Spray SAM `NOT VALIDATED`), zero fake persona shares (`3` `K=3` slots strictly `HYPOTHESIS-BASED`), exact `11` real competitor SKUs (`COMP001–011` + `SRC031` `ASM006`), and true Phase 8 closure `1 / 14 (7.1%)` never inflated by UI clicks.


---

## Addendum: Section 15 Market Sizing & Reconciled Benchmarks (5 December 2026)

- **Primary Reference:** `India_Body_Care_Body_Lotion_Market_Research_FINAL_Reconciled.md`
- **Dashboard Integration (`Minimalist_GTM_Dashboard/app.js`):**
  - `Consolidated Secondary Research Benchmarks` card: 1Lattice (`USD 27B -> 39B` BPC), BEAUTY&YOU (`USD 16.8B` BPC), Honasa/RedSeer (`23%` Bath & Body), Euromonitor Passport (`INR 26,652.4M` 2022; `INR 36,453.8M` 2024 excerpt), MarkNtel Jul 2026 (`USD 263M -> 710M`), MarkNtel Nov 2026 CG19194 (`USD 0.74B -> 1.25B`), EMR (`USD 636.94M` / `686.62M -> 1,455.14M`).
  - `Section 15: TAM / SAM / SOM Scenario Model` card: Conservative (`₹2,414 cr` -> `₹48.3 cr` -> `₹0.48 cr`), Base (`₹3,825 cr` [`USD 450M` planning anchor] -> `₹143.4 cr` -> `₹2.87 cr`), Upside (`₹6,290 cr` -> `₹377.4 cr` -> `₹11.32 cr`).


- **Research Validation & Pending Evidence (`app.js`):** Added dedicated status table (`Verified`, `Public Evidence Available`, `Partially Verified`, `Assumption`, `Not Publicly Disclosed`, `Pending Validation`, `Deferred`).


- **Competitor Product Research (`COMP001–COMP011`, 2026-12-05):** Integrated `competitor_product_research_report.md` into `app.js` (`renderCompetitorTab()` & `renderPricingTab()`), keeping the **100 ml 2% SA Spray** pricing scenario (`₹459` direct mean, `₹549` MRP, `₹494.10` 10% promo, `+7.7%` premium, `₹749` Duo) separate from the **Leave-on Lotion** model.


- **Manufacturing & Operations Tab (`ops` in `index.html` & `app.js`):** Added 8th dashboard page covering Stage-Gate 1 Format Decision, 4 CMOs, 13-component BOM (`₹66/₹109/₹172`), Aptar `360°` & NABL testing (`₹2.50L`), Logistics/COD/RTO (`₹84.88`–`₹141.17`), Email/WhatsApp CRM (`₹1.10` / `₹5.00`), and 4-scenario Unit Economics.


- **Research Evidence & Methodology Tab (`evidence` in `index.html` & `app.js`):** Added 9th dashboard page with 5 KPI cards, 5-organisation methodology comparison, and `CLM01–CLM10` claim verification register.
