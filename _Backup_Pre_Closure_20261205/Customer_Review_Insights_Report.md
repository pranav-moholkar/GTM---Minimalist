# Customer Review & Sentiment Insights Report — Minimalist 100 ml Body Clarifying Spray (India)

**Source Dataset:** `Cleaned_GTM_Dataset.xlsx` (`SHA-256`: `49c869b10b011cbd20e931c0775caf139e0de975c0c901fadd729560d4a612d9`, strictly unmodified)  
**Original Workbook:** Unmodified (`SHA-256`: `5a2611392708fd5e5739111988c3f81a75a2333e8fde30a426c87985ec2995af`)  
**Generated Artifacts (`D:\p\GTM\`):**
- `03_Customer_Review_Analysis.ipynb` (complete guarded VADER + Scikit-learn TF-IDF/CountVectorizer + Topic-Tagging NLP pipeline)
- `Customer_Review_Analysis.xlsx` (7-tab workbook including topic mapping, observed brand/format social proof, isolated hypotheses, and a 20-review manual validation template)
- `Customer_Review_Insights_Report.md` (this report)
- `Customer_Review_Charts/` (`01_review_collection_coverage_and_gaps.png`, `02_topic_taxonomy_and_hypothesis_separation.png`, `03_brand_rating_and_review_benchmark.png`)

---

## 1. Executive Summary & Data Sufficiency Verdict

1. **Primary Review Text Status — Insufficient Data (`0 / 100` Reviews Populated):**
   - `Cleaned_GTM_Dataset.xlsx!Customer_Reviews_Raw` contains `100` pre-seeded slots (`REV001`–`REV100`), of which **`0` (`0.0%`) contain actual `Review_Text`, `Star_Rating`, `Sentiment`, `Theme`, `Review_Date`, or `Review_URL`**.
   - Live retail pages (`Nykaa`, `Minimalist D2C`, `Myntra`, `The Derma Co D2C`, `Tira`) block automated scraping (`>100 headers` / `HTTP 403` / `HTTP 502`).
   - Per strict non-fabrication guardrails, **zero synthetic reviews were generated**, and empirical **sentiment distribution, TF-IDF keyword frequencies, pain-point rankings, and manual validation accuracy cannot be computed yet**.
2. **Production NLP Pipeline Built & Verified Ready:**
   - [03_Customer_Review_Analysis.ipynb](file:///d:/p/GTM/03_Customer_Review_Analysis.ipynb) implements and verifies text cleaning (preserving `Original_Review_Text`), duplicate removal, **VADER** sentiment scoring (`vaderSentiment`), an **8-topic regex/keyword classifier** mapped cleanly onto the workbook's `7` `Theme` dropdown codes, **Scikit-learn** unigram/bigram extraction, and stratified **20% manual validation sampling**.
3. **Observed Marketplace Rating & Review Volume Signals (`Competitor_Raw`):**
   - Across the `11` competitor SKUs, `8` report aggregate counts (`160,112` total): **`151,483` Wash reviews** (`4` SKUs), **`4,004` Minimalist Niacinamide Lotion reviews**, **`2,476` Minimalist HOCl Spray reviews**, and **`2,149` SA Spray star-rating counts** (`Fixderma 2,127 @ 4.4/5`; `The Love Co 22 @ 4.1/5`).
   - `8/11` SKUs (`72.7%`) lack observed `Avg_Star_Rating` (`All 4 Washes`, `Minimalist HOCl`, `Minimalist Lotion`, `The Derma Co`, `Paula's Choice`), and `3/11` lack `Reported_Count`.
4. **Strict Separation of Observed Complaints vs. Proposed Features (`HYP001`–`HYP005`):**
   - All `5` product/usage statements in `Product_Hypotheses` (dry-down `<10s`, `360°` solo-back actuator, `30–60s` shower wash gap, `4–5 ml/day` burn-rate, `<4.0/5` rating conversion floor) are **unverified internal hypotheses/targets**, **not** observed customer complaints.

---

## 2. Sentiment Distribution, Keyword Frequency & Pain-Point Ranking Status

| Metric / Deliverable Section | Current Empirical Status | Target Sample / Method | Why Unavailable Today |
| :--- | :---: | :--- | :--- |
| **Sentiment Distribution (`Pos/Neu/Neg`)** | `0 / 100` (`Pending`) | `VADER` compound (`>=0.05` / `<=-0.05`) + `Star_Rating` cross-check | `Customer_Reviews_Raw!Review_Text` is `0%` populated (`REV001`–`REV100`) |
| **Most Frequent Keywords (N-grams)** | `0` tokens (`Pending`) | Scikit-learn `CountVectorizer` / `TfidfVectorizer` (1–2 grams) | Requires non-empty corpus (`min_df >= 2`) |
| **Customer Pain-Point Ranking** | `0` coded rows (`Pending`) | `8` analytical topics mapped to `7` workbook `Theme` codes | `Customer_Review_Analysis` sums = `0`; shares = blank |
| **Positive & Negative Themes** | `0` extracted (`Pending`) | Sentiment-by-Theme cross-tab (`Pos%` vs `Neg%`) | No verbatim reviews collected yet |
| **Manual Sentiment Validation** | `0 / 20` (`Pending`) | `20%` stratified sample (`Manual_Validation_Sample` tab) | Awaits initial VADER predictions on scraped reviews |

![Review Collection Coverage and Gaps](file:///d:/p/GTM/Customer_Review_Charts/01_review_collection_coverage_and_gaps.png)

---

## 3. Topic Taxonomy Mapping (8 Required NLP Topics vs. 7 Workbook Codes)

During pipeline design, we identified a **granularity mismatch** between the 8 required analytical topics and the 7 dropdown codes in `Customer_Reviews_Raw!J2:J101`. To prevent losing topic granularity once reviews are loaded, [03_Customer_Review_Analysis.ipynb](file:///d:/p/GTM/03_Customer_Review_Analysis.ipynb) tracks **all 8 topics separately** via custom regex/keyword dictionaries in addition to the 7 workbook codes:

| # | Required Analytical Topic | Mapped Workbook `Theme` Code | Sub-Topic Granularity Note |
| :-: | :--- | :--- | :--- |
| 1 | **Body acne and blemishes** | `Efficacy_Contact_Time` | Separated in Python via concern keywords (`bacne`, `body acne`, `kp`, `bumps`, `breakouts`) |
| 2 | **Product effectiveness** | `Efficacy_Contact_Time` | Separated in Python via outcome verbs (`worked`, `cleared`, `reduced`, `improved`, `faded`) |
| 3 | **Sticky or greasy texture** | `Sticky_Texture` | Separated in Python (`sticky`, `greasy`, `oily`, `tacky`, `residue`, `stains`) |
| 4 | **Absorption and dry-down time** | `Sticky_Texture` | Separated in Python (`absorb`, `dry-down`, `dries`, `quick`, `fast`, `seconds`) |
| 5 | **Fragrance** | `Fragrance_Irritation` | Workbook merges Fragrance & Irritation; Python splits `fragrance`/`scent`/`smell` cleanly |
| 6 | **Skin irritation** | `Fragrance_Irritation` | Workbook merges Fragrance & Irritation; Python splits `burning`/`stinging`/`redness`/`rash` |
| 7 | **Packaging and spray usability** | `Nozzle_Usability` & `Back_Reach_Friction` | Combines nozzle mechanics (`spray`, `mist`, `clog`, `leak`, `360`) and back-reach difficulty |
| 8 | **Price and value for money** | `Price_Burn_Rate` | Tracks price perception and bottle longevity (`expensive`, `worth`, `days`, `lasted`) |

![Topic Taxonomy and Hypothesis Separation](file:///d:/p/GTM/Customer_Review_Charts/02_topic_taxonomy_and_hypothesis_separation.png)

---

## 4. Brand-Wise & Format Comparison (Observed Aggregate Signals Only)

While verbatim review text is pending, `Competitor_Raw` provides verified aggregate social-proof volume (`Reported_Count`) and partial star ratings (`Avg_Star_Rating`):

| Brand | Format | SKUs | Total Reported Count | Metric Type | Observed Avg Star Rating | Missing Ratings |
| :--- | :--- | :---: | :---: | :--- | :---: | :---: |
| **Chemist at Play** | `Wash (ml)` | `2` | `78,281` | Reviews | `N/A` | `2 / 2` |
| **Be Bodywise** | `Wash (ml)` | `1` | `69,839` | Reviews | `N/A` | `1 / 1` |
| **Minimalist** | `Leave-On Lotion (g)` | `1` | `4,004` | Reviews | `N/A` | `1 / 1` |
| **Minimalist** | `Wash (ml)` | `1` | `3,363` | Reviews | `N/A` | `1 / 1` |
| **Minimalist** | `Leave-On Spray (ml)` *(HOCl)* | `1` | `2,476` | Reviews | `N/A` | `1 / 1` |
| **Fixderma** | `Leave-On Spray (ml)` *(2% SA)* | `2` *(100 & 50 ml)* | `2,127` *(1 pooled)* | Star Ratings | **`4.4 / 5`** | `0 / 2` |
| **The Love Co** | `Leave-On Spray (ml)` *(SA % undisclosed)* | `1` | `22` | Star Ratings | **`4.1 / 5`** | `0 / 1` |
| **The Derma Co** | `Leave-On Lotion (ml)` | `1` | `N/A` | Pending | `N/A` | `1 / 1` |
| **Paula's Choice** | `Leave-On Lotion (ml)` | `1` | `N/A` | Pending | `N/A` | `1 / 1` |

![Brand Rating and Review Benchmark](file:///d:/p/GTM/Customer_Review_Charts/03_brand_rating_and_review_benchmark.png)

### Analytical Observations (Without Overclaiming)
- **Buyer Review Reliance (`BEN_S1`, `SRC023`, `Partially Verified`):** `100.0%` of shoppers checked verified buyer reviews in the Hercules shopper study, reinforcing why collecting actual text reviews and monitoring ratings (`HYP005`) is operationally critical—though exact sample size `n` in `SRC023` remains unverified.
- **Sentiment != Product Effectiveness:** Even when reviews are collected, positive sentiment or `4.1–4.4/5` star ratings measure **consumer satisfaction and sensory acceptability**, **not** clinical acne clearance efficacy.

---

## 5. Unmet Needs vs. Unvalidated Product Improvement Opportunities (`HYP001`–`HYP005`)

Because `0` verbatim complaints exist in the dataset today, **no customer pain points can yet be claimed as empirically observed**. The `5` improvement opportunities captured in `Product_Hypotheses` must be treated strictly as **Unverified Product Hypotheses & R&D Validation Targets**:

1. **`HYP001` — Fast Non-Sticky Dry-Down (`<10 sec` in Indian humidity):** Unverified formulation target; validate via sensory panel and R&D bench testing alongside review mining of `COMP007` (Fixderma), `COMP009` (Love Co), and `COMP010` (Derma Co serum-lotion).
2. **`HYP002` — Inverted `360°` Actuator Usability (`10 sec` solo back application):** Unverified ergonomic hypothesis; requires `18–24` user prototype handling tests and review mining for nozzle clogging/upside-down spraying complaints.
3. **`HYP003` — Rinse-Off Wash Contact-Time Gap (`30–60 sec` shower wash insufficiency):** Unverified positioning hypothesis; requires dermatologist input and review text analysis comparing wash vs. leave-on user complaints.
4. **`HYP004` — Monthly Burn-Rate Economics (`4–5 ml/day` = `20–25 days/100 ml`):** Usage assumption (`₹599–₹898/mo` across `₹499–₹599` MRPs); requires a `14-day` gravimetric bottle-weight usage test.
5. **`HYP005` — Marketplace Rating Floor (`<4.0/5` Conversion Drop Risk):** Monitoring hypothesis; observed peer ratings (`4.1/5` and `4.4/5`) do not establish causal conversion thresholds.

---

## 6. Research Limitations & Next Steps to Execute NLP Pipeline

1. **Zero Verbatim Reviews (`0/100`):** Populate `Cleaned_GTM_Dataset.xlsx!Customer_Reviews_Raw` (`REV001`–`REV100`) via compliant manual/browser export across `Fixderma Salyzap 2% SA Spray`, `The Love Co Bacne Warrior`, `The Derma Co 1% SA Lotion`, `Minimalist SA+LHA Body Wash`, `Be Bodywise 1% SA Body Wash`, and `Chemist at Play`.
2. **Missing Star Ratings (`8/11` SKUs):** Capture marketplace star ratings for all 4 washes, `Minimalist HOCl Spray`, `Minimalist Niacinamide Lotion`, `The Derma Co`, and `Paula's Choice`.
3. **Execute Automated + Manual Audit Loop:** Once `Customer_Reviews_Raw` is populated, re-run [03_Customer_Review_Analysis.ipynb](file:///d:/p/GTM/03_Customer_Review_Analysis.ipynb) to populate VADER sentiment, 8-topic counts, TF-IDF bigrams, and the **20-review stratified validation sample** in `Customer_Review_Analysis.xlsx!Manual_Validation_Sample` (`>= 80%` human-vs-VADER agreement threshold recommended before reporting final sentiment shares).
