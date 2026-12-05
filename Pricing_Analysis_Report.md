# Minimalist Body Clarifying Spray (100 ml) — Pricing & Unit Economics Report

**Project:** Minimalist D2C Go-to-Market (GTM) Analytics — Proposed 100 ml Body Clarifying Spray (India)  
**Primary Source Workbook:** [Cleaned_GTM_Dataset.xlsx](file:///d:/p/GTM/Cleaned_GTM_Dataset.xlsx) (SHA-256: `49c869b10b011cbd20e931c0775caf139e0de975c0c901fadd729560d4a612d9`, unmodified)  
**Analysis Notebook & Workbook:** [04_Customer_Survey_Analysis.ipynb](file:///d:/p/GTM/04_Customer_Survey_Analysis.ipynb) | [Customer_Survey_Analysis.xlsx](file:///d:/p/GTM/Customer_Survey_Analysis.xlsx)  
**Supporting Competitor Benchmark:** [Competitor_Analysis_Report.md](file:///d:/p/GTM/Competitor_Analysis_Report.md)  
**Status Banner:** **STATED WTP (`0 / 420`) & PAID SMOKE TEST (`₹0 / ₹25,000` SPENT) BOTH PENDING** — No empirical choice shares or deposit conversion rates exist yet.

---

## Executive Summary

1. **Primary WTP & Behavioral Evidence Status:** Both the monadic willingness-to-pay survey (`Survey_Raw` / `Monadic_WTP_Tracker`: **`0 / 420` responses**) and the `₹25,000` painted-door smoke test (`Marketing_Test_Results`: `₹0` of `₹20,000` media spend; `Smoke_Test_Setup_Costs`: `₹0` of `₹5,000` setup; `0` paid `₹99` UPI deposits) remain **`Pending Primary Data`**. No empirical choice shares, Wilson confidence intervals, or Chi-square price-elasticity differences can be claimed today.
2. **Solo Acquisition Economics Are Structurally Underwater Pre-COGS Across All Three MRPs:** Across Minimalist's observed `10.0%` catalog discount, effective solo `100 ml` AOVs are **`₹449` (`₹499` Cell A)**, **`₹494` (`₹549` Cell B)**, and **`₹539` (`₹599` Cell C)**. Every single standalone AOV—and even full `₹499–₹599` MRP—falls **below** the Bath & Body COD-adjusted Delivered CAC benchmark of **`₹690`** (`BMK002`, `43.0%` COD share, `17.0%` COD RTO), yielding **`0.65×–0.78×`** first-order revenue-to-CAC ratios **before deducting COGS, 18% GST, primary packaging, and fulfillment**.
3. **Regimen Bundling or Low-CAC Cross-Sell Is Required for First-Order Viability:** Pairing the spray with Minimalist's `SA + LHA 2% Body Wash` (`COMP001`, `₹349` MRP) lifts first-order revenue above `₹690` CAC—reaching **`1.09×` (`₹749` Test Duo `PRC003`)** and **`1.24×` (`₹853` separate cart w/ `ATC10` `PRC002`)** pre-COGS—while cutting the repeat orders needed to match Meta's `3.2×` blended ROAS threshold (`BMK002`) via `₹120` WhatsApp/CRM reactivation (`CHN004`) from **`12–29` orders (solo)** down to **`4–5` orders (duo)**.
4. **Conditional Pricing Recommendation (`₹549` MRP Pre-Fieldwork Hypothesis Only):** Prior to primary survey & smoke-test execution, **`₹549` MRP (`₹5.49/ml`; `~₹494` at `10%` catalog promo)** + **`₹749` Wash + Spray Duo (`PRC003`)** is the strongest conditional anchor: it sits `-0.2%` vs. Fixderma's `₹550` MRP (`-3.9%` vs. Fixderma's `₹514` live sale price under a `10%` promo), stays below the `₹6.00/ml` masstige ceiling (`ASM006`), undercuts Be Bodywise kits (`₹758–₹843`, `SRC016`), and preserves `+₹50` gross headroom per unit vs. `₹499`. **Final MRP selection remains strictly gated on primary monadic survey shares (`Share_B >= 0.85 * Share_A`) and revealed smoke-test behavior.**

---

## 1. Monadic WTP Framework (`₹499` vs. `₹549` vs. `₹599`) & Decision Rules

In [Cleaned_GTM_Dataset.xlsx](file:///d:/p/GTM/Cleaned_GTM_Dataset.xlsx) (`Monadic_WTP_Tracker`), respondents are randomized across three independent single-price monadic cells (`Target_Cell_n = 140` per cell; `420` total; Cochran target `>= 385` valid responses after `Attention_Check_Pass`). No respondent sees more than one price point, eliminating within-subject anchor bias:

| Cell ID | Monadic Price Cell | Tested MRP (`₹`) | Target `n` | Valid `n` | Selected `n` | Observed Choice Share (`95%` Wilson CI) | Pre-Registered Decision Rule |
| :---: | :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| `WTP001` | **Cell A:** Sub-`₹500` Intro Anchor *(Also in Ad Test)* | `499` | `140` | `0` | `0` | `Pending (N/A)` | Justifies `₹499` launch only if relative lift vs. Cell C `>= 25%`: `(Share_A - Share_C) / Share_C >= 0.25` |
| `WTP002` | **Cell B:** Midpoint Test MRP *(Survey-Only; Excluded from `₹20k` Ad Split)* | `549` | `140` | `0` | `0` | `Pending (N/A)` | Retain **`₹549` MRP** if `Share_B >= 0.85 * Share_A` (revenue-maximizing rule) |
| `WTP003` | **Cell C:** Original Brief MRP *(Also in Ad Test)* | `599` | `140` | `0` | `0` | `Pending (N/A)` | Retain **`₹599` MRP** only if `Share_C >= 0.85 * Share_A` |
| `WTP_TOTAL` | **Total Valid Survey Sample** | `—` | `385` *(Cochran)* | `0` | `0` | `Pending (N/A)` | Gate: `Valid_Overall_n >= 385` after `Attention_Check_Pass == Yes` |

### 1.1 Automated Statistical Protocol in [04_Customer_Survey_Analysis.ipynb](file:///d:/p/GTM/04_Customer_Survey_Analysis.ipynb)
- **Wilson Score 95% Confidence Intervals:** Computed automatically per cell via `(p + z²/(2n) ± z * sqrt(p(1-p)/n + z²/(4n²))) / (1 + z²/n)` (`z = 1.959964`) once `Valid_Exposed_n > 0`, ensuring bounded CIs even at extreme choice shares.
- **Hypothesis Testing:** Two-proportion `z`-tests / SciPy Chi-square contingency tests evaluate pairwise differences `(A vs. B)`, `(B vs. C)`, and `(A vs. C)` only when valid cell counts are populated; significance (`p < 0.05`) is never claimed on pending or underpowered samples.
- **Statistical Power Reality (`Statistical_Power_&_MoE`):** At full `n = 140/cell` (`0%` attrition), per-cell 95% MoE is **`±8.3 pp`** (`0.0828`) and the minimum detectable effect (`80%` power, `alpha = 0.05`) between two cells is **`16.7 pp` (`0.1674`)**. Under `10%–15%` attention-check attrition, valid overall `n` drops to `378–357` (below Cochran `385`) and MDE widens to **`17.7–18.2 pp`**. Small single-digit share gaps (`~5–10 pp`) between `₹499`, `₹549`, and `₹599` will therefore be statistically indistinguishable without over-recruiting (`~500` gross panel completes). Refer to [01_survey_readiness_and_power_analysis.png](file:///d:/p/GTM/Customer_Insights_Charts/01_survey_readiness_and_power_analysis.png).

---

## 2. Stated WTP vs. Revealed Smoke-Test Gap (`₹25,000` Design Conflict)

**Critical Rule:** *Stated willingness to pay in a survey is NOT actual purchase behavior.* Hypothetical survey responses systematically overstate purchase conversion relative to live checkout commitment.

Review of `Marketing_Test_Results`, `Smoke_Test_Setup_Costs`, and `Provisional_Decision_Gates` in [Cleaned_GTM_Dataset.xlsx](file:///d:/p/GTM/Cleaned_GTM_Dataset.xlsx) reveals two critical design constraints:

1. **Cell B (`₹549`) Is Excluded from the Paid Smoke Test:** The planned `₹20,000` paid media split tests only **`Cell A (₹499)`** (`TST001` Google Search `₹6,000` + `TST003` IG Reels `₹4,000`) against **`Cell C (₹599)`** (`TST002` Google Search `₹6,000` + `TST004` IG Reels `₹4,000`), alongside `₹5,000` fixed setup (`FIX001` `₹3,000` painted-door PDPs + Razorpay `₹99` escrow + `FIX002` `₹2,000` 3 lo-fi UGC Reels; total `₹25,000`). Consequently, **`₹549` currently has zero behavioral (`₹99` deposit) test coverage**.
2. **Low Statistical Precision at `₹20,000` Ad Budget (`GTE001`–`GTE005`):**
   - `GTE001` (`Google Search CTR`, Kill `<3.0%`, Go `>=6.0%`) requires `>= 300` clicks before kill calls.
   - `GTE003` / `GTE005` (`Buy Now Intent Rate`, Kill `<4.0%`, Go `>=8.0%`) warn they are **underpowered if `PDP_Visitors < 250` per cell**.
   - `GTE004` (`₹99 Refundable Deposit CVR`, `ASM005`, Kill `<0.8%`, Go `>=2.0%`) explicitly notes: **"At ₹20k spend, expected deposits may be <10; treat as directional."**

---

## 3. Competitor Anchor & Portfolio Regimen Pricing Alignment

From [Competitor_Analysis_Report.md](file:///d:/p/GTM/Competitor_Analysis_Report.md) (`11` observations across `10` unique listings) and `Bundle_Price_Scenarios` (`PRC001`–`PRC003`), the three proposed `100 ml` prices position Minimalist against direct sprays, washes, and its own catalog as follows:

| Offer / Benchmark | Pack (`ml`/`g`) | MRP (`₹`) | Live / Implied Sale (`₹`) | Sale `₹/ml` | Positioning Relative to Proposed Spray Cells |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **Cell A (`WTP001` Proposed)** | `100 ml` | `499` | `449` *(at 10% off)* | `₹4.49` *(MRP ₹4.99)* | Matches `The Love Co` sale (`₹449`); undercuts `Fixderma` sale (`₹514`) by `12.6%`. |
| **Cell B (`WTP002` Proposed)** | `100 ml` | `549` | `494` *(at 10% off)* | `₹4.94` *(MRP ₹5.49)* | `-₹1` vs. `Fixderma` MRP (`₹550`); `-3.9%` vs. `Fixderma` sale (`₹514`); `+10.0%` vs. `Love Co` sale. |
| **Cell C (`WTP003` Proposed)** | `100 ml` | `599` | `539` *(at 10% off)* | `₹5.39` *(MRP ₹5.99)* | Ties `Love Co` MRP (`₹599`); MRP `₹5.99/ml` sits `-₹0.01/ml` below `ASM006` masstige ceiling (`₹6.00/ml`). |
| `Fixderma Salyzap 2% SA Spray` (`COMP007`) | `100 ml` | `550` | `514` (`6.5%` off) | `₹5.14` | Sole disclosed `2% SA` direct spray peer (`4.4★`, `2,127` ratings on Nykaa). |
| `The Love Co Bacne Warrior` (`COMP009`) | `100 ml` | `599` | `449` (`25.0%` off) | `₹4.49` | Direct spray (`4.1★`, `22` ratings on Myntra); SA `%` **undisclosed**. |
| `Minimalist HOCl Spray` (`COMP002`, Own) | `200 ml` | `399` | `359` (`10.0%` off) | `₹1.80` | **Internal anchor risk:** `2×` volume at `₹1.80/ml` vs. `₹4.49–₹5.39/ml` SA spray; requires clinical separation. |
| `Minimalist SA + LHA Wash` (`COMP001`, Own) | `200 ml` | `349` | `314` (`10.0%` off) | `₹1.57` | Rinse-off wash (not equivalent to leave-on); cross-sell base for regimen duos. |
| `The Derma Co 1% SA Lotion` (`COMP010`) | `250 ml` | `399` | `359` (`10.0%` off) | `₹1.44` | Low-cost leave-on lotion (`250 ml`); `Minimalist Niacinamide Lotion` (`COMP003`) is `180 g` (`₹1.49/g`, non-comparable units). |
| `Paula's Choice 2% BHA` (`COMP011`) | `210 ml` | `2,850` | `2,850` (`0%` off) | `₹13.57` | Prestige imported ceiling (`+152%` to `+202%` on `₹/ml` basis above proposed Minimalist promo prices). |

### Portfolio Bundle Pricing Scenarios (`Bundle_Price_Scenarios`)
- **`PRC001` — Original Brief Bundle (`₹899` vs. `₹948` Combined MRP, `5.17%` savings):** Pairs `Cell C (₹599)` + `Wash (₹349)`. **Dominated / flawed offer:** sits higher than a shopper's organic `₹853` separate cart under Minimalist's live `ATC10` (`10% off > ₹599`) cart promo.
- **`PRC002` — Separate Cart w/ Live `ATC10` (`₹853` effective, `10.02%` savings):** Benchmark (`Partially Verified` via `SRC024`) showing live cart discounting creates a natural `₹853` AOV at `₹599` spray MRP.
- **`PRC003` — Recommended Test Duo (`₹749` vs. `₹898` Combined MRP, `16.59%` savings):** Pairs `Cell B (₹549)` + `Wash (₹349)`, undercutting Be Bodywise back-acne kits (`₹758–₹843`, `SRC016`) while lifting transaction AOV `+51.6%` above a standalone `₹494` spray sale.

---

## 4. Unit Economics: Effective AOV vs. Paid Media CAC (`BMK002` & `CHN001`–`005`)

Benchmark economics from `Paid_Media_Benchmarks` (`BMK002`: Bath & Body `CPP_Low ₹380`, `CPP_Mid ₹640`, `CPP_High ₹900`, `COD_Share 43.0%`, `COD_RTO 17.0%`, **`Delivered_CAC_COD_Adj = ₹690`**, `Delivered_CAC_AllOrder_Upper = ₹771`, `Meta_ROAS 3.2x–5.0x`, `Partially Verified` `SRC018`), `Channel_CAC_Benchmarks` (`CHN001` Google `₹650`, `CHN002` Meta `₹502` excl. RTO, `CHN003` Influencer `₹350`, `CHN004` WhatsApp/CRM `₹120`, `CHN005` Organic `₹85`, `Partially Verified` `SRC019`), and `Minimalist_Financials` (`FIN001` FY26 revenue `₹690.2 Cr`; `FIN002` ad spend `₹235.0 Cr`; **`FIN003` `34.0%` ad spend / revenue**; `FIN004` `5.8%` EBITDA margin, `Partially Verified`) reveal a stark structural constraint (visualized in [03_unit_economics_aov_vs_cac.png](file:///d:/p/GTM/Customer_Insights_Charts/03_unit_economics_aov_vs_cac.png)):

| Offer Scenario | Offer Type | Combined MRP (`₹`) | Effective AOV (`₹`) *(10% off or Bundle)* | Gap vs. `₹690` COD-Adj CAC (`₹`) | 1st-Order ROAS @ `₹690` CAC | 1st-Order ROAS @ `₹502` Meta Avg | 1st-Order ROAS @ `₹380` CPP Low | Orders Needed for `3.2×` Blended ROAS *(w/ `₹120` CRM)* |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Solo Cell A (`₹499` MRP)** | Solo 100 ml | `499` | `449` | **`-241`** | `0.65×` | `0.89×` | `1.18×` | **`29`** *(unrealistic)* |
| **Solo Cell B (`₹549` MRP)** | Solo 100 ml | `549` | `494` | **`-196`** | `0.72×` | `0.98×` | `1.30×` | **`17`** *(unrealistic)* |
| **Solo Cell C (`₹599` MRP)** | Solo 100 ml | `599` | `539` | **`-151`** | `0.78×` | `1.07×` | `1.42×` | **`12`** *(unrealistic)* |
| **Duo Test Bundle (`PRC003`)** | 2-SKU Bundle | `898` | **`749`** | **`+59`** | **`1.09×`** | **`1.49×`** | **`1.97×`** | **`5`** |
| **Separate Cart `ATC10` (`PRC002`)** | 2-SKU Bundle | `948` | **`853`** | **`+163`** | **`1.24×`** | **`1.70×`** | **`2.24×`** | **`4`** |

**Critical Pre-COGS Caveat:** All ROAS figures above compare **gross effective AOV (inclusive of tax assumption) against media CAC only**. Because product COGS, aerosol/360° actuator packaging BOM, `18%` GST, outbound/RTO shipping fees, and marketplace commissions are **not present in [Cleaned_GTM_Dataset.xlsx](file:///d:/p/GTM/Cleaned_GTM_Dataset.xlsx)**, true contribution-margin break-even **cannot be calculated** without Finance BOM inputs—meaning net unit profitability is stricter than the pre-COGS multiples shown above.

---

## 5. Conditional Pricing Recommendation & Execution Roadmap

### Primary Verdict: Do NOT Lock Final Launch MRP Before Primary Validation
Because `Survey_Raw` (`0 / 420`) and `Marketing_Test_Results` (`₹0` spend) contain zero empirical responses today, locking `₹499`, `₹549`, or `₹599` permanently would violate evidence-based pricing governance.

### Conditional Pre-Test Hypothesis: **`₹549` MRP (`Cell B`, `~₹494` @ `10%` Off) + `₹749` Wash-Spray Duo (`PRC003`)**
Based on validated competitor pricing (`Competitor_Raw`), portfolio fit (`COMP001`–`003`), and CAC/AOV unit economics (`BMK002`, `CHN001`–`004`), **`₹549` MRP** paired with regimen bundling is recommended as the **leading conditional base case**, pending empirical validation:

1. **Competitive Equilibrium:** `₹549` MRP sits at parity (`-₹1`) with category leader Fixderma (`₹550` MRP) and undercuts Fixderma's live `₹514` Nykaa price by **`3.9%`** when Minimalist runs its standard **`10%`** catalog discount (`₹494`), while maintaining `+₹50` more top-line cushion per bottle than `₹499` (`Cell A`).
2. **Solo Paid-Acquisition Guardrail:** Because all standalone `100 ml` AOVs (`₹449`–`₹539`) generate **`0.65×–0.78×`** first-order ROAS against `₹690` cold Bath & Body CAC (`BMK002`), paid Meta/Google cold acquisition **must lead with the `₹749` Duo (`PRC003`: `1.09×` pre-COGS ROAS)** or higher-AOV cart tiers (`ATC10` threshold), reserving standalone `100 ml` spray acquisition primarily for **owned/CRM cross-sell (`CHN004` `₹120` CAC)** to `COMP001` Body Wash (`3,363` reviews) and `COMP003` Body Lotion (`4,004` reviews) buyers, plus marketplaces/quick commerce.
3. **Resolving the `₹549` Smoke-Test Blind Spot:** Before spending the `₹20,000` paid media budget, consider either adding a balanced `Cell B (₹549)` arm (or testing `Cell A ₹499` vs. `Cell B ₹549` once `Survey_Raw` narrows the elastic band) so paid behavior directly validates the recommended midpoint rather than testing only the `₹499` and `₹599` extremes.

### Validation Gate Sequence Before Launch Sign-Off
1. **Field Monadic Survey (`n >= 495–525` gross -> `>= 385` net after attention checks):** Apply `Share_B >= 0.85 * Share_A` and `Share_C >= 0.85 * Share_A` rules with 95% Wilson CIs in [04_Customer_Survey_Analysis.ipynb](file:///d:/p/GTM/04_Customer_Survey_Analysis.ipynb).
2. **Collect Finance BOM & Unit Cost Schedule:** Obtain landed COGS (`2% SA` formula + `360°` actuator), GST (`18%`), pick-pack-ship, COD fee, and marketplace take-rate to convert pre-COGS ratios into exact contribution break-even.
3. **Run Behavioral Smoke Test (`Marketing_Test_Results`):** Use Search/Reels CTR (`GTE001`–`002`), PDP `Buy Now` intent (`GTE003`, `GTE005`), and directional `₹99` deposit conversion (`GTE004`) to bridge stated survey WTP to real checkout behavior—without over-interpreting `<10` deposits as statistically decisive.

---

## 6. Reference Visuals & Workbook Index

- **Charts Folder (`D:\p\GTM\Customer_Insights_Charts\`):**
  - [01_survey_readiness_and_power_analysis.png](file:///d:/p/GTM/Customer_Insights_Charts/01_survey_readiness_and_power_analysis.png) — Survey completeness (`0 / 420`) and MoE / MDE power curves across attrition levels.
  - [02_secondary_consumer_drivers_comparison.png](file:///d:/p/GTM/Customer_Insights_Charts/02_secondary_consumer_drivers_comparison.png) — Secondary Indian skincare purchase/discovery drivers (`BEN_S1`–`BEN_S6`).
  - [03_unit_economics_aov_vs_cac.png](file:///d:/p/GTM/Customer_Insights_Charts/03_unit_economics_aov_vs_cac.png) — Solo vs. Bundle AOVs vs. Paid CAC lines (`₹380`, `₹502`, `₹690`, `₹771`) & ROAS ratio matrix.
  - [04_segmentation_pipeline_and_missing_schema.png](file:///d:/p/GTM/Customer_Insights_Charts/04_segmentation_pipeline_and_missing_schema.png) — `K-Means` / `Chi-square` pipeline status & missing schema attributes.
- **Primary Analysis Deliverables:**
  - Executed Pipeline Notebook: [04_Customer_Survey_Analysis.ipynb](file:///d:/p/GTM/04_Customer_Survey_Analysis.ipynb)
  - Excel Output Workbook (`8` sheets): [Customer_Survey_Analysis.xlsx](file:///d:/p/GTM/Customer_Survey_Analysis.xlsx)
  - Segmentation Report: [Customer_Segmentation_Report.md](file:///d:/p/GTM/Customer_Segmentation_Report.md)
