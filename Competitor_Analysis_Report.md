# Competitor Analysis Report — Minimalist 100 ml Body Clarifying Spray (India)

**Source Dataset:** `Cleaned_GTM_Dataset.xlsx` (`SHA-256`: `49c869b10b011cbd20e931c0775caf139e0de975c0c901fadd729560d4a612d9`, strictly unmodified)  
**Original Workbook:** Unmodified (`SHA-256`: `5a2611392708fd5e5739111988c3f81a75a2333e8fde30a426c87985ec2995af`)  
**Generated Artifacts (`D:\p\GTM\`):**
- `02_Competitor_Analysis.ipynb` (executed Python/Pandas/Matplotlib/Seaborn notebook)
- `Competitor_Analysis.xlsx` (8-tab structured competitor benchmark & pricing workbook)
- `Competitor_Analysis_Report.md` (this report)
- `Competitor_Charts/` (`01_category_price_and_unit_comparison.png`, `02_category_stats_and_price_evaluation.png`, `03_competitor_positioning_matrix.png`, `04_minimalist_cannibalisation_and_data_gaps.png`)

---

## 1. Executive Summary

1. **Competitive Structure (11 Observations Across 10 Unique Listings):**
   - **Direct Competitors (`2` unique SA spray brands / `3` SKUs):** `Fixderma Salyzap 2% SA Spray` (`COMP007` 100 ml at `₹514` Sale / `₹550` MRP, `₹5.14/ml`, `4.4★`, `2,127` ratings; `COMP008` 50 ml variant at `₹327` Sale / `₹385` MRP, `₹6.54/ml`, shared pool) and `The Love Co Bacne Warrior Body Spray` (`COMP009` 100 ml at `₹449` Sale / `₹599` MRP, `₹4.49/ml`, `4.1★`, `22` ratings, SA `%` undisclosed).
   - **Close Substitute Indirect Peers (`2` volume-based Leave-On Lotions):** `The Derma Co 1% SA Body Serum-Lotion` (`COMP010`, `250 ml`, `₹359` Sale, `₹1.44/ml`) and `Paula's Choice 2% BHA Body Treatment` (`COMP011`, `210 ml`, `₹2,850` Sale, `₹13.57/ml` prestige outlier).
   - **Routine / Functional Indirect Peers (`4` Rinse-Off Body Washes + `2` Minimalist Non-SA SKUs):** Four rinse-off SA/AHA body washes (`Be Bodywise`, `Chemist at Play × 2`, `Minimalist`) price tightly at `₹314–₹399` (`₹1.06–₹1.57/ml`, `151,483` reviews) — **not equivalent** to leave-on sprays due to short shower contact time and rinse-off dilution. Minimalist's `5% Niacinamide Body Lotion` (`COMP003`, `180 g`, `₹269`, `₹1.49/g`) is weight-based (`₹/ml = N/A`) and non-acne.
2. **Minimalist Portfolio Cannibalisation & Synergy:**
   - **`COMP001` (`SA + LHA 2% Body Wash`, `₹314`, `200 ml`, `₹1.57/ml`):** Moderate-high risk of routine substitution unless positioned as a **Wash + Leave-On Spray regimen** (`PRC003` ₹749 duo).
   - **`COMP002` (`HOCl Skin Relief Spray`, `₹359`, `200 ml`, `₹1.80/ml`):** Moderate format/price-anchor friction because Minimalist's own HOCl spray gives `2×` the volume at `₹1.80/ml` vs `₹4.99–₹5.99/ml` for the proposed 100 ml SA spray — requiring unmistakable clinical differentiation (`2% SA exfoliation for body acne/KP` vs `150 ppm HOCl soothing relief`).
   - **`COMP003` (`5% Niacinamide Body Lotion`, `₹269`, `180 g`):** Low cannibalisation (barrier hydration complement).
3. **Observed Market Gaps:** Only **1 disclosed 2% SA spray peer** (`Fixderma`) exists nationally (`The Love Co` does not disclose SA `%`), and a wide **`₹1.44–₹5.14/ml` -> `₹13.57/ml` leave-on gap** separates Indian masstige SKUs from imported prestige (`Paula's Choice ₹2,850`).
4. **Pricing Evaluation (`₹499` vs `₹549` vs `₹599` MRP for 100 ml):**
   - **`₹549` MRP (`₹5.49/ml`; `~₹494` at Minimalist's observed `10%` catalog discount):** Matches Fixderma's `₹550` MRP (`-0.2%`), beats Fixderma's `₹514` live Nykaa price by **`3.9%`** under a `10%` promo, preserves headroom below the `₹6.00/ml` masstige ceiling (`ASM006`), enables a **`₹749` Duo (`PRC003`)** below Be Bodywise kits (`₹758–₹843`, `SRC016`), and safeguards contribution margin vs Bath & Body Delivered CAC (`₹690`, `BMK002`).
   - **Conditional Mandate:** Final launch price **must await primary validation** via the `n=420` monadic survey (`Monadic_WTP_Tracker`) and `₹499` vs `₹599` paid smoke test (`Marketing_Test_Results`).

---

## 2. Complete 11-SKU Competitor Benchmarking Table (Tasks 1–3)

> **Data Integrity Note:** Missing `Avg_Star_Rating` (`8/11`), missing `Reported_Count` (`3/11`), undisclosed SA `%` (`COMP009`), missing observation dates (`3/11`), and uncaptured verbatim PDP `Product_Claims` / `Usage_Instructions` (`11/11`) are preserved strictly as **`N/A`**. Counts on `COMP007` (`2,127`) and `COMP009` (`22`) reflect marketplace **star-rating counts**, not written review counts.

| ID | Category / Type | Brand & Product | Pack | MRP (`₹`) | Sale (`₹`) | Disc | `₹/ml` (Sale) | `₹/g` | Disclosed Actives | Count (`Type`) | Rating | Platform & Obs. Date | Source URL |
| :--- | :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :--- | :---: | :---: | :--- | :--- |
| **COMP001** | Body Wash *(Indirect, Own)* | Minimalist `SA + LHA 2% Body Wash` | `200 ml` | `349` | `314` | `10.0%` | `₹1.57` | `N/A` | `2% Salicylic Acid + LHA + Niacinamide` | `3,363` *(Reviews)* | `N/A` | Nykaa (`2026-12-04`) | [SRC006](https://www.nykaa.com/minimalist-salicylic-acid-lha-2percent-body-wash-with-niacinamide/p/9331370) |
| **COMP004** | Body Wash *(Indirect)* | Be Bodywise `1% Salicylic Acid Body Wash` | `375 ml` | `499` | `399` | `20.0%` | `₹1.06` | `N/A` | `1% Salicylic Acid + Chamomile` | `69,839` *(Reviews)* | `N/A` | Nykaa (`2026-12-04`) | [SRC009](https://www.nykaa.com/be-bodywise-1percent-salicylic-acid-body-wash/p/6005003) |
| **COMP005** | Body Wash *(Indirect)* | Chemist at Play `1% SA Acne Control Wash` | `236 ml` | `399` | `329` | `17.5%` | `₹1.39` | `N/A` | `1% Salicylic Acid + Ceramides` | `8,741` *(Reviews)* | `N/A` | Nykaa (`2026-12-04`) | [SRC010](https://www.nykaa.com/chemist-at-play-acne-control-body-wash-with-ceramides/p/5019829) |
| **COMP006** | Body Wash *(Indirect)* | Chemist at Play `Exfoliating Body Wash` | `236 ml` | `399` | `329` | `17.5%` | `₹1.39` | `N/A` | `4% Lactic Acid + 1% Salicylic Acid` | `69,540` *(Reviews)* | `N/A` | Nykaa (`2026-12-04`) | [SRC011](https://www.nykaa.com/chemist-at-play-exfoliating-body-wash/p/5597634) |
| **COMP002** | Leave-On Spray *(Indirect, Own)* | Minimalist `HOCl Skin Relief Spray` | `200 ml` | `399` | `359` | `10.0%` | `₹1.80` | `N/A` | `Hypochlorous Acid (150 ppm)` | `2,476` *(Reviews)* | `N/A` | Nykaa (`2026-12-04`) | [SRC007](https://www.nykaa.com/minimalist-hocl-skin-relief-spray/p/16807631) |
| **COMP007** | Leave-On Spray *(Direct Peer)* | Fixderma `Salyzap 2% SA Spray` | `100 ml` | `550` | `514` | `6.5%` | `₹5.14` | `N/A` | `2% Salicylic Acid + Azelaic + Tea Tree` | `2,127` *(Ratings)* | `4.4★` | Nykaa (`2026-12-04`) | [SRC012](https://www.nykaa.com/fixderma-2percent-salicylic-acid-salyzap-body-acne-spray/p/19096526) |
| **COMP008** | Leave-On Spray *(Direct Variant)* | Fixderma `Salyzap 2% SA Spray` | `50 ml` | `385` | `327` | `15.1%` | `₹6.54` | `N/A` | `2% Salicylic Acid + Azelaic + Tea Tree` | `N/A` *(Shared)* | `4.4★` | Nykaa (`Date N/A`) | [SRC012](https://www.nykaa.com/fixderma-2percent-salicylic-acid-salyzap-body-acne-spray/p/19096526) |
| **COMP009** | Leave-On Spray *(Direct Peer)* | The Love Co `Bacne Warrior Body Spray` | `100 ml` | `599` | `449` | `25.0%` | `₹4.49` | `N/A` | `Salicylic Acid (% undisclosed) + Tea Tree` | `22` *(Ratings)* | `4.1★` | Myntra (`2026-12-04`) | [SRC013](https://www.myntra.com/body-mist-and-spray/theloveco/the-love-co-bacne-warrior-acne-fighting-body-spray--100ml/24808412/buy) |
| **COMP010** | Leave-On Lotion `ml` *(Indirect Subst.)* | The Derma Co `1% SA Body Serum-Lotion` | `250 ml` | `399` | `359` | `10.0%` | `₹1.44` | `N/A` | `1% Salicylic Acid + Glycolic + Lactic` | `N/A` | `N/A` | Derma Co D2C (`Date N/A`) | [SRC014](https://thedermaco.com/products/1-salicylic-acid-daily-exfoliating-body-serum-lotion-for-rough-bumpy-skin-250-ml) |
| **COMP011** | Leave-On Lotion `ml` *(Prestige Subst.)* | Paula's Choice `2% BHA Body Treatment` | `210 ml` | `2,850` | `2,850` | `0.0%` | `₹13.57` | `N/A` | `2% Salicylic Acid (BHA)` | `N/A` | `N/A` | Tira Beauty (`Date N/A`) | [SRC015](https://www.tirabeauty.com/product/paula-s-choice-weightless-body-treatment-2-bha-exfoliant-210-ml-9462059) |
| **COMP003** | Leave-On Lotion `g` *(Indirect, Own)* | Minimalist `5% Niacinamide Body Lotion` | `180 g` | `299` | `269` | `10.0%` | `N/A` | `₹1.49` | `5% Niacinamide` | `4,004` *(Reviews)* | `N/A` | Minimalist D2C (`2026-12-04`) | [SRC008](https://beminimalist.co/products/niacinamide-05-body-lotion) |

*Verbatim `Product_Claims` and `Usage_Instructions` are `N/A (Not recorded in workbook)` across all 11 rows; format-level behavior (rinse-off vs leave-on) is inferred strictly from SKU category and URL slugs.*

![Competitor Price and Unit Comparison](file:///d:/p/GTM/Competitor_Charts/01_category_price_and_unit_comparison.png)

---

## 3. Within-Category Statistical Pricing Comparison (Task 5)

| Comparable Category | SKUs (`Unique`) | Sale Min (`₹`) | Sale Max (`₹`) | Sale Mean (`₹`) | Sale Median (`₹`) | Mean Disc. | `₹/ml` Min–Max | `₹/ml` Simple Mean (`Median`) | `₹/ml` Vol-Weighted | Count Sum | Avg Rating |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Wash (`ml`)** | `4 (4)` | `₹314` | `₹399` | `₹342.75` | `₹329.00` | `16.3%` | `₹1.06–₹1.57` | `₹1.35` (`₹1.39`) | **`₹1.31`** | `151,483` | `N/A` |
| **Leave-On Spray (`ml`) — All** | `4 (3)` | `₹327` | `₹514` | `₹412.25` | `₹404.00` | `14.2%` | `₹1.80–₹6.54` | `₹4.49` (`₹4.82`) | **`₹3.66`** | `4,625` | `4.30★` |
| **Leave-On Spray (`ml`) — SA-Only All** | `3 (2)` | `₹327` | `₹514` | `₹430.00` | `₹449.00` | `15.6%` | `₹4.49–₹6.54` | `₹5.39` (`₹5.14`) | **`₹5.16`** | `2,149` | `4.30★` |
| **Leave-On Spray (`ml`) — SA-Only Dedup `100 ml`** | `2 (2)` | `₹449` | `₹514` | **`₹481.50`** | **`₹481.50`** | `15.8%` | `₹4.49–₹5.14` | `₹4.82` (`₹4.82`) | **`₹4.82`** | `2,149` | `4.25★` |
| **Leave-On Lotion (`ml`)** | `2 (2)` | `₹359` | `₹2,850` | `₹1,604.50` | `₹1,604.50` | `5.0%` | `₹1.44–₹13.57` | `₹7.51` (`₹7.51`) | **`₹6.98`** | `N/A (0)` | `N/A` |
| **Leave-On Lotion (`g`)** | `1 (1)` | `₹269` | `₹269` | `₹269.00` | `₹269.00` | `10.0%` | `N/A (₹1.49/g)` | `N/A` | `N/A` | `4,004` | `N/A` |

![Category Stats and Price Evaluation](file:///d:/p/GTM/Competitor_Charts/02_category_stats_and_price_evaluation.png)

---

## 4. Direct vs. Indirect Competitors & Minimalist Portfolio Cannibalisation (Tasks 3–4)

- **Direct Competitors (`2` Unique Listings):** `Fixderma Salyzap 2% SA Spray` (`COMP007` 100 ml / `COMP008` 50 ml) and `The Love Co Bacne Warrior Spray` (`COMP009` 100 ml) compete directly on format, active ingredient, and back/body acne positioning.
- **Indirect Competitors (`8` Unique Listings):**
  - *Close Format Substitutes:* `The Derma Co 1% SA Body Serum-Lotion` (`COMP010`, `₹1.44/ml`) and `Paula's Choice 2% BHA Body Treatment` (`COMP011`, `₹13.57/ml`) target body acne/keratosis pilaris in a lotion texture rather than a spray mist.
  - *Routine Substitutes (Rinse-Off):* All 4 `Wash (ml)` SKUs (`COMP001`, `COMP004`–`006`) target body acne during showering at `₹1.06–₹1.57/ml`.
  - *Minimalist Own-Brand Portfolio:*
    - **`COMP001` (`SA + LHA 2% Body Wash`, `₹314` / `200 ml`):** Highest overlap on active (`2% SA`) and customer problem. Must be positioned as **Step 1 (Shower Cleanse)** paired with the proposed spray as **Step 2 (Leave-On Treatment)** via regimen bundles (`PRC003` ₹749 Duo).
    - **`COMP002` (`HOCl Skin Relief Spray`, `₹359` / `200 ml`):** Same spray format under Minimalist's brand, creating a **`2.8×–3.3×` unit-price jump** (`₹1.80/ml` -> `₹4.99–₹5.99/ml`). Packaging and PDP copy must explicitly separate **daily exfoliating 2% BHA acne/KP spray** from **hypochlorous soothing relief**.
    - **`COMP003` (`5% Niacinamide Body Lotion`, `₹269` / `180 g`):** Low cannibalisation; acts as a complementary hydrating/barrier step.

![Minimalist Cannibalisation and Data Gaps](file:///d:/p/GTM/Competitor_Charts/04_minimalist_cannibalisation_and_data_gaps.png)

---

## 5. Positioning Matrix, Market Gaps & Differentiation Opportunities (Tasks 6–7)

![Competitor Positioning Matrix](file:///d:/p/GTM/Competitor_Charts/03_competitor_positioning_matrix.png)

### Observed Market Gaps & Differentiation Angles
1. **Concentration Transparency vs. D2C Peers:** `The Love Co` (`COMP009`) hides its Salicylic Acid percentage, leaving `Fixderma` (`COMP007`) as the sole disclosed `2% SA` spray peer. Minimalist can extend its signature **exact `%` active transparency** (`2% SA` / co-actives) into leave-on sprays.
2. **Masstige White Space Below Prestige BHA:** Leave-on BHA body treatments exhibit a sharp gap between mass serum-lotions (`The Derma Co ₹359` / `₹1.44/ml`) and imported prestige (`Paula's Choice ₹2,850` / `₹13.57/ml`), leaving the **`₹450–₹599` (`₹4.50–₹5.99/ml`)** clinical leave-on spray tier sparsely contested (`2` brands).
3. **Regimen Kit Pricing (`SRC016` Benchmark):** Minimalist's proposed **`₹749` Duo (`PRC003`: ₹549 Spray + ₹349 Wash)** undercuts Be Bodywise back-acne kits (`₹758–₹843`, `SRC016`) while lifting Minimalist's AOV above standalone washes (`₹314`).
4. **Unvalidated Functional Differentiation (`Product_Hypotheses` — NOT Yet Observed Facts):** `<10-second` non-sticky dry-down (`HYP001`), inverted `360°` solo-back actuator (`HYP002`), and wash contact-time insufficiency (`HYP003`) are **unverified formulation/usability targets** requiring bench and prototype timing tests before advertising claims.

---

## 6. Evaluation of Proposed `₹499`, `₹549`, and `₹599` Price Points (Task 8)

All 3 proposed `100 ml` MRPs sit at or below the `₹6.00/ml` masstige ceiling (`ASM006`). Because Minimalist's 3 live SKUs (`COMP001`–`003`) sell at a consistent **`10.0%` catalog discount**, each MRP is evaluated at both **Full MRP** and **Implied `10%`-Off Sale Price**:

| Price Cell | Proposed MRP (`₹/ml`) | Implied `10%`-Off Sale (`₹/ml`) | vs. Fixderma `₹550` MRP | Full MRP vs. Fixderma Sale (`₹514`) | `10%`-Off Sale vs. Fixderma Sale (`₹514`) | `10%`-Off Sale vs. Love Co Sale (`₹449`) | `HYP004` Monthly Cost *(Unverified, at MRP)* | Duo MRP (`+ ₹349 Wash`) |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **`Cell A` (Intro Anchor)** | **`₹499`** (`₹4.99`) | **`₹449`** (`₹4.49`) | `-9.3%` | `-2.9%` | `-12.6%` | `0.0%` (Parity) | `₹599–₹748/mo` | `₹848` |
| **`Cell B` (Midpoint Test)** | **`₹549`** (`₹5.49`) | **`₹494`** (`₹4.94`) | `-0.2%` | `+6.8%` | `-3.9%` | `+10.0%` | `₹659–₹824/mo` | `₹898` *(Test Duo ₹749)* |
| **`Cell C` (Original Brief)** | **`₹599`** (`₹5.99`) | **`₹539`** (`₹5.39`) | `+8.9%` | `+16.5%` | `+4.9%` | `+20.0%` | `₹719–₹898/mo` | `₹948` *(ATC10 ₹853)* |

### Pricing Recommendation (Conditional on Primary WTP Testing)
- **Pre-Fieldwork Analytical Benchmark: `₹549` MRP (`Cell B`)** offers the strongest structural balance prior to survey/ad validation:
  1. Matches Fixderma's `₹550` MRP (`-₹1`) while beating Fixderma's `₹514` live Nykaa price under a standard `10%` catalog discount (`~₹494`).
  2. Preserves `₹50` more unit margin than `₹499` against high Bath & Body Paid Media Delivered CAC (`₹690` COD-adj, `BMK002`).
  3. Supports a `₹749` Wash + Spray Test Duo (`PRC003`) undercutting Be Bodywise kits (`₹758–₹843`, `SRC016`) and avoids sitting directly on the `₹6.00/ml` ceiling (`₹599`).
- **Execution Gate:** Do **not** lock final launch MRP until `Survey_Raw` (`n=420`, testing `₹499` vs `₹549` vs `₹599` under `Share_B >= 0.85 * Share_A`) and `Marketing_Test_Results` (`₹499` vs `₹599` smoke test) complete.

---

## 7. Research Limitations & Missing Data (Preserved as `N/A`)

1. **`Avg_Star_Rating` Missing (`8/11` = `72.7%`):** Ratings exist only for `COMP007` (`4.4★`), `COMP008` (`4.4★`), and `COMP009` (`4.1★`).
2. **`Reported_Count` Missing (`3/11` = `27.3%`) & Conflated:** `COMP008`, `COMP010`, and `COMP011` lack independent counts; `COMP007` (`2,127`) and `COMP009` (`22`) reflect star ratings, not written reviews.
3. **Verbatim Product Claims & Usage Directions (`11/11`):** Not captured in the raw workbook (`N/A` preserved; format behavior inferred strictly from SKU titles/URL slugs).
4. **Undisclosed Active `%` (`COMP009`):** The Love Co does not disclose its salicylic acid concentration (`N/A`).
5. **Missing Snapshot Dates (`3/11`):** `COMP008`, `COMP010`, and `COMP011` lacked observation dates in raw notes (`2026-12-04` missing; remaining 8 dated `2026-12-04`).
6. **Bot-Protected URLs (`SRC006`–`SRC016`):** Automated checks blocked by Nykaa/Minimalist/Myntra/DermaCo/Tira; manual browser archival is required to capture missing ratings/claims.
