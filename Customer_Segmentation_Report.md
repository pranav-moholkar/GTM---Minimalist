# Minimalist Body Clarifying Spray (100 ml) — Customer Survey & Segmentation Report

**Project:** Minimalist D2C Go-to-Market (GTM) Analytics — Proposed 100 ml Body Clarifying Spray (India)  
**Primary Source Workbook:** [Cleaned_GTM_Dataset.xlsx](file:///d:/p/GTM/Cleaned_GTM_Dataset.xlsx) (SHA-256: `49c869b10b011cbd20e931c0775caf139e0de975c0c901fadd729560d4a612d9`, unmodified)  
**Analysis Notebook & Workbook:** [04_Customer_Survey_Analysis.ipynb](file:///d:/p/GTM/04_Customer_Survey_Analysis.ipynb) | [Customer_Survey_Analysis.xlsx](file:///d:/p/GTM/Customer_Survey_Analysis.xlsx)  
**Status Banner:** **PRIMARY SURVEY DATA PENDING (`0 / 420` RESPONSES COLLECTED)** — Zero synthetic responses or fabricated customer personas have been generated.

---

## Executive Summary

An audit of `Survey_Raw` in [Cleaned_GTM_Dataset.xlsx](file:///d:/p/GTM/Cleaned_GTM_Dataset.xlsx) confirms that the primary consumer survey instrument (`420` pre-seeded respondent slots `SUR001`–`SUR420` across `14` columns) contains **`0` collected responses (`0.0%` completeness)** across all 12 demographic, behavioral, product-preference, and monadic price-choice measurement fields. Consequently:

1. **No Customer Demographics, Routine Frequencies, or Empirical Personas Can Be Claimed Yet:** In strict adherence to data-integrity rules, all respondent distributions, SciPy Chi-square cross-tabulations, and the three required `K-Means` (`K = 3`) customer personas remain **Pending Primary Survey Data** inside [Customer_Survey_Analysis.xlsx](file:///d:/p/GTM/Customer_Survey_Analysis.xlsx) (`Persona_Framework_Pending`).
2. **Three Schema Gaps Need Pre-Fielding Remediation:** `Survey_Raw` currently omits `Occupation`, explicit `Texture_Preference`, and explicit `Purchase_Motivation` columns (`NOT IN SCHEMA`), even though these attributes are required to link user profiles to daily sweat/commute triggers and mist vs. sticky-lotion rejection pain points.
3. **Secondary Benchmarks Show Credibility Outweighs Influencer Hype:** Secondary Indian skincare buyer benchmarks (`Consumer_Driver_Benchmarks`, tagged `Partially Verified` with undisclosed sample sizes `n = N/A`) indicate high reliance on **verified buyer reviews** (`100%` qualitative shopper benchmark `BEN_S1` / `SRC023`), **dermatologist advice** (`56%` Derm-Led `SRC022`; `36%` Hercules `SRC023`), **brand reputation/trust** (`55%` / `44%`), and **proven clinical results** (`45%`), whereas direct **"bought because of influencer"** attribution is low (`2%` Derm-Led; `8%` Hercules) despite `40%–54%` top-of-funnel social discovery.
4. **Statistical Power Constrains Monadic Sub-Group Splits:** At the planned target of `n = 420` (`n = 140` per price cell: `₹499`, `₹549`, `₹599`), the worst-case 95% CI margin of error is `±4.8 pp` overall and `±8.3 pp` per cell, yielding an ~80%-power minimum detectable difference (MDE) of **`16.7 pp`** between two price cells. Any attention-check attrition (`10%–15%`) drops usable `n` (`378` or `357`) below Cochran's `385` benchmark (`±5.0%` at 95% CI).

---

## 1. Survey Structure & Completeness Audit

### 1.1 Schema & Field Completeness (`Survey_Raw`)

Inspection of `Survey_Raw` (`shape: (420, 14)`) in [Cleaned_GTM_Dataset.xlsx](file:///d:/p/GTM/Cleaned_GTM_Dataset.xlsx) identified `2` pre-seeded metadata columns (`Respondent_ID` `SUR001`–`SUR420` and `Data_Status`, each `420/420` populated) and **`12` measurement columns with `0/420` valid entries (`100.0%` missing / pending fieldwork)**.

| Field Category | Column in `Survey_Raw` | Non-Null Count | Completeness | Status / Role in Pipeline |
| :--- | :--- | :---: | :---: | :--- |
| Survey Tracking | `Respondent_ID` | `420 / 420` | `100.0%` | Pre-seeded IDs (`SUR001`–`SUR420`) |
| Status Flag | `Data_Status` | `420 / 420` | `100.0%` | Tracks placeholder vs. validated status |
| Demographics | `Age_Band` | `0 / 420` | `0.0%` | Pending; persona & Chi-square grouping |
| Demographics | `City_Tier` | `0 / 420` | `0.0%` | Pending; Tier-1 vs. Tier-2/3 geographic split |
| Demographics | *`Occupation`* | `N/A` | `NOT IN SCHEMA` | **Schema gap** — add before survey launch |
| Skin Concern | `Primary_Concern` | `0 / 420` | `0.0%` | Pending; back acne vs. KP/body marks triage |
| Behavior | `Current_Routine` | `0 / 420` | `0.0%` | Pending; wash-off vs. lotion vs. none |
| Behavior | `Purchase_Freq_Days` | `0 / 420` | `0.0%` | Pending; replenishment cadence for LTV/CRM |
| Monadic Pricing | `Price_Cell_Exposed_INR` | `0 / 420` | `0.0%` | Pending; randomized `499` / `549` / `599` cell |
| Monadic Choice | `Selected_Minimalist` | `0 / 420` | `0.0%` | Pending; binary/choice outcome vs. alternatives |
| Product Pref. | `Q10_Actuator_Preference` | `0 / 420` | `0.0%` | Added in cleaning; 360° inverted vs. standard pump |
| Product Pref. | `Q11_Active_Awareness` | `0 / 420` | `0.0%` | Added in cleaning; SA / AHA / BHA familiarity |
| Channel Pref. | `Q12_Channel_Preference` | `0 / 420` | `0.0%` | Added in cleaning; D2C vs. Nykaa/Amazon/Blinkit |
| Product Pref. | *`Texture_Preference`* | `N/A` | `NOT IN SCHEMA` | **Schema gap** — captures quick-dry mist vs. lotion |
| Motivation | *`Purchase_Motivation`* | `N/A` | `NOT IN SCHEMA` | **Schema gap** — explicit conversion trigger missing |
| Data Hygiene | `Attention_Check_Pass` | `0 / 420` | `0.0%` | Pending; binary screen before analysis |
| Timestamp | `Response_Date` | `0 / 420` | `0.0%` | Pending; fieldwork velocity & wave check |

Visual evidence of survey readiness, power curves, and the missing schema attributes is provided in [01_survey_readiness_and_power_analysis.png](file:///d:/p/GTM/Customer_Insights_Charts/01_survey_readiness_and_power_analysis.png) and [04_segmentation_pipeline_and_missing_schema.png](file:///d:/p/GTM/Customer_Insights_Charts/04_segmentation_pipeline_and_missing_schema.png).

---

## 2. Demographic, Behavioral & Product-Preference Analysis Plan

Because primary fieldwork is at `0 / 420`, [04_Customer_Survey_Analysis.ipynb](file:///d:/p/GTM/04_Customer_Survey_Analysis.ipynb) implements a **strictly guarded execution pipeline** rather than placeholder output:

1. **Completeness & Quality Gate:** Records failing `Attention_Check_Pass == True`, containing missing `Price_Cell_Exposed_INR` or `Selected_Minimalist`, or stamped outside the active fieldwork window are excluded and logged prior to modeling.
2. **Demographic & Behavioral Profiling (Pending Data):** Frequency tables with 95% Wilson score confidence intervals will summarize `Age_Band`, `City_Tier`, `Primary_Concern`, `Current_Routine`, `Purchase_Freq_Days`, `Q10_Actuator_Preference`, `Q11_Active_Awareness`, and `Q12_Channel_Preference`.
3. **Cross-Tabulation & Independence Testing (`SciPy`):** Guarded `scipy.stats.chi2_contingency` tests examine associations between `(City_Tier, Age_Band, Primary_Concern, Current_Routine)` and `(Selected_Minimalist, Q10_Actuator_Preference, Q12_Channel_Preference)`. Statistical significance (`alpha = 0.05`) is withheld whenever `n < 20` or expected contingency cell counts violate Chi-square assumptions (triggering Fisher's exact fallback where applicable).

---

## 3. Secondary Consumer Driver Analysis (India Skincare Benchmarks)

While primary spray survey responses are pending, `Consumer_Driver_Benchmarks` in [Cleaned_GTM_Dataset.xlsx](file:///d:/p/GTM/Cleaned_GTM_Dataset.xlsx) captures six secondary Indian beauty/skincare purchase and discovery metrics (`BEN_S1`–`BEN_S6`), shown in [02_secondary_consumer_drivers_comparison.png](file:///d:/p/GTM/Customer_Insights_Charts/02_secondary_consumer_drivers_comparison.png):

| Benchmark ID | Consumer Purchase / Discovery Driver | Derm-Led Skincare Benchmark | Hercules / Qualitative Shopper Benchmark | Source & Verification Status | Analytical Interpretation |
| :--- | :--- | :---: | :---: | :--- | :--- |
| `BEN_S1` | Checked Verified Buyer Reviews | `N/A` | `100%` | `SRC023` (`Partially Verified`) | Qualitative/shopper study: reviews act as a universal pre-purchase trust gate; `n` not disclosed. |
| `BEN_S2` | Dermatologist Advice | `56%` | `36%` | `SRC022` / `SRC023` (`Partially Verified`) | Strongest quantitative trust signal for clinical/active-led body care. |
| `BEN_S3` | Brand Reputation / Trust | `55%` | `44%` | `SRC022` / `SRC023` (`Partially Verified`) | High brand equity transfer opportunity for Minimalist's existing skincare user base. |
| `BEN_S4` | Discover via Social & Creators | `54%` | `40%` | `SRC022` / `SRC023` (`Partially Verified`) | **Discovery / awareness metric only** — does not equate to direct checkout conversion. |
| `BEN_S5` | Proven Clinical Results | `45%` | `N/A` | `SRC022` (`Partially Verified`) | Supports disclosing % active levels and pH/efficacy proof on PDP & packaging. |
| `BEN_S6` | Bought Because of Influencer | `2%` | `8%` | `SRC022` / `SRC023` (`Partially Verified`) | Confirms wide gap between creator top-of-funnel discovery (`40%–54%`) and direct attribution (`2%–8%`). |

**Key Limitation:** Both underlying secondary sources (`SRC022`, `SRC023`) are classified as **`Partially Verified`** in the cleaned workbook because sample sizes (`n`), exact fielding dates, and respondent screening criteria were not published in the extracted records. Therefore, these proportions provide directional positioning hypotheses (clinical proof + review seeding over pure influencer spend) rather than predictive weights for a body-acne spray.

---

## 4. Statistical Power, Margin of Error & Attrition Sensitivity

The notebook evaluated worst-case (`p = 0.50`) 95% confidence-interval precision and two-proportion comparison power (`alpha = 0.05`, `80%` power) across four sample scenarios in `Statistical_Power_&_MoE` of [Customer_Survey_Analysis.xlsx](file:///d:/p/GTM/Customer_Survey_Analysis.xlsx):

| Scenario | Valid Overall `n` | Per-Cell `n` (`A/B/C`) | Overall 95% CI MoE | Per-Cell 95% CI MoE | 80%-Power Two-Cell MDE (`pp`) | Assessment |
| :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| Overall Target (Cochran `n = 385`) | `385` | `N/A` | `±5.0%` (`0.0499`) | `N/A` | `N/A` | Adequate only for pooled overall estimates, not per-cell tests. |
| Fielded Target (`n = 420`, `0%` attrition) | `420` | `140` | `±4.8%` (`0.0478`) | `±8.3%` (`0.0828`) | `16.7 pp` (`0.1674`) | Meets Cochran overall, but individual cells carry wide `±8.3 pp` CI. |
| Fielded w/ `10%` Attention-Check Fail | `378` | `126` | `±5.0%` (`0.0504`) | `±8.7%` (`0.0873`) | `17.7 pp` (`0.1765`) | Falls marginally below Cochran `385`; cross-tabs become sparse. |
| Fielded w/ `15%` Attention-Check Fail | `357` | `119` | `±5.2%` (`0.0519`) | `±9.0%` (`0.0898`) | `18.2 pp` (`0.1816`) | Below Cochran threshold; recommend fielding **`n >= 495–525`** gross completes. |
| **Current Observed Populated Data** | **`0`** | **`0`** | **`N/A`** | **`N/A`** | **`N/A`** | **Pending primary survey execution.** |

**Implication for Segmentation:** Even at full `n = 420` with zero attrition, slicing the dataset into `3` behavioral segments across `3` price cells yields ~`47` respondents per segment-price sub-cell (depending on cluster sizes), pushing sub-cell 95% MoE beyond `±14 pp`. Over-recruiting gross panel completes by `15%–20%` (`~495–525` targeted completes) before removing attention-check failures is strongly recommended.

---

## 5. Customer Segmentation & Three Customer Personas (Pending Data)

### 5.1 Automated Segmentation Pipeline (`Scikit-learn KMeans`, `K = 3`)

Once valid attention-checked responses reach sufficient coverage in `Survey_Raw`, [04_Customer_Survey_Analysis.ipynb](file:///d:/p/GTM/04_Customer_Survey_Analysis.ipynb) runs a standardized segmentation pipeline (`StandardScaler` + one-hot / ordinal encoding -> `KMeans(n_clusters=3, random_state=42, n_init=20)` + Silhouette validation):

- **Clustering Input Variables:** `Age_Band`, `City_Tier`, `Primary_Concern`, `Current_Routine`, `Purchase_Freq_Days`, `Q10_Actuator_Preference`, `Q11_Active_Awareness`, `Q12_Channel_Preference`.
- **Post-Hoc Commercial Profiling (Held Out from Clustering Inputs to Prevent Target Leakage):** `Price_Cell_Exposed_INR`, `Selected_Minimalist` (`Yes/No` choice share by cluster), and implied annual reorder volume (`365 / Purchase_Freq_Days`).

### 5.2 Three Customer Personas — Strict Non-Fabrication Table

To preserve analytical integrity, **no demographic profiles, income tiers, psychographics, or segment shares have been invented**. Below is the verified schema readiness table exported to `Persona_Framework_Pending`:

| Persona Slot | Current Status | Empirical Profiling Basis Once Survey Completes | Recommended Pre-Fielding Schema Fix |
| :--- | :--- | :--- | :--- |
| **Persona 1 (Cluster 0)** | **Pending Primary Survey Data** | Modal `Age_Band`, `City_Tier`, `Primary_Concern`, `Current_Routine`, median `Purchase_Freq_Days`, actuator/active/channel shares (`Q10–Q12`), and monadic choice share across `₹499`/`₹549`/`₹599`. | Add `Occupation` + `Texture_Preference` + `Purchase_Motivation` before launch. |
| **Persona 2 (Cluster 1)** | **Pending Primary Survey Data** | Modal demographic, concern, routine, replenishment cadence, `Q10–Q12` preferences, and price sensitivity vs. Cluster 0. | Add `Occupation` + `Texture_Preference` + `Purchase_Motivation` before launch. |
| **Persona 3 (Cluster 2)** | **Pending Primary Survey Data** | Modal demographic, concern, routine, replenishment cadence, `Q10–Q12` preferences, and price sensitivity vs. Clusters 0–1. | Add `Occupation` + `Texture_Preference` + `Purchase_Motivation` before launch. |

---

## 6. Sampling Bias, Methodological Risks & Limitations

1. **Zero Primary Observations (`0 / 420`):** No empirical conclusions can yet be drawn about customer age splits, Tier-1 vs. Tier-2/3 mix, current body-wash/lotion usage, or actual segment boundaries.
2. **Online Panel & Urban Skew Risk:** Recruiting digitally active survey respondents over-indexes Tier-1 metro e-commerce buyers relative to broader Indian personal-care shoppers, potentially inflating `Q11_Active_Awareness` (salicylic/glycolic familiarity) and understating price resistance outside metros.
3. **Hypothetical / Stated-Choice Bias:** Survey respondents selecting a proposed SKU in a hypothetical monadic prompt routinely overstate purchase intent relative to real checkout conversion under `43.0%` India COD mix and shipping friction. Stated survey WTP **must not** be treated as real conversion without behavioral validation.
4. **Missing Questionnaire Constructs:** Without adding `Occupation`, `Texture_Preference`, and `Purchase_Motivation` to `Survey_Raw`, post-hoc personas risk missing functional triggers (e.g., humid commute/gym sweat, sticky lotion frustration, bottle spray angle convenience).
5. **Secondary Benchmark Limitations:** `Consumer_Driver_Benchmarks` (`BEN_S1`–`BEN_S6`) carry `Partially Verified` flags and lack reported sample sizes (`n`), making formal hypothesis tests against secondary percentages invalid.

---

## 7. Pre-Fielding Action Checklist

1. **Expand `Survey_Raw` Schema Before Launch:** Add `Occupation`, `Texture_Preference`, and `Purchase_Motivation` columns so all prompt-mandated behavioral & persona dimensions are captured cleanly.
2. **Increase Gross Fielding Target to `~500` Respondents:** Buffers against `10%–15%` attention-check exclusions (`Attention_Check_Pass`) so net valid completes remain above Cochran's `385` floor (`>= 140` valid responses per monadic cell).
3. **Populate Cleaned `Survey_Raw` and Re-Run [04_Customer_Survey_Analysis.ipynb](file:///d:/p/GTM/04_Customer_Survey_Analysis.ipynb):** The guarded notebook automatically activates Chi-square cross-tabs, Wilson 95% confidence intervals, `K = 3` K-Means persona clustering, and refreshed exports into [Customer_Survey_Analysis.xlsx](file:///d:/p/GTM/Customer_Survey_Analysis.xlsx).
