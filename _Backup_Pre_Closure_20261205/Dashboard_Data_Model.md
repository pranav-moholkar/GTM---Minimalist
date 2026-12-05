# Minimalist GTM Dashboard — Technical Data Model & Architecture Specification

**Target Application:** [Minimalist_GTM_Dashboard](file:///d:/p/GTM/Minimalist_GTM_Dashboard/index.html) (Self-contained 7-page offline interactive analytics dashboard)  
**Primary Authoritative Source:** [Cleaned_GTM_Dataset.xlsx](file:///d:/p/GTM/Cleaned_GTM_Dataset.xlsx) (`SHA-256`: `49c869b10b011cbd20e931c0775caf139e0de975c0c901fadd729560d4a612d9`)  
**Phase Model Sources:** [Market_Demand_Analysis.xlsx](file:///d:/p/GTM/Market_Demand_Analysis.xlsx), [Market_Estimate_Reconciliation.xlsx](file:///d:/p/GTM/Market_Estimate_Reconciliation.xlsx), [Updated_Source_Register.xlsx](file:///d:/p/GTM/Updated_Source_Register.xlsx), [Competitor_Analysis.xlsx](file:///d:/p/GTM/Competitor_Analysis.xlsx), [Customer_Review_Analysis.xlsx](file:///d:/p/GTM/Customer_Review_Analysis.xlsx), [Customer_Survey_Analysis.xlsx](file:///d:/p/GTM/Customer_Survey_Analysis.xlsx), [Minimalist_GTM_Financial_Model.xlsx](file:///d:/p/GTM/Minimalist_GTM_Financial_Model.xlsx), [Marketing_Performance_Analysis.xlsx](file:///d:/p/GTM/Marketing_Performance_Analysis.xlsx)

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
| `sources` | `Updated_Source_Register.xlsx!Updated_Source_Register` | `30` (`SRC001–030`) | `100%` | Restores `SRC002` (`HTTP 200` Nov 25, 2026) & `MKT002` (`SRC026` Apr 18, 2026) and traces RBI FX + MarkNtel PR origins |
| `competitor_skus` | `Cleaned_GTM_Dataset.xlsx!Competitor_Raw` | `11` (`10` unique) | `100%`*(partial attrs)* | Missing ratings (`8/11`) & counts (`3/11`) preserved as `null` -> rendered as `"N/A"`; `₹/g` (`COMP003`) never mixed with `₹/ml` |
| `competitor_stats` | `Competitor_Analysis.xlsx` (`Category_Stats`) | `6` segments | `100%` | Separates rinse-off `Wash (ml)` from `Leave-On Spray (ml)` and `SA-Only Dedup` (`₹4.82/ml` vol-wt) |
| `reviews_status` | `Customer_Review_Analysis.xlsx` | `0 / 100` (`REV001–100`) | **`0%`** | NLP pipeline & `8-topic` vs `7-code` taxonomy ready; zero synthetic sentiment bars |
| `product_hypotheses` | `Cleaned_GTM_Dataset.xlsx!Product_Hypotheses` | `5` (`HYP001–005`) | `100%` | Explicitly isolated from observed reviews (`Unverified Targets`) |
| `survey_status` & `power_audit` | `Customer_Survey_Analysis.xlsx!Statistical_Power_&_MoE` | `0 / 420` (`5` scenarios) | **`0%`** | Displays missing schema fields (`Occupation`, `Texture_Preference`, `Purchase_Motivation`) & `±8.3 pp` MoE (`16.7 pp` MDE) |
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

## 4. Visual Governance & Non-Slop UX Rules Applied
- **Palette & Typography:** Minimalist clinical editorial system (`#FAFAFA` background, `#FFFFFF` elevated cards, `#0F172A` primary ink, `#0F766E` recommended teal accent, `#B45309` assumption amber, `#B91C1C` critical/pending alert, `tabular-nums` alignment on all numeric columns).
- **Zero-vs-Null Compliance:** Any `0`-response primary source (`Google_Trends_Raw`, `Customer_Reviews_Raw`, `Survey_Raw`, `Marketing_Test_Results`) displays explicit `PENDING PRIMARY DATA` cards and required sample/export actions rather than empty zero-height charts.
