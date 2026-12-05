# Minimalist Body Clarifying Spray (100 ml) — Unit Economics Report

**Project:** Minimalist D2C Go-to-Market (GTM) Analytics — Proposed 100 ml Body Clarifying Spray (India)  
**Source Workbook (Unmodified):** [Cleaned_GTM_Dataset.xlsx](file:///d:/p/GTM/Cleaned_GTM_Dataset.xlsx) (`SHA-256`: `49c869b10b011cbd20e931c0775caf139e0de975c0c901fadd729560d4a612d9`)  
**Financial Model Deliverables:** [05_Financial_Model.ipynb](file:///d:/p/GTM/05_Financial_Model.ipynb) | [Minimalist_GTM_Financial_Model.xlsx](file:///d:/p/GTM/Minimalist_GTM_Financial_Model.xlsx)  
**Status & Disclosure:** **ACTUAL VENDOR COGS & PRIMARY DEMAND ARE NOT IN THE SOURCE WORKBOOK** — Unverified manufacturing, packaging, shipping, gateway, and repeat-rate costs are modeled via explicitly labeled industry scenario proxies alongside verified workbook benchmarks.

---

## Executive Summary

1. **Tax-Separated Net Revenue (`18%` HSN 3304 GST Excluded):** Across Minimalist's observed `10.0%` catalog discount (`COMP001–003`, Base case), customer invoice prices are `₹449.10` (`₹499` MRP), `₹494.10` (`₹549` MRP), and `₹539.10` (`₹599` MRP). Separating `18%` statutory GST (`₹68.51`–`₹82.24` remitted) yields true **Net Ex-GST Revenue per Delivered Order** of **`₹380.59` (`₹499`)**, **`₹418.73` (`₹549`)**, and **`₹456.86` (`₹599`)** (or **`₹634.75`** for the **`PRC003 ₹749` Wash + Spray Duo**). Refundable `₹99` UPI escrow deposits (`ASM005`) are excluded from sales revenue.
2. **Contribution Margin (`CM1`) vs. Gross Margin:** Under Base landed COGS assumptions (`₹52` 2% SA liquid/fill + `₹38` bottle/360° actuator BOM = **`₹90/unit`**), standalone Gross Margin spans **`76.4%–80.3%`**, but after adjusting forward shipping (`₹71.67`), RTO/return reverse logistics & stock write-offs (`₹7.69`, incorporating `BMK002` `43%` COD × `17%` RTO + `2%` post-returns), and prepaid PG/COD fees (`₹13.72–₹14.75`), **Contribution Margin 1 (`CM1`, Pre-Marketing)** drops to **`₹197.51` (`51.9%` at `₹499`)**, **`₹235.13` (`56.2%` at `₹549`)**, and **`₹272.75` (`59.7%` at `₹599`)**. Bundling lifts Duo `PRC003` **`CM1` to `₹381.02` (`60.0%`)**.
3. **Cold Paid CAC vs. Maximum Affordable CAC:** Every standalone `100 ml` offer yields a **negative 1st-Order `CM2`** under `100%` cold paid Meta/Google acquisition (`BMK002` `₹640` pre-RTO CPP = **`₹705.70` Delivered CAC** after `90.69%` Base retention): **`-₹508.19` (`₹499`)**, **`-₹470.57` (`₹549`)**, and **`-₹432.95` (`₹599`)**. Even under Minimalist's balanced cross-sell blended launch CAC (**`₹261.27` Base Delivered CAC**), only **`₹599` solo (`+₹11.48`)** and **`PRC003 ₹749` Duo (`+₹119.75`)** break even on Order 1 (`₹549` solo has **`CM2 = -₹26.14`**; `₹499` solo has **`CM2 = -₹63.77`**).
4. **12-Month Cohort LTV & Healthy `3:1` CAC Ceiling:** Under Base repeat assumptions (`1.85` orders in 12 months with `₹95` `CHN004` CRM retention cost per repeat order), 12-Month Contribution Margin LTV reaches **`₹284.64` (`₹499`, `1.09×` LTV:CAC)**, **`₹354.24` (`₹549`, `1.36×` LTV:CAC)**, **`₹423.84` (`₹599`, `1.62×` LTV:CAC)**, and **`₹624.14` (`PRC003 ₹749` Duo, `2.39×` LTV:CAC)**. To maintain a healthy **`3.0×` D2C LTV:CAC**, Maximum Affordable Blended CAC is capped at **`₹94.88` (`₹499`)**, **`₹118.08` (`₹549`)**, **`₹141.28` (`₹599`)**, and **`₹208.05` (`PRC003 ₹749` Duo)** in Base conditions.

---

## 1. Accounting Architecture & Cost Structure (`Assumptions_&_Inputs`)

Every unit-economic input is classified explicitly in `Assumptions_&_Inputs` of [Minimalist_GTM_Financial_Model.xlsx](file:///d:/p/GTM/Minimalist_GTM_Financial_Model.xlsx):

| Cost / Revenue Component | `Conservative` | `Base` | `Optimistic` | Epistemic Status & Workbook Basis |
| :--- | :---: | :---: | :---: | :--- |
| **Promotional Discount (`%` off MRP)** | `15.0%` | **`10.0%`** | `5.0%` | **Base `10.0%` Observed** (`COMP001–003`); Cons/Opt unverified promo bands |
| **Applicable Tax (`GST` Rate)** | `18.0%` | `18.0%` | `18.0%` | **Statutory Indian HSN 3304 Assumption** (`Net Rev = Invoice / 1.18`); B2B costs Ex-GST/ITC |
| **Manufacturing Cost (2% SA Liquid + Fill)** | `₹65.00` | `₹52.00` | `₹42.00` | **Unverified Model Assumption** (No CMO quote in workbook) |
| **Packaging BOM (Bottle + `360°` Actuator + Carton)** | `₹48.00` | `₹38.00` | `₹30.00` | **Unverified Model Assumption** (Models valve premium; no vendor quote) |
| **Total Landed COGS (Solo `100 ml`)** | `₹113.00` | **`₹90.00`** | `₹72.00` | Calculated (`Mfg + Pkg`); `PRC003` Duo adds `₹75 / ₹65 / ₹55` Wash COGS |
| **Forward Shipping & Pick-Pack (`per shipped`)** | `₹75.00` | `₹65.00` | `₹55.00` | **Unverified Model Assumption** (Scaled upward by `1 / Delivery_Rate`) |
| **Reverse Pickup Fee (`per RTO / return`)** | `₹55.00` | `₹45.00` | `₹40.00` | **Unverified Model Assumption** |
| **COD Share × COD RTO Failure Rate** | `50% × 22%` (`11.0%`) | **`43% × 17%` (`7.31%`)** | `35% × 12%` (`4.20%`) | **Base Observed `BMK002`** (`SRC018`, `Partially Verified`); Cons/Opt stress bands |
| **Post-Delivery Customer Returns (`100%` write-off)** | `3.0%` | `2.0%` | `1.0%` | **Unverified Model Assumption** (Opened topical sprays unsaleable) |
| **Net Delivered & Retained Order Rate** | `86.00%` | **`90.69%`** | `94.80%` | Calculated (`1 - RTO_Share - Post_Return_Rate`); RTO transit damage `20% / 15% / 10%` |
| **PG Fee (`%` Prepaid) & Courier COD Fee** | `2.2%` + `₹25` | `2.0%` + `₹20` | `2.0%` + `₹15` | **Unverified Model Assumption** (`(1 - COD%) × Invoice × PG% + COD% × Fee`) |

---

## 2. Per-Delivered-Order Waterfall Across `₹499`, `₹549`, `₹599` & `PRC003 ₹749` Duo

Visualized in [01_unit_economics_waterfall_and_prices.png](file:///d:/p/GTM/Financial_Charts/01_unit_economics_waterfall_and_prices.png) (and computed via live formulas in `Unit_Economics_Waterfall` of [Minimalist_GTM_Financial_Model.xlsx](file:///d:/p/GTM/Minimalist_GTM_Financial_Model.xlsx)):

| Metric (per Net Delivered Order, `₹`) | Cons. `₹499` | Cons. `₹549` | Cons. `₹599` | **Base `₹499`** | **Base `₹549`** | **Base `₹599`** | Opt. `₹499` | Opt. `₹549` | Opt. `₹599` | **Base Duo `PRC003` (`₹749`)** |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Selling MRP (Incl. GST)** | `499.00` | `549.00` | `599.00` | `499.00` | `549.00` | `599.00` | `499.00` | `549.00` | `599.00` | `898.00` |
| `(-)` Promotional Discount | `74.85` | `82.35` | `89.85` | `49.90` | `54.90` | `59.90` | `24.95` | `27.45` | `29.95` | `149.00` |
| **Customer Invoice (Incl. GST)** | `424.15` | `466.65` | `509.15` | `449.10` | `494.10` | `539.10` | `474.05` | `521.55` | `569.05` | `749.00` |
| `(-)` **GST Remitted (`18%`, Not Rev.)** | `64.70` | `71.18` | `77.67` | `68.51` | **`75.37`** | `82.24` | `72.31` | `79.56` | `86.80` | `114.25` |
| **Net Revenue per Delivered Order (Ex-GST)** | **`359.45`** | **`395.47`** | **`431.48`** | **`380.59`** | **`418.73`** | **`456.86`** | **`401.74`** | **`441.99`** | **`482.25`** | **`634.75`** |
| `(-)` Landed Product COGS (`Mfg + Pkg`) | `113.00` | `113.00` | `113.00` | `90.00` | **`90.00`** | `90.00` | `72.00` | `72.00` | `72.00` | `155.00` |
| **Gross Profit (`Gross Margin %`)** | `246.45` (`68.6%`) | `282.47` (`71.4%`) | `318.48` (`73.8%`) | `290.59` (`76.4%`) | **`328.73` (`78.5%`)** | `366.86` (`80.3%`) | `329.74` (`82.1%`) | `369.99` (`83.7%`) | `410.25` (`85.1%`) | **`479.75` (`75.6%`)** |
| `(-)` Forward Fulfilment (RTO-Adj.) | `87.21` | `87.21` | `87.21` | `71.67` | `71.67` | `71.67` | `58.02` | `58.02` | `58.02` | `71.67` |
| `(-)` RTO & Returns Loss (Rev. + Stock) | `15.79` | `15.79` | `15.79` | `7.69` | `7.69` | `7.69` | `3.27` | `3.27` | `3.27` | `9.91` |
| `(-)` Payment Gateway & COD Fees | `17.17` | `17.63` | `18.10` | `13.72` | `14.23` | `14.75` | `11.41` | `12.03` | `12.65` | `17.14` |
| **Contribution Margin 1 (`CM1`, Pre-CAC)** | **`126.29`** | **`161.84`** | **`197.39`** | **`197.51`** | **`235.13`** | **`272.75`** | **`257.04`** | **`296.67`** | **`336.31`** | **`381.02`** |
| **`CM1 %` of Net Ex-GST Revenue** | `35.1%` | `40.9%` | `45.7%` | `51.9%` | **`56.2%`** | **`59.7%`** | `64.0%` | `67.1%` | `69.7%` | **`60.0%`** |

**Margin Separation Clarity:** Gross Margin measures manufacturing + packaging efficiency (`78.5%` Base at `₹549`), whereas **Contribution Margin 1 (`CM1 = 56.2%`)** deducts all variable parcel fulfilment, RTO/return losses, and gateway/COD fees (`₹93.60/order` in Base `₹549`). Only `CM1` (`₹235.13`) is available to fund **CAC (`CM2 = CM1 - CAC`)** and **fixed brand overheads (`Operating Profit / EBITDA`)**.

---

## 3. CAC Benchmarks, Repeat LTV & Maximum Affordable CAC

### 3.1 Blended Launch CAC vs. Pure Cold Paid Reference (`BMK002` & `CHN001–005`)

- **Scenario Blended New-Customer CAC (Pre-RTO / Effective Delivered):**
  - **Conservative (`₹367.70` pre-RTO -> `₹427.56` Delivered):** `45%` Cold Paid (`₹576`, avg `CHN001` `₹650` & `CHN002` `₹502`) + `20%` Creator (`₹350`, `CHN003`) + `25%` CRM (`₹120`, `CHN004`) + `10%` Organic (`₹85`, `CHN005`), divided by `86.00%` delivery rate.
  - **Base (`₹236.95` pre-RTO -> `₹261.27` Delivered):** `20%` Cold Paid (`₹576`) + `15%` Creator (`₹350`) + `40%` Existing Minimalist Wash/Lotion CRM Cross-Sell (`₹120`) + `25%` Organic (`₹85`), divided by `90.69%` delivery rate.
  - **Optimistic (`₹180.45` pre-RTO -> `₹190.35` Delivered):** `10%` Meta Cold (`₹502`) + `15%` Creator (`₹350`) + `40%` Existing-Base CRM (`₹120`) + `35%` Organic (`₹85`), divided by `94.80%` delivery rate.
- **Pure Cold Paid Stress Benchmark (`BMK002` `₹640` CPP):** Equals **`₹744.19` (Cons.)**, **`₹705.70` (Base `÷ 90.69%`; `₹690` RTO-only in `BMK002`)**, and **`₹675.11` (Opt.)**.

### 3.2 First-Order `CM2`, 12-Month Cohort LTV & Maximum Affordable CAC

| Metric | Cons. `₹549` | **Base `₹499`** | **Base `₹549`** | **Base `₹599`** | Opt. `₹549` | **Base Duo `PRC003` (`₹749`)** |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **1st-Order `CM2` (Post-Blended CAC)** | `-₹265.72` | **`-₹63.77`** | **`-₹26.14`** | **`+₹11.48`** | `+₹106.32` | **`+₹119.75`** |
| **1st-Order `CM2` (at `100%` `BMK002` Cold CAC)** | `-₹582.35` | `-₹508.19` | `-₹470.57` | `-₹432.95` | `-₹378.43` | `-₹324.68` |
| **12M Total Orders Assumption (`HYP004` ceiling note)** | `1.35×` | `1.85×` | `1.85×` | `1.85×` | `2.50×` | `1.85×` |
| **CRM Cost per Repeat Order (`CHN004`)** | `₹120.00` | `₹95.00` | `₹95.00` | `₹95.00` | `₹55.00` | `₹95.00` |
| **12M Net Revenue LTV (Ex-GST)** | `₹533.88` | `₹704.10` | `₹774.65` | `₹845.20` | `₹1,104.98` | `₹1,174.28` |
| **12M Contribution Margin LTV (After Repeat CRM)** | **`₹176.48`** | **`₹284.64`** | **`₹354.24`** | **`₹423.84`** | **`₹659.18`** | **`₹624.14`** |
| **12M Net Cohort Profit After Blended CAC** | `-₹251.08` | `+₹23.37` | **`+₹92.97`** | **`+₹162.57`** | `+₹468.83` | **`+₹362.87`** |
| **12M Cohort `LTV : Blended CAC` Ratio** | `0.41×` | **`1.09×`** | **`1.36×`** | **`1.62×`** | `3.46×` | **`2.39×`** |
| **Max Affordable CAC — 1st-Order 1:1 (`CM1`)** | `₹161.84` | `₹197.51` | **`₹235.13`** | **`₹272.75`** | `₹296.67` | **`₹381.02`** |
| **Max Affordable CAC — 12M LTV 1:1 Payback** | `₹176.48` | `₹284.64` | **`₹354.24`** | **`₹423.84`** | `₹659.18` | **`₹624.14`** |
| **Max Affordable CAC — Healthy `3:1` D2C (`LTV/3`)** | `₹58.83` | `₹94.88` | **`₹118.08`** | **`₹141.28`** | `₹219.73` | **`₹208.05`** |

**Critical Commercial Finding (Chart [04_ltv_cac_breakeven_and_bundle_bridge.png](file:///d:/p/GTM/Financial_Charts/04_ltv_cac_breakeven_and_bundle_bridge.png)):** Paying `₹690–₹706` cold Meta/Google CAC (`BMK002`) requires **`5.96` orders (`₹499`)**, **`4.36` orders (`₹549`)**, or **`3.44` orders (`₹599`)** per customer in Base conditions just to recover acquisition cost—making standalone paid customer acquisition unviable, whereas the **`PRC003 ₹749` Duo** achieves **`2.39×` Blended LTV:CAC** and nears cold CAC payback at **`2.14` orders**.

---

## 4. Unit Economics Limitations & Pre-Launch Requirements

1. **Zero Primary Vendor Quotes:** Manufacturing (`₹42–₹65`) and 360° actuator packaging (`₹30–₹48`) are scenario proxies (`Assumptions_&_Inputs`). Actuator tooling/MOQ or bag-on-valve premiums could shift COGS sharply.
2. **Unvalidated Repeat Cadence (`1.35×–2.50×`):** `HYP004` (`20–25 days/100 ml` continuous torso burn rate) reflects full daily adherence; realistic D2C churn heavily compresses actual 12M LTV.
3. **Excluded Costs Until Finance Sign-Off:** Marketplace commissions (Nykaa/Amazon/Blinkit typically take higher take-rates than D2C gateway fees), GST ITC timing lag, primary formulation stability R&D, and return refurbishment labor are outside variable per-order COGS.

All formulas and dynamic scenarios can be stress-tested directly via [Minimalist_GTM_Financial_Model.xlsx](file:///d:/p/GTM/Minimalist_GTM_Financial_Model.xlsx) (`Assumptions_&_Inputs` & `Unit_Economics_Waterfall`), paired with the multi-year/monthly financial outcomes in [Financial_Scenario_Analysis.md](file:///d:/p/GTM/Financial_Scenario_Analysis.md).
