# Survey Data Dictionary (`Phase 4 — DEFERRED FIELDWORK`)

**Linked Questionnaire:** [Customer_Survey_Questionnaire.md](file:///d:/p/GTM/Customer_Survey_Questionnaire.md)  
**Template CSV:** [Survey_Raw_Template.csv](file:///d:/p/GTM/Survey_Raw_Template.csv) (`0 / 500` gross rows collected today)

| Column Name | Data Type | Required? | Valid Values / Constraints | Analytical Role |
| :--- | :--- | :---: | :--- | :--- |
| `respondent_id` | `string` | Yes | Pattern `SUR_001`..`SUR_500+` | Primary key |
| `submission_date` | `date` | Yes | ISO `YYYY-MM-DD` | Wave / velocity tracking |
| `consent_given` | `boolean` | Yes | `True` / `False` | Gate: terminate & exclude `False` |
| `age_group` | `enum` | Yes | `18-24`, `25-34`, `35-44`, `45+` | Demographics & Chi-square cross-tab |
| `gender` | `enum` | Optional | `Female`, `Male`, `Non-binary`, `Prefer not to say` | Optional demographic balance check |
| `city_tier` | `enum` | Yes | `Metro/Tier-1`, `Tier-2`, `Tier-3/Smaller` | Geographic demand skew check |
| `occupation` | `enum` | Yes | `Student`, `Corporate/Tech`, `Healthcare/Field`, `Creator/Homemaker`, `Entrepreneur/Other` | Sweat/commute lifestyle proxy |
| `skin_type` | `enum` | Yes | `Oily`, `Dry`, `Combination`, `Sensitive`, `Normal`, `Not sure` | Skin tolerability & barrier need |
| `body_acne_experience` | `enum` | Yes | `Frequent`, `Occasional`, `Rarely`, `Never` | SAM incidence cross-check |
| `back_acne_experience` | `enum` | Yes | `Frequent`, `Occasional`, `Rarely`, `Never` | Target zone severity |
| `body_bumps_rough_texture` | `enum` | Yes | `Frequent`, `Occasional`, `Rarely`, `Never` | KP / strawberry legs prevalence |
| `current_skincare_products` | `string` | Yes | Pipe-delimited multi-select (`Brand1|Brand2`) | Competitive overlap & switcher base |
| `current_body_care_routine` | `enum` | Yes | `None`, `Soap Only`, `SA Body Wash`, `Exfoliating Lotion`, `Body Spray`, `Scrub/Loofah` | Substitution mapping (`70.5x` wash habit) |
| `salicylic_acid_awareness` | `enum` | Yes | `Face+Body User`, `Face Only`, `Aware Non-User`, `Unaware` | Education gap |
| `previous_active_body_use` | `enum` | Yes | `Leave-On Spray`, `Leave-On Lotion/Serum`, `Wash-Off Only`, `None` | Leave-on adoption friction |
| `texture_preference` | `enum` | Yes | `Watery Quick-Dry Mist`, `Weightless Gel Serum`, `Light Lotion`, `Rich Cream`, `No Preference` | `HYP001` R&D validation (`Sticky` barrier) |
| `purchase_motivation` | `enum` | Yes | `Clear Back/Chest Acne`, `Smooth Strawberry Skin`, `Hands-Free Back Reach`, `Workout Sweat Prevention`, `Derm Advice` | Core ad-hook selection |
| `product_format_preference` | `enum` | Yes | `360 Inverted Mist`, `Rinse-Off Wash`, `Leave-On Lotion`, `Wash+Spray Duo Kit` | Solo vs `PRC003 ₹749 Duo` share |
| `purchase_frequency` | `enum` | Yes | `30 Days`, `45-60 Days`, `90 Days`, `180+ Days`, `One-Time Trial` | 12M LTV repeat multiplier check |
| `current_spending` | `enum` | Yes | `<299`, `300-449`, `450-599`, `600-899`, `900+` | Anchoring price sensitivity |
| `monadic_price_cell_inr` | `integer` | Yes | `499`, `549`, `599` (randomized balanced 1/3 each) | Monadic price-sensitivity experiment |
| `willingness_to_pay` | `string` | Yes | Numeric INR (`499`, `549`, `599`, `749_Duo`) or band | Price-cell conversion curve |
| `preferred_purchase_channel` | `enum` | Yes | `Minimalist D2C`, `Nykaa`, `Amazon`, `Quick Commerce`, `Pharmacy/Tira/Myntra` | Channel mix weighting |
| `main_purchase_barriers` | `enum` | Yes | `Price/ml vs Wash`, `Sticky/Staining Fear`, `Nozzle Clogging Fear`, `Lack Reviews`, `Prefer Rx` | Objection handling |
| `purchase_intent` | `integer/enum` | Yes | `1` (Unlikely) .. `5` (Definitely Buy) | Top-2-box purchase intent |
| `attention_check_pass` | `boolean` | Yes | `True` / `False` | Quality screen (`valid_complete = consent & attention_check_pass & complete`) |
| `additional_comments` | `string` | Optional | Free text (`<= 500` chars; PII scrubbed) | VADER / topic NLP cross-check |
| `data_status` | `enum` | Yes | `Deferred - Awaiting Primary Data` \| `Valid Complete` \| `Excluded Fail` | Governance tag |
