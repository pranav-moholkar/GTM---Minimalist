# Google Trends Validation Report (`Phase 1` Closure)

**Date:** `2026-12-05`  
**Status:** **`AWAITING PRIMARY DATA (HTTP 429 API BLOCK)`** — **`0 / 12` empirical keyword rows populated (`100% N/A` retained)**  
**Cleaned Output:** [Google_Trends_Cleaned.csv](file:///d:/p/GTM/Google_Trends_Cleaned.csv)  
**Raw Drop Folder:** `D:\p\GTM\Google_Trends_Raw\` ([README_EXPORT_GUIDE.md](file:///d:/p/GTM/Google_Trends_Raw/README_EXPORT_GUIDE.md))  
**Validator Script:** [validate_and_import_trends.py](file:///d:/p/GTM/validate_and_import_trends.py)  

---

## 1. Root-Cause Diagnosis of `HTTP 429` Failure
1. **Workbook Audit:** `Cleaned_GTM_Dataset.xlsx!Google_Trends_Raw` contains `4` empty keyword slots (`GTR001`–`GTR004`) with blank `Month_YYYY_MM` and `Search_Interest_0_100`.
2. **Live Endpoint Re-Check (`2026-12-05`):** Requesting Google Trends JSON exploration endpoint (`/trends/api/explore?...&geo=IN&time=today+5-y`) returned **`HTTP 429 Too Many Requests`**, while the UI route (`/trends/explore`) serves a client-rendered JavaScript shell requiring manual browser interaction.
3. **Rate-Limit Discipline:** Automated retry loops or scraping workarounds were halted immediately to prevent IP throttling and avoid bypassing anti-bot rate limits.

---

## 2. Implemented Manual Workflow & Validation Architecture
- **12 Supported Keywords (`GTR001–GTR012`):** Covers all **`9` prompt keywords** (`body acne`, `back acne`, `salicylic acid body wash`, `body acne spray`, `strawberry legs`, `body exfoliation`, `keratosis pilaris`, `body bumps`, `ingrown hair`) plus the `3` legacy workbook phrases (`back acne spray`, `salicylic acid body lotion`, `bacne treatment India`), unified across `3` comparison batches using **`salicylic acid body wash`** as shared `0–100` anchor.
- **Required Export Settings:** `Geography = India` (`geo=IN`), `Period = Past 5 years`, `Search Type = Web Search`, `Category = Beauty & Fitness` (primary, `cat=44`; optional `All categories` sensitivity check), supporting both `multiTimeline.csv` and `geoMap.csv`.
- **7 Enforced Validation Rules (`VAL01–VAL07`):**

| Rule | Validation Target | Enforcement Behavior |
| :---: | :--- | :--- |
| **`VAL01`** | Missing or malformed ISO dates | Rejects blank/non-ISO dates (except `ALL_PERIODS_5Y` on static Geo rows) |
| **`VAL02`** | Duplicate records | Flags/deduplicates identical `(keyword, date, geography, category, search_type)` keys; errors on conflicting indices |
| **`VAL03`** | Inconsistent geography | Normalizes `'IN'` -> `'India'` and bare states -> `'India - <State>'`; flags unrecognized geos |
| **`VAL04`** | Invalid interest indices | Enforces `0–100` numeric bounds (`<1` flagged at `0.5` with `is_less_than_one=True`); blocks volume conversion |
| **`VAL05`** | Missing keywords & provenance | Rejects empty `keyword`; checks `GTR001–012`, `trends.google.com` `source_url`, & ISO `extraction_date` |
| **`VAL06`** | Inconsistent date ranges | Flags if `Batch 1`, `Batch 2`, and `Batch 3` time-series files cover different date windows |
| **`VAL07`** | CSV encoding anomalies | Handles `UTF-8-SIG` cleanly and warns on `UTF-16` / `latin-1` fallbacks |

---

## 3. Execution Result on Current Workspace
Running `validate_and_import_trends.py --raw-dir "D:\p\GTM\Google_Trends_Raw" --out-csv "D:\p\GTM\Google_Trends_Cleaned.csv"` reports `verified_row_count: 0`, `data_state: "unavailable"`, preserving **`N/A`** across all `12` keywords in [Google_Trends_Cleaned.csv](file:///d:/p/GTM/Google_Trends_Cleaned.csv).
