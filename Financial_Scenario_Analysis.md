# Minimalist Body Clarifying Spray (100 ml) — Financial Scenario, Break-Even & Sensitivity Analysis

**Project:** Minimalist D2C Go-to-Market (GTM) Analytics — Proposed 100 ml Body Clarifying Spray (India)  
**Source Workbook (Unmodified):** [Cleaned_GTM_Dataset.xlsx](file:///d:/p/GTM/Cleaned_GTM_Dataset.xlsx) (`SHA-256`: `49c869b10b011cbd20e931c0775caf139e0de975c0c901fadd729560d4a612d9`)  
**Financial Model Deliverables:** [05_Financial_Model.ipynb](file:///d:/p/GTM/05_Financial_Model.ipynb) | [Minimalist_GTM_Financial_Model.xlsx](file:///d:/p/GTM/Minimalist_GTM_Financial_Model.xlsx) | [Unit_Economics_Report.md](file:///d:/p/GTM/Unit_Economics_Report.md)  
**PRO-FORMA NOTICE:** **ALL 12-MONTH REVENUE, VOLUME, AND EBITDA PROJECTIONS ARE HYPOTHETICAL SCENARIO MODELS** (`0 / 420` survey & `₹0 / ₹25,000` smoke test pending) — **never** treat pro-forma projections as actual Minimalist operating results.

---

## Executive Summary

1. **Three-Tier Break-Even Clarity (`Monthly Fixed Opex`: `₹85k` Cons / `₹1.00L` Base / `₹1.20L` Opt):**
   - On a **Pre-Marketing (`CM1`)** basis, Base breaks even at **`507` units (`₹499`)**, **`426` units (`₹549`)**, **`367` units (`₹599`)**, and **`263` units (`PRC003 ₹749 Duo`)** per month.
   - On a **1st-Order Post-Blended-CAC (`CM2`)** basis, standalone `₹499` and `₹549` are **`Unachievable (CM2 <= ₹0)`** in Conservative & Base; only **`₹599` solo (`8,712` units/mo)**, **`PRC003 Duo` (`836` units/mo)**, and **Optimistic cases (`823–1,800` units/mo)** cover fixed overhead on Order 1 alone.
   - On a **12-Month Cohort Steady-State** basis (including lag-adjusted repeat purchases), Base breaks even at **`1,076` monthly buyers (`₹8.34L/mo` Net Rev)** at `₹549`, **`616` buyers (`₹5.21L/mo`)** at `₹599`, and **`276` buyers (`₹3.24L/mo`)** via `PRC003 ₹749 Duo`.
2. **12-Month Cohort P&L Trajectories (`M1–M12`, Visualized in [02_scenario_and_12m_projection.png](file:///d:/p/GTM/Financial_Charts/02_scenario_and_12m_projection.png)):**
   - **Conservative Solo `₹549`** (`11,401` Y1 orders): `₹45.09L` Net Ex-GST Revenue, **`-₹36.00L` (`-79.8%`) Y1 EBITDA** (`Marketing = 95.5%` of Net Rev — structurally non-viable).
   - **Base Solo `₹549`** (`27,407` Y1 orders): **`₹114.76L` (`₹1.15 Cr`) Net Ex-GST Revenue**, **`₹64.44L` `CM1` (`56.2%`)**, turns **monthly EBITDA positive in Month 10 (`+₹8,813`)**, with cumulative Year-1 EBITDA **`-₹6.65L` (`-5.8%`)** after absorbing `₹1.50L` M1 setup & growth-lagged repeats (`₹499` loses `-₹16.96L`, while **`₹599` finishes Y1 positive at `+₹3.66L` / `+2.9%` EBITDA**, `CumBE = M10`).
   - **Base Hybrid Launch (`70%` Solo `₹549` + `30%` `PRC003 ₹749 Duo`):** Lifts Year-1 Net Ex-GST Revenue to **`₹132.52L` (`₹1.33 Cr`)**, flips Marketing/Revenue down to `43.5%`, and generates **`+₹5.35L` (`+4.0%`) cumulative Year-1 EBITDA** (`CumBE = Month 9`).
   - **Optimistic Solo `₹549`** (`56,257` Y1 orders): `₹248.65L` Net Ex-GST Revenue, **`+₹76.34L` (`+30.7%`) Y1 EBITDA** (`CumBE = M3`).
3. **Top Sensitivity Drivers (Tornado `±20%` Swing at Base `₹549`):** **Selling MRP (`₹305.69` total profit/customer swing)** outweighs **Blended CAC (`₹104.51` swing)** and **12M Repeat Orders (`₹103.70` swing)** by nearly `3×`, followed by **Landed COGS (`₹68.87`)**, **Logistics (`₹56.46`)**, and **RTO+Return Rate (`₹22.46`)**.
4. **Recommended Financially Viable Price Range:** **`₹549–₹599` MRP (`~₹494–₹539` at `10%` catalog promo)** + **`₹749` `PRC003` Regimen Duo** for paid acquisition. Launching at **`₹499`** leaves zero margin buffer (`-₹16.96L` Base Y1 EBITDA; `1.09×` LTV:CAC) and is not recommended unless CMO quotes cut COGS below `₹60–₹70` AND demand is nearly 100% CRM/organic. Final launch MRP stays gated on primary survey (`n=420`), paid smoke test (`₹25k`), and confirmed vendor BOMs.

---

## 1. Break-Even Sales Volume & Revenue Analysis (`Break_Even_&_Max_CAC`)

Monthly fixed incremental SKU overhead is modeled as **`₹85,000` (Cons.)**, **`₹1,00,000` (Base)**, and **`₹1,20,000` (Opt.)** (QA/stability refresh, creative updates, allocated brand ops), plus M1 one-time launch setup (`₹1.2L` / `₹1.5L` / `₹1.8L`, inclusive of `₹25,000` smoke test):

| Scenario & Offer | Pre-CAC `CM1` (`₹`) | 1st-Order `CM2` (`₹`) | BEP #1: Pre-CAC Units / Mo | BEP #1: Pre-CAC Net Rev / Mo | BEP #2: 1st-Order Post-CAC Units / Mo | BEP #3: Steady-State Buyers / Mo (12M Cohort) | BEP #3: Total Orders / Mo (`Net Rev`) |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Cons. Solo `₹499`** | `126.29` | `-301.27` | `674` | `₹2,42,269` | `Unachievable (CM2<=0)` | `Unachievable (LTV<=CAC)` | `Unachievable` |
| **Cons. Solo `₹549`** | `161.84` | `-265.72` | `526` | `₹2,08,015` | `Unachievable (CM2<=0)` | `Unachievable (LTV<=CAC)` | `Unachievable` |
| **Cons. Solo `₹599`** | `197.39` | `-230.17` | `431` | `₹1,85,969` | `Unachievable (CM2<=0)` | `Unachievable (LTV<=CAC)` | `Unachievable` |
| **Base Solo `₹499`** | `197.51` | `-63.77` | `507` | `₹1,92,961` | `Unachievable (CM2<=0)` | `4,280` | `7,918` (`₹30,13,537`) |
| **Base Solo `₹549`** | **`235.13`** | **`-26.14`** | **`426`** | **`₹1,78,378`** | `Unachievable (CM2<=0)` | **`1,076`** | **`1,991` (`₹8,33,689`)** |
| **Base Solo `₹599`** | **`272.75`** | **`+11.48`** | **`367`** | **`₹1,67,669`** | **`8,712`** (`₹39.80L`) | **`616`** | **`1,140` (`₹5,20,825`)** |
| **Base Duo `PRC003` (`₹749`)** | **`381.02`** | **`+119.75`** | **`263`** | **`₹1,66,938`** | **`836`** (`₹5.31L`) | **`276`** | **`511` (`₹3,24,355`)** |
| **Opt. Solo `₹499`** | `257.04` | `+66.69` | `467` | `₹1,87,611` | `1,800` (`₹7.23L`) | `325` | `813` (`₹3,26,612`) |
| **Opt. Solo `₹549`** | `296.67` | `+106.32` | `405` | `₹1,79,007` | `1,129` (`₹4.99L`) | `256` | `640` (`₹2,82,875`) |
| **Opt. Solo `₹599`** | `336.31` | `+145.96` | `357` | `₹1,72,162` | `823` (`₹3.97L`) | `212` | `530` (`₹2,55,590`) |

---

## 2. 12-Month Pro-Forma Monthly Projections (`M1`–`M12`)

Using the live `12×12` `Cohort_Repeat_Engine` (lagged repeat curve `M+1..M+11` summing to `1.00`), repeat orders build gradually from Month 2 onward so Year-1 does not over-credit late-cohort renewals.

### 2.1 Monthly P&L Detail: Base Scenario — Solo `₹549` MRP (`M1`–`M12`, `₹`)

| Line Item | `M1` | `M2` | `M3` | `M4` | `M5` | `M6` | `M7` | `M8` | `M9` | `M10` | `M11` | `M12` | **Year-1 Total** | `% Net Rev` |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **New Delivered Orders** | `1,000` | `1,080` | `1,166` | `1,260` | `1,360` | `1,469` | `1,587` | `1,714` | `1,851` | `1,999` | `2,159` | `2,332` | **`18,977`** | `—` |
| **Repeat Delivered Orders** | `0` | `102` | `246` | `385` | `518` | `644` | `772` | `902` | `1,025` | `1,149` | `1,275` | `1,411` | **`8,430`** | `—` |
| **Total Delivered Orders** | `1,000` | `1,182` | `1,412` | `1,645` | `1,878` | `2,113` | `2,359` | `2,616` | `2,876` | `3,148` | `3,434` | `3,743` | **`27,407`** | `—` |
| **Gross MRP Sales (Incl. GST)** | `5,49,000` | `6,48,918` | `7,75,276` | `9,03,002` | `10,30,811` | `11,60,034` | `12,95,075` | `14,36,046` | `15,78,886` | `17,28,502` | `18,85,499` | `20,55,164` | **`1,50,46,211`** | `131.1%` |
| `(-)` Discounts (`10%`) & GST (`18%`) | `1,30,271` | `1,53,981` | `1,83,964` | `2,14,272` | `2,44,599` | `2,75,262` | `3,07,306` | `3,40,757` | `3,74,651` | `4,10,153` | `4,47,407` | `4,87,666` | **`35,70,287`** | `31.1%` |
| **Net Revenue (Ex-GST)** | **`4,18,729`** | **`4,94,937`** | **`5,91,312`** | **`6,88,730`** | **`7,86,212`** | **`8,84,771`** | **`9,87,769`** | **`10,95,289`** | **`12,04,235`** | **`13,18,349`** | **`14,38,093`** | **`15,67,498`** | **`1,14,75,924`** | **`100.0%`** |
| **Gross Profit (`78.5%`)** | `3,28,729` | `3,88,557` | `4,64,218` | `5,40,697` | `6,17,226` | `6,94,602` | `7,75,461` | `8,59,872` | `9,45,401` | `10,34,988` | `11,28,994` | `12,30,586` | **`90,09,332`** | `78.5%` |
| **`CM1` Pre-Marketing (`56.2%`)** | **`2,35,131`** | **`2,77,925`** | **`3,32,042`** | **`3,86,746`** | **`4,41,485`** | **`4,96,830`** | **`5,54,667`** | **`6,15,043`** | **`6,76,220`** | **`7,40,299`** | **`8,07,539`** | **`8,80,205`** | **`64,44,131`** | **`56.2%`** |
| `(-)` Acquisition + CRM Spend | `2,61,275` | `2,91,867` | `3,28,031` | `3,65,763` | `4,04,507` | `4,44,992` | `4,87,980` | `5,33,491` | `5,80,988` | `6,31,486` | `6,85,257` | `7,43,382` | **`57,59,019`** | `50.2%` |
| **`CM2` Post-Marketing** | `-26,144` | `-13,942` | `+4,011` | `+20,983` | `+36,978` | `+51,838` | `+66,686` | `+81,552` | `+95,232` | `+1,08,813` | `+1,22,282` | `+1,36,823` | **`6,85,112`** | `6.0%` |
| `(-)` Fixed Opex + M1 Setup | `2,50,000` | `1,00,000` | `1,00,000` | `1,00,000` | `1,00,000` | `1,00,000` | `1,00,000` | `1,00,000` | `1,00,000` | `1,00,000` | `1,00,000` | `1,00,000` | **`13,50,000`** | `11.8%` |
| **Monthly Operating EBITDA** | `-2,76,144` | `-1,13,942` | `-95,989` | `-79,017` | `-63,022` | `-48,162` | `-33,314` | `-18,448` | `-4,768` | **`+8,813`** | **`+22,282`** | **`+36,823`** | **`-6,64,888`** | **`-5.8%`** |
| **Cumulative Operating Cash** | `-2,76,144` | `-3,90,086` | `-4,86,075` | `-5,65,092` | `-6,28,114` | `-6,76,276` | `-7,09,589` | `-7,28,037` | `-7,32,805` | `-7,23,993` | `-7,01,711` | `-6,64,888` | **`-6,64,888`** | `-5.8%` |

*Memo: `M0` pre-launch smoke test outlay (`₹25,000` planned = `₹20,000` paid test + `₹5,000` setup) is embedded in `M1` setup overhead; `₹99` refundable UPI deposits = `₹0` revenue.*

### 2.2 Year-1 Scenario Summary Across `₹499`, `₹549`, `₹599` & Base Hybrid (`₹ Lakhs`)

| Pro-Forma Model Case | Y1 Total Orders | Y1 Net Ex-GST Rev (`₹ L`) | Y1 GST Excluded (`₹ L`) | Y1 `CM1` (`₹ L`) | Y1 Marketing (`% Net Rev`) | Y1 Fixed Opex (`₹ L`) | **Y1 Operating EBITDA (`₹ L`)** | **EBITDA `%`** | `1st Profit Mo.` / `Cum. Payback` |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Conservative Solo `₹499`** | `11,401` | `₹40.98L` | `₹7.38L` | `₹14.40L` | `₹43.05L` (`105.1%`) | `₹11.40L` | **`-₹40.05L`** | `-97.7%` | `Never` / `Never` |
| **Conservative Solo `₹549`** | `11,401` | `₹45.09L` | `₹8.12L` | `₹18.45L` | `₹43.05L` (`95.5%`) | `₹11.40L` | **`-₹36.00L`** | `-79.8%` | `Never` / `Never` |
| **Conservative Solo `₹599`** | `11,401` | `₹49.19L` | `₹8.85L` | `₹22.50L` | `₹43.05L` (`87.5%`) | `₹11.40L` | **`-₹31.95L`** | `-64.9%` | `Never` / `Never` |
| **Base Solo `₹499`** | `27,407` | `₹104.31L` | `₹18.78L` | `₹54.13L` | `₹57.59L` (`55.2%`) | `₹13.50L` | **`-₹16.96L`** | `-16.3%` | `Never` / `Never` |
| **Base Solo `₹549`** | `27,407` | **`₹114.76L`** | `₹20.66L` | `₹64.44L` | `₹57.59L` (`50.2%`) | `₹13.50L` | **`-₹6.65L`** | `-5.8%` | **`M10`** / `Never (Y1)` |
| **Base Solo `₹599`** | `27,407` | **`₹125.21L`** | `₹22.54L` | `₹74.75L` | `₹57.59L` (`46.0%`) | `₹13.50L` | **`+₹3.66L`** | **`+2.9%`** | **`M5`** / **`M10`** |
| **Base Hybrid (`70% ₹549 + 30% ₹749 Duo`)** | `27,407` | **`₹132.52L`** | `₹23.85L` | `₹76.44L` | `₹57.59L` (`43.5%`) | `₹13.50L` | **`+₹5.35L`** | **`+4.0%`** | **`M5`** / **`M9`** |
| **Optimistic Solo `₹499`** | `56,257` | `₹226.01L` | `₹40.68L` | `₹144.60L` | `₹74.36L` (`32.9%`) | `₹16.20L` | **`+₹54.04L`** | `+23.9%` | `M2` / `M4` |
| **Optimistic Solo `₹549`** | `56,257` | `₹248.65L` | `₹44.76L` | `₹166.90L` | `₹74.36L` (`29.9%`) | `₹16.20L` | **`+₹76.34L`** | `+30.7%` | `M2` / `M3` |
| **Optimistic Solo `₹599`** | `56,257` | `₹271.30L` | `₹48.83L` | `₹189.20L` | `₹74.36L` (`27.4%`) | `₹16.20L` | **`+₹98.64L`** | `+36.4%` | `M2` / `M2` |

*Context Benchmark Only (Not Forecast):* Minimalist's FY26 entity-wide financials (`FIN001–004`, `SRC025`) reported `₹690.2 Cr` Operating Revenue, `34.05%` Ad Spend / Revenue (`FIN003`), and `5.8%` EBITDA margin (`FIN004`, `Partially Verified`). Notice how only `Optimistic` (`27%–33%` Mktg/Rev) and mature `Base Hybrid / ₹599` approach company-level marketing efficiency.

---

## 3. Sensitivity Analysis (`Sensitivity_Analysis`, Chart [03_sensitivity_heatmaps_and_tornado.png](file:///d:/p/GTM/Financial_Charts/03_sensitivity_heatmaps_and_tornado.png))

### 3.1 Selling MRP × Landed COGS (`CM1 ₹ / Delivered Order`, Base Costs)

| Selling MRP \ Landed COGS | `₹60` | `₹75` | **`₹90` (Base)** | `₹110` | `₹130` |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **`₹449` MRP** | `190.91` | `175.40` | `159.89` | `139.20` | `118.52` |
| **`₹499` MRP** | `228.53` | `213.02` | `197.51` | `176.83` | `156.14` |
| **`₹549` MRP (Anchor)** | `266.16` | `250.64` | **`235.13`** | `214.45` | `193.77` |
| **`₹599` MRP (Ceiling)** | `303.78` | `288.27` | **`272.75`** | `252.07` | `231.39` |
| **`₹649` MRP** | `341.40` | `325.89` | `310.38` | `289.69` | `269.01` |

*Every `+₹20` vendor BOM increase in the `360°` inverted actuator/packaging lowers `CM1` by **`₹20.68/order`** (including return write-off drag), equal to ~`9%` of Base `₹549 CM1`.*

### 3.2 Delivered CAC × Total Non-Retained Rate (`RTO + Returns`) at Base `₹549`

| Delivered CAC \ Total Fail Rate | `4.0%` | `7.0%` | **`9.31%` (Base)** | `14.0%` | `18.0%` |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **`₹150` CAC** *(1st-Order CM2 / LTV:CAC)* | `+₹93.67` / `2.47×` | `+₹88.96` / `2.41×` | `+₹85.13` / `2.36×` | `+₹76.72` / `2.26×` | `+₹68.78` / `2.16×` |
| **`₹200` CAC** | `+₹43.67` / `1.85×` | `+₹38.96` / `1.81×` | `+₹35.13` / `1.77×` | `+₹26.72` / `1.69×` | `+₹18.78` / `1.62×` |
| **`₹261.27` CAC (Base Blended)** | `-₹17.60` / `1.42×` | `-₹22.31` / `1.38×` | **`-₹26.14` / `1.36×`** | `-₹34.55` / `1.30×` | `-₹42.49` / `1.24×` |
| **`₹350` CAC** | `-₹106.33` / `1.06×` | `-₹111.04` / `1.03×` | `-₹114.87` / `1.01×` | `-₹123.28` / `0.97×` | `-₹131.22` / `0.93×` |
| **`₹500` CAC** | `-₹256.33` / `0.74×` | `-₹261.04` / `0.72×` | `-₹264.87` / `0.71×` | `-₹273.28` / `0.68×` | `-₹281.22` / `0.65×` |
| **`₹690` CAC (`BMK002` Cold)** | `-₹446.33` / `0.54×` | `-₹451.04` / `0.52×` | **`-₹454.87` / `0.51×`** | `-₹463.28` / `0.49×` | `-₹471.22` / `0.47×` |

### 3.3 One-Way Tornado Sensitivity (`±20%` Swing around Base `₹549` Net Cohort Profit = `₹92.97/Customer`)

1. **Selling MRP (`₹549 ±20%`):** `-₹59.88` to `+₹245.81` (**`₹305.69` Swing**) — Pricing dominates cohort profitability.
2. **Blended Delivered CAC (`₹261.27 ±20%`):** `+₹40.71` to `+₹145.22` (**`₹104.51` Swing**) — Managing cold vs. CRM channel mix is critical.
3. **12M Total Orders / Buyer (`1.85 ±20%`):** `+₹41.12` to `+₹144.82` (**`₹103.70` Swing**) — Retention frequency matches CAC in importance.
4. **Landed COGS (`₹90 ±20%`):** `+₹58.53` to `+₹127.40` (**`₹68.87` Swing**).
5. **Fulfilment Fwd + Rev (`₹110 ±20%`):** `+₹64.74` to `+₹121.20` (**`₹56.46` Swing**).
6. **Total RTO + Return Rate (`9.31% ±20%`):** `+₹81.51` to `+₹103.97` (**`₹22.46` Swing**).

---

## 4. Financially Viable Price Range & Decision Governance

### Recommendation: **`₹549–₹599` MRP** (`~₹494–₹539` Effective Promo) + **`PRC003 ₹749` Regimen Duo**

1. **Eliminate `₹499` as a Standalone Paid-Launch MRP:** At Base assumptions, `₹499` produces `₹197.51` `CM1` (`-₹63.77` 1st-Order `CM2`), `1.09×` LTV:CAC, and **`-₹16.96L` Year-1 EBITDA loss** (never reaching monthly break-even). Only consider `₹499` if confirmed vendor COGS falls below `₹65` **and** `>=60%` of sales come via `₹0–₹120` owned/organic channels.
2. **Launch Conditional Anchor — `₹549` MRP (`Base Floor`) vs. `₹599` MRP (`Profit Maximizer`):**
   - **`₹549` MRP** is the **minimum financially viable standalone price** (`1.36×` Base LTV:CAC, monthly break-even in `M10`, matches Fixderma `COMP007` `₹550` MRP while undercutting its `₹514` live sale at `10%` off).
   - **`₹599` MRP** is **financially superior on every profit metric** (`CM1 = ₹272.75`, positive Day-1 `CM2 = +₹11.48`, **`+₹3.66L` Y1 EBITDA**, `CumBE = M10`) while remaining `₹0.01/ml` under the `₹6.00/ml` ceiling (`ASM006`) — adopt **`₹599`** if the `n=420` monadic survey passes `Share_C >= 0.85 * Share_A`.
3. **Cold Paid Acquisition Mandate (`PRC003 ₹749 Duo`):** Paid Meta/Google cold campaigns (`₹502–₹690` CAC) **must** default to the **`₹749` Wash + Spray Duo** (`+₹119.75` Base `CM2`, `2.39×` LTV:CAC; lifts Hybrid Year-1 EBITDA to **`+₹5.35L`**), routing solo `100 ml` sprays toward CRM cross-sell (`CHN004 ₹120`) and organic search.

---

## 5. Complete Charts & Workbook Index

- **Charts Folder (`D:\p\GTM\Financial_Charts\`):**
  - [01_unit_economics_waterfall_and_prices.png](file:///d:/p/GTM/Financial_Charts/01_unit_economics_waterfall_and_prices.png) — Net Revenue, COGS, Fulfilment, `CM1` & Max Affordable CAC vs. Cold/Blended CAC.
  - [02_scenario_and_12m_projection.png](file:///d:/p/GTM/Financial_Charts/02_scenario_and_12m_projection.png) — `M1–M12` Net Ex-GST Revenue & Cumulative Operating Profit J-Curve (`Cons`, `Base`, `Hybrid`, `Opt`).
  - [03_sensitivity_heatmaps_and_tornado.png](file:///d:/p/GTM/Financial_Charts/03_sensitivity_heatmaps_and_tornado.png) — `MRP × COGS`, `CAC × Fail Rate`, and One-Way `±20%` Tornado Swing.
  - [04_ltv_cac_breakeven_and_bundle_bridge.png](file:///d:/p/GTM/Financial_Charts/04_ltv_cac_breakeven_and_bundle_bridge.png) — Order-by-order CAC payback curves & Solo vs. `PRC003 Duo` `LTV:CAC` viability comparison.
- **Core Model Files:**
  - Interactive Python Financial Notebook: [05_Financial_Model.ipynb](file:///d:/p/GTM/05_Financial_Model.ipynb)
  - 9-Tab Live Formula Excel Workbook: [Minimalist_GTM_Financial_Model.xlsx](file:///d:/p/GTM/Minimalist_GTM_Financial_Model.xlsx)
  - Detailed Cost & LTV Breakdown: [Unit_Economics_Report.md](file:///d:/p/GTM/Unit_Economics_Report.md)
