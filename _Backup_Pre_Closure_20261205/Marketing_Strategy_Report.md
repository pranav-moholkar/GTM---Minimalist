# Minimalist Body Clarifying Spray (100 ml) — Marketing Channel & Campaign Strategy Report

**Project:** Minimalist D2C Go-to-Market (GTM) Analytics — Proposed 100 ml Body Clarifying Spray (India)  
**Source Workbook (Unmodified):** [Cleaned_GTM_Dataset.xlsx](file:///d:/p/GTM/Cleaned_GTM_Dataset.xlsx) (`SHA-256`: `49c869b10b011cbd20e931c0775caf139e0de975c0c901fadd729560d4a612d9`)  
**Financial Benchmark Model:** [Minimalist_GTM_Financial_Model.xlsx](file:///d:/p/GTM/Minimalist_GTM_Financial_Model.xlsx) ([Unit_Economics_Report.md](file:///d:/p/GTM/Unit_Economics_Report.md))  
**Marketing Analysis Deliverables:** [06_Marketing_Analysis.ipynb](file:///d:/p/GTM/06_Marketing_Analysis.ipynb) | [Marketing_Performance_Analysis.xlsx](file:///d:/p/GTM/Marketing_Performance_Analysis.xlsx) | [90_Day_Marketing_Roadmap.md](file:///d:/p/GTM/90_Day_Marketing_Roadmap.md)  
**Telemetry Status:** **PRIMARY CAMPAIGN DATA PENDING (`₹0 / ₹20,000` PAID MEDIA SPENT; `0` IMPRESSIONS / CLICKS / ORDERS)** — Zero campaign metrics have been fabricated; all channel comparisons use benchmark ranges (`SRC018`, `SRC019`, `SRC022`, `SRC023`) and guarded tracking templates.

---

## Executive Summary

1. **Zero Observed Campaign Actuals & Critical `₹549` Blind Spot:** In [Cleaned_GTM_Dataset.xlsx](file:///d:/p/GTM/Cleaned_GTM_Dataset.xlsx) (`Marketing_Test_Results`), all four smoke-test rows (`TST001–004`, `₹20,000` planned paid media + `₹5,000` setup in `Smoke_Test_Setup_Costs` = `₹25,000`) record **`₹0` spent, `0` impressions, `0` clicks, `0` PDP visitors, and `0` orders (`Pending Primary Data`)**. Crucially, **`Cell B (₹549)`** — our recommended Base competitor anchor — is **excluded from the `₹20,000` paid media split** (which tests only `₹499` vs. `₹599`), while `Influencer Marketing`, `Organic SEO`, and `Email & CRM` have zero test rows.
2. **Refundable `₹99` Escrow Exclusion Mandate:** `Paid_Deposits_99` (`ASM005`) is a refundable UPI validation liability, **not** product sales revenue; actual campaign ROAS (`0.00×` today) must strictly divide `Attributed_Sales_Revenue_INR` (shipped/delivered net revenue) by spend.
3. **Most Efficient Channels (Cold vs. Owned Split Must Be Enforced):**
   - **Overall Cost Efficiency (Owned / Retention Base):** **Organic SEO (`CHN005`: `₹93.73` Avg Delivered / `₹33.08` Top-Q)** and **WhatsApp / Email CRM (`CHN004`: `₹132.32` Avg Delivered / `₹60.65` Top-Q)** are the **only** channels fitting Minimalist's healthy `3:1 LTV:CAC` ceiling (`<= ₹118.08` at Solo `₹549`). However, these capture returning buyers or cross-sell existing customers (`9,843` reviews across `COMP001–003`) rather than creating cold top-of-funnel reach.
   - **Among Cold Acquisition Channels:** **Creator/UGC-led acquisition (`CHN003`: `₹385.93` Avg / `₹330.80` Med Delivered)** and **Top-Quartile Meta Reels (`CHN002`: `₹308.74` Delivered)** outperform broad Google Search (`CHN001`: `₹716.73` Avg / `₹419.01` Top-Q) and `BMK002` Bath & Body Meta (`₹690` COD-Adjusted). Yet because `40%–54%` of consumers discover brands via creators (`BEN_S4`) while only **`2%–8%` buy because of an influencer (`BEN_S6`)** vs. **`36%–56%` Dermatologist Advice (`BEN_S2`)** and **`100%` qualitative Review checks (`BEN_S1`)**, creators must fuel **derm-backed paid creatives**, not be treated as standalone direct-response conversion.
4. **Budget Allocation Shift (`₹10.0 Lakh` 90-Day Scenario Model):** Shifting from a Cold-Heavy solo `₹549` mix (**Plan A**: `₹365.46` Blended CAC, `2,736` orders, **`-₹3.57L` post-spend CM2**, `1.15×` ROAS) to a **`PRC003 ₹749` Duo Hero Cold + Owned CRM/SEO mix (Plan C)** slashes Blended Delivered CAC by **`56.8%` to `₹157.97`**, lifts 90-day volume to **`6,330` orders**, generates **`₹33.65L` Net Ex-GST Revenue (`3.37×` Blended Marketing ROAS)**, and delivers **`+₹9.71L` post-marketing contribution (`CM2`)**.

---

## 1. Complete 5-Channel Telemetry Readiness & Benchmark Comparison

### 1.1 Telemetry Status Across All 12 Prompt Metrics (`Actual_Campaign_Tracker`)

Review of `Marketing_Test_Results` against the 12 required performance metrics shows both **zero primary execution (`₹0` spend)** and specific **schema gaps** now bridged in `Actual_Campaign_Tracker` of [Marketing_Performance_Analysis.xlsx](file:///d:/p/GTM/Marketing_Performance_Analysis.xlsx):

| Channel | Planned Smoke-Test Budget (`₹`) | Actual Spend / Imp / Clicks / Orders / Rev | Schema Gaps Identified & Fixed in Template |
| :--- | :---: | :---: | :--- |
| **Instagram / Meta Ads** (`TST003`, `TST004`) | `₹8,000` (`₹4k @ ₹499`, `₹4k @ ₹599`) | `₹0 / Pending` | Added `Reach` (`NOT IN SCHEMA`), `CPC`, `Actual_Orders`, `Order_CVR`, & missing **`Cell B ₹549`** row. |
| **Google Search Ads** (`TST001`, `TST002`) | `₹12,000` (`₹6k @ ₹499`, `₹6k @ ₹599`) | `₹0 / Pending` | Added `CPC`, `Actual_Orders`, `Order_CVR`, Brand vs. Non-Brand split, & missing **`Cell B ₹549`** row. |
| **Influencer Marketing** | `₹0` *(Not in smoke test)* | `₹0 / Pending` | No test tracking row existed in `Marketing_Test_Results`; added `INF_01` + studio/seeding cost tracking. |
| **Organic SEO & Content** | `₹0` *(Not in smoke test)* | `₹0 / Pending` | `Google_Trends_Raw` (`0/4` series `Pending`); added `SEO_01` landing-page conversion tracker. |
| **Email & CRM (WhatsApp+Email)** | `₹0` *(Not in smoke test)* | `₹0 / Pending` | `CHN004` benchmarks WhatsApp/CRM only; Email ESP metrics (`Open%`, `CTR`) missing; added `CRM_01`. |

### 1.2 Benchmark CAC Comparison & Maximum Affordable CAC Compliance (`Channel_Benchmarks_&_Eff_CAC`)

Applying Minimalist's Base **Net Delivered & Retained Rate (`90.69%` = `1 - (43% COD × 17% RTO + 2% Returns)`)** converts pre-RTO agency CAC (`CHN001–005`, `SRC019`) into comparable **Effective Delivered CAC**, evaluated directly against Phase-5 Maximum Affordable CAC thresholds (visualized in [01_channel_cac_vs_max_affordable_cac.png](file:///d:/p/GTM/Marketing_Charts/01_channel_cac_vs_max_affordable_cac.png)):

| Channel (`Source_ID`) | Cold New Acq? | Top-Q Delivered CAC (`₹`) | Median Delivered CAC (`₹`) | Avg / `BMK002` Delivered CAC (`₹`) | Fits Solo `₹549` 1st-Order (`₹235.13`)? | Fits Solo `₹549` 12M `1:1` (`₹354.24`)? | Fits Duo `₹749` 12M `1:1` (`₹624.14`)? | Fits Solo `₹549` `3:1` Cap (`₹118.08`)? |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Instagram / Meta Ads** (`CHN002` / `BMK002`) | `Yes` | `₹308.74` | `₹463.12` | **`₹690.00`** *(BMK002)* | `FAIL` | `FAIL` | `FAIL` *(Med PASS)* | `FAIL` |
| **Google Search Ads** (`CHN001`) | `Yes (Mixed)` | `₹419.01` | `₹606.46` | **`₹716.73`** | `FAIL` | `FAIL` | `FAIL` *(Med/TQ PASS)* | `FAIL` |
| **Influencer Marketing** (`CHN003`) | `Yes (Assist)` | `₹198.48` | `₹330.80` | **`₹385.93`** *(Excl. COGS)* | `FAIL` *(TQ PASS)* | `FAIL` *(Med PASS)* | **`PASS`** | `FAIL` |
| **WhatsApp / Email & CRM** (`CHN004`) | `No (Owned)` | `₹60.65` | `₹104.75` | **`₹132.32`** | **`PASS`** | **`PASS`** | **`PASS`** | `FAIL` *(Med/TQ PASS)* |
| **Organic SEO & Content** (`CHN005`) | `No (Owned)` | `₹33.08` | `₹66.16` | **`₹93.73`** *(Excl. Sal.)* | **`PASS`** | **`PASS`** | **`PASS`** | **`PASS`** |

**Conclusion on Channel Efficiency:**
- **No Cold Paid Channel Survives Standalone `₹499–₹599` Ads at Average CAC:** At `₹690–₹717` Average Delivered CAC, Meta and Google Search lose `₹336–₹482/order` even against `₹549` 12-month LTV (`₹354.24`). Only shifting cold ad landing pages to **`PRC003 ₹749 Duo` (`₹624.14` 12M 1:1 cap)** brings Median Meta (`₹463.12`) and Median Google (`₹606.46`) inside LTV payback!
- **Most Efficient Channel Ranking:** For **low-cost capture & payback (`3:1` LTV:CAC)**, **`Organic SEO` (`₹93.73`)** and **`WhatsApp / Email CRM` (`₹132.32`, Median `₹104.75`)** lead decisively by monetizing existing Minimalist buyers (`9,843` observed reviews on `COMP001–003`). For **incremental cold scale**, **`Creator-Led UGC Reels` + `Top-Q/Med Meta` + `Exact-Match High-Intent Search` landing on `PRC003 ₹749 Duo`** is the only financially viable acquisition structure.

---

## 2. Acquisition Funnel, Decision Gates & Break-Even CPC Requirements

Look at [02_funnel_gates_and_smoke_test_gaps.png](file:///d:/p/GTM/Marketing_Charts/02_funnel_gates_and_smoke_test_gaps.png) and `Funnel_&_Gate_Diagnostics`:

1. **Provisional Funnel Gates (`GTE001–GTE005`, All Pending `0%` Logged):**
   - `GTE001` (`Google Search CTR`): Kill `<3.0%`, Go `>=6.0%` *(Hold until `>=300 clicks`)*.
   - `GTE002` (`Instagram Reels CTR`): Kill `<0.8%`, Go `>=1.5%`.
   - `GTE003 / GTE005` (`PDP Buy-Now Intent Rate` `@ ₹499` & `@ ₹599`): Kill `<4.0%`, Go `>=8.0%` *(Underpowered if `PDP_Visitors < 250/cell`)*.
   - `GTE004` (`₹99 Escrow Deposit CVR`): Kill `<0.8%`, Go `>=2.0%` *(Explicitly warns `<10 deposits` expected at `₹20k` spend — **directional only**; never count as sales revenue)*.
2. **Allowable Paid CPC Ceiling (`Max_PreRTO_CAC × Order_CVR`):** At a realistic **`2.0%` landing-page order conversion rate**:
   - **Solo `₹499`:** Max CPC = **`₹3.58` (1st-Order)** / **`₹5.16` (12M 1:1 LTV)**.
   - **Solo `₹549`:** Max CPC = **`₹4.26` (1st-Order)** / **`₹6.43` (12M 1:1 LTV)**.
   - **Solo `₹599`:** Max CPC = **`₹4.95` (1st-Order)** / **`₹7.69` (12M 1:1 LTV)**.
   - **`PRC003 ₹749` Duo:** Max CPC = **`₹6.91` (1st-Order)** / **`₹11.32` (12M 1:1 LTV)** (`₹16.98` at `3.0%` CVR!).

---

## 3. Price-Cell Campaign Comparison (`₹499` vs. `₹549` vs. `₹599`)

| Comparison Dimension | `Cell A (₹499)` | `Cell B (₹549)` | `Cell C (₹599)` |
| :--- | :---: | :---: | :---: |
| **Actual Campaign Spend / Impressions / Orders** | `₹0 / 0 / 0` *(Pending)* | **`₹0 / 0 / 0` (NOT IN SMOKE TEST)** | `₹0 / 0 / 0` *(Pending)* |
| **Planned Smoke-Test Paid Budget** | `₹10,000` (`₹6k` Google + `₹4k` IG) | **`₹0` — CRITICAL BLIND SPOT** | `₹10,000` (`₹6k` Google + `₹4k` IG) |
| **Base Financial Model `1st-Order CM1` / `12M LTV`** | `₹197.51` / `₹284.64` | **`₹235.13` / `₹354.24`** | **`₹272.75` / `₹423.84`** |
| **Orders Needed for `BMK002 ₹706` Cold Payback** | `5.96` orders | `4.36` orders | `3.44` orders |
| **Paid Test Readiness Verdict** | Ready (`TST001, TST003`), poor margin | **Must be added before full launch** | Ready (`TST002, TST004`), strongest solo margin |

---

## 4. 90-Day Budget Allocation Scenarios (`₹10.0 Lakh` Launch Benchmark)

Modelled cleanly in `Budget_Allocation_Models` and [03_budget_allocation_scenarios.png](file:///d:/p/GTM/Marketing_Charts/03_budget_allocation_scenarios.png) (`Scenario benchmark projections — NOT observed campaign results`):

| Channel | Plan A: Cold-Heavy (`Solo ₹549`) | Plan B: Balanced (`70/30 Hybrid`) | **Plan C: Duo Hero + CRM (Recommended)** |
| :--- | :---: | :---: | :---: |
| **Instagram / Meta Ads** | `40%` (`₹4.0L @ ₹690`) | `25%` (`₹2.5L @ ₹554`) | **`20%` (`₹2.0L @ ₹554`, `PRC003 Duo` Only)** |
| **Google Search Ads** | `25%` (`₹2.5L @ ₹717`) | `15%` (`₹1.5L @ ₹607`) | **`10%` (`₹1.0L @ ₹607`, Exact-Match Duo)`** |
| **Influencer / Derm Creators** | `20%` (`₹2.0L @ ₹386`) | `20%` (`₹2.0L @ ₹386`) | **`20%` (`₹2.0L @ ₹331`, Seeding + Paid Hooks)`** |
| **WhatsApp & Email CRM** | `10%` (`₹1.0L @ ₹132`) | `25%` (`₹2.5L @ ₹132`) | **`30%` (`₹3.0L @ ₹115`, `COMP001–003` + Repeat)`** |
| **Organic SEO & PDP CRO** | `5%` (`₹0.5L @ ₹94`) | `15%` (`₹1.5L @ ₹94`) | **`20%` (`₹2.0L @ ₹77`, Concern Hubs + Compare)`** |
| **Projected 90D Delivered Orders** | `2,736` | `4,708` | **`6,330`** |
| **Blended Delivered CAC (`₹`)** | `₹365.46` | `₹212.42` | **`₹157.97`** |
| **Projected 90D Net Ex-GST Revenue** | `₹11.46L` (`1.15×` ROAS) | `₹22.76L` (`2.28×` ROAS) | **`₹33.65L` (`3.37×` ROAS)** |
| **Projected 90D Post-Spend `CM2`** | **`-₹3.57L`** *(Cash Burn)* | `+₹3.13L` | **`+₹9.71L`** |

---

## 5. Customer Retention, Cross-Sell & Repeat Strategy

Because first-order solo paid acquisition is structurally loss-making, **retention & cross-sell drive virtually all net profit**:

1. **Activate Minimalist's Existing `9,843`-Review Body-Care Asset (`COMP001–003`):**
   - **`COMP001` (`SA + LHA 2% Body Wash`, `3,363` reviews):** Primary cross-sell audience via WhatsApp/Email (`CHN004 ₹120`) positioned as **Step 1 Cleanse + Step 2 Leave-On Mist** (`HYP003` thesis once backed by derm content).
   - **`COMP003` (`5% Niacinamide Body Lotion`, `4,004` reviews):** Barrier complement (evening SA exfoliating spray + morning barrier lotion).
   - **`COMP002` (`HOCl Skin Relief Spray`, `2,476` reviews):** Already proven spray buyers — copy must clearly differentiate **`150 ppm HOCl soothing relief` (`₹1.80/ml`)** from **`2% SA keratosis/bacne leave-on mist` (`₹4.94–₹5.49/ml`)** to prevent internal price-anchor backlash.
2. **Lifecycle Replenishment Cadence & CRM LTV Sensitivity (`Retention_&_CRM_LTV_Engine`):**
   - Moving 12-month orders/buyer at `Solo ₹549` (`Base ₹95 CRM cost`) from `1.0×` (`-₹26.14` cohort profit, `0.90×` LTV:CAC) -> **`1.35×` (`+₹22.91`, `1.09×`)** -> **`1.85×` (`+₹92.97`, `1.36×`)** -> **`2.50×` (`+₹184.06`, `1.70×`)** -> **`3.00×` (`+₹254.12`, `1.97×`)** turns acquisition profitable cleanly.
   - **CRM Automations:** `Day 7` usage/360° back-spray guide (`HYP002` onboarding) -> `Day 21` tolerability/review prompt (`BEN_S1 = 100%`) -> `Day 30–35` 1-click WhatsApp refill (`HYP004` burn window) -> `Day 50` wash-bundle subscription/winback.

---

## 6. Attribution Rules, Biases & Research Limitations

1. **Zero Live Campaign Data (`0%`):** No empirical clicks, CVR, CPC, or ROAS exist yet.
2. **Attribution Window Inflation & New-vs-Returning Confounding:** Meta's `7d-click / 1d-view` double-counts buyers who also click CRM (`1–3d` last click) or branded Google Search (`30d` last-non-direct click). Enforce `is_new_customer` checkout tags, UTMs, and `10%` CRM holdout tests from Day 1.
3. **Missing Benchmarks & Market Data:** Dedicated Email ESP performance (`CHN004` aggregates WhatsApp/CRM), `Cell B ₹549` paid smoke test, `Google_Trends_Raw` (`0/4` pending CSV), `Customer_Reviews_Raw` (`0/100` scraped), and `Survey_Raw` (`0/420`) must be populated before scaling spend beyond the validation test.

Refer to [90_Day_Marketing_Roadmap.md](file:///d:/p/GTM/90_Day_Marketing_Roadmap.md) for week-by-week operational execution and [Marketing_Charts/](file:///d:/p/GTM/Marketing_Charts/04_social_discovery_vs_buy_and_retention_ltv.png) for full visual diagnostics.
