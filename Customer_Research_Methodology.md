# Customer Research & Persona Validation Methodology (`Phase 4 — DEFERRED`)

**Execution Status:** **`DEFERRED TO FUTURE VALIDATION PHASE`** (`0 / 500` gross survey responses; `0 / 100` buyer review texts).  
**No-Fabrication Guarantee:** Zero synthetic respondents, fabricated quotes, or empirically claimed personas exist anywhere in this project.

---

## 1. Gross vs. Valid Completes & Sample-Size Justification
- **Gross Fielding Target (`n = 500`):** Required upfront submissions before quality cleaning.
- **Valid Completes Floor (`n >= 385`):** Submissions meeting ALL four criteria: `(1) consent_given == True`, `(2) attention_check_pass == True`, `(3) zero missing values on Q1–Q21`, and `(4) completion time >= 60 seconds`. At `p = 0.50` (95% CI), `n = 385` yields `±5.0 pp` overall Margin of Error; dividing `n = 420–450` valid evenly across `Cell A ₹499`, `Cell B ₹549`, and `Cell C ₹599` yields `140–150` per arm (`±8.0–8.3 pp` cell MoE).
- **Sampling Limitations Disclosure:** Digital panel/social recruitment produces a **non-probability convenience sample** likely over-representing urban Tier-1 e-commerce buyers (`<= 35` years) relative to offline Indian mass-market households (`43%` COD mix). **Results will NOT be claimed as nationally representative** of all Indian consumers and must be accompanied by stratified weights and `Cell C >= 0.85 * Cell A` conservatism.

---

## 2. Manual Browser Capture Protocol for Genuine Reviews (`0 / 100` Deferred)
Automated scraping of `Nykaa`, `Myntra`, `Minimalist D2C`, `The Derma Co`, and `Tira Beauty` returned anti-bot blocks (`>100 CDN headers`, `HTTP 403/429/502`). When resumed manually in browser, analysts must copy verbatim buyer text (minimum `100` reviews balanced across Fixderma Spray, The Love Co Spray, Minimalist Wash/HOCl Spray/Lotion, Be Bodywise Wash, Chemist at Play Washes, The Derma Co Lotion, Paula's Choice BHA) into [Review_Collection_Template.csv](file:///d:/p/GTM/Review_Collection_Template.csv) capturing all 8 required attributes without paraphrasing or inventing sentiment.

---

## 3. Hypothesis Personas (`HYPOTHESIS-BASED`) vs. Future Clustering Protocol
- **Current Persona State (`Customer_Survey_Analysis.xlsx!Persona_Framework_Pending`):** The existing project establishes **`3` K-Means Hypothesis Persona Slots (`Persona 1–3`)** alongside `6` secondary driver metrics (`BEN_S1–S6`). **All persona definitions remain strictly labelled `HYPOTHESIS-BASED (NOT VALIDATED)` (`0 / 500` valid survey data).**
- **Post-Collection Clustering & Validation Protocol (`Customer_Research_Analysis.ipynb`):**
  1. **Cleaning & Encoding:** Strip failed `attention_check_pass`, one-hot/ordinal encode behavior & preference features (`age_group`, `city_tier`, `occupation`, `back_acne_experience`, `texture_preference`, `purchase_motivation`, `product_format_preference`, `purchase_frequency`, `preferred_purchase_channel`), holding out `monadic_price_cell_inr` and `willingness_to_pay` to avoid price-leakage bias.
  2. **Cluster Evaluation (`K = 3` vs. `K = 2, 4, 5`):** Compare Silhouette Score (`>= 0.25` threshold), Calinski-Harabasz index, minimum cluster size (`>= 10%` of valid `n`), and bootstrap Adjusted Rand Index (`ARI >= 0.70` across `20` subsamples) before accepting `K = 3` or shifting `K`.
  3. **Triangulation:** Cross-check survey `main_purchase_barriers` & `texture_preference` against VADER sentiment & 8-topic NLP themes from genuine collected reviews (`Review_Collection_Template.csv`).
