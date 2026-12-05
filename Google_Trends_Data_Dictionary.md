# Google Trends Data Dictionary & Manual CSV Ingestion Protocol

**Project:** Minimalist 100 ml Body Clarifying Spray (2% Salicylic Acid) — D2C GTM Analytics  
**Status:** **UNAVAILABLE / PENDING MANUAL CSV IMPORT (`0` verified empirical rows)**  
**Source Registry Reference:** `SRC021` (`https://trends.google.com/trends/`) | Legacy Workbook Sheet: `Cleaned_GTM_Dataset.xlsx!Google_Trends_Raw`  

---

## 1. Documentation of Automated `HTTP 429` Failure (`Google_Trends_Raw` Audit)

| Audit Field | Observed Finding |
| :--- | :--- |
| **Existing Workbook State** | `Cleaned_GTM_Dataset.xlsx!Google_Trends_Raw` contains `4` placeholder rows (`GTR001` `back acne spray`, `GTR002` `salicylic acid body lotion`, `GTR003` `salicylic acid body wash`, `GTR004` `bacne treatment India`) with `Month_YYYY_MM = Blank`, `Search_Interest_0_100 = Blank`, `Data_Status = Pending Primary Data`, `Verification_Status = Pending Primary`. |
| **Programmatic Pull Result (Re-verified `2026-12-05`)** | Direct HTTP request to Google Trends API endpoint (`https://trends.google.com/trends/api/explore?...&geo=IN&time=today+5-y`) returned **`HTTP 429 Too Many Requests`** (`<title>Error`); the web page route `/trends/explore` returns only a client-rendered JavaScript shell (`HTTP 200`) requiring an interactive browser session. |
| **Data Integrity Rule** | No synthetic scores, interpolated trends, seasonal multipliers, regional shares, or search volume estimates have been generated. All keyword rows remain strictly **`N/A` (`Unavailable Data`)** until valid official Google Trends CSV exports are supplied. |

---

## 2. Complete Supported Keyword Registry (`12` Tracked Terms = `9` Required + `3` Legacy Workbook)

To preserve existing research continuity while fully supporting all `9` new search terms requested for Phase 7 gap resolution, the workflow assigns `salicylic acid body wash` (`GTR003`) as the **shared cross-batch anchor** across Google Trends' maximum `5`-keyword comparison cap:

| Keyword ID | Search Term (`keyword`) | Origin / Legacy Link | Category Intent | Comparison Batch | Role in Workflow |
| :--- | :--- | :--- | :--- | :---: | :--- |
| `GTR003` | **`salicylic acid body wash`** | Legacy `GTR003` + Required Term #3 | Active Wash Benchmark | **ALL (`Batch 1, 2, 3`)** | **Anchor Keyword** (`relative normalization bridge`) |
| `GTR005` | **`body acne`** | Newly Required Term #1 | Broad Concern | `Batch 1` | Broad body-acne problem demand |
| `GTR006` | **`back acne`** | Newly Required Term #2 | Specific Zone Concern | `Batch 1` | Dorsal ("bacne") concern demand |
| `GTR007` | **`body acne spray`** | Newly Required Term #4 | Format-Specific Active | `Batch 1` | Direct spray-format category demand |
| `GTR001` | `back acne spray` | Legacy Workbook `GTR001` *(Preserved)* | Format-Specific Active | `Batch 1` | Zone + spray long-tail check |
| `GTR008` | **`strawberry legs`** | Newly Required Term #5 | Adjacent Keratosis/Texture | `Batch 2` | Consumer colloquial term for KP |
| `GTR009` | **`body exfoliation`** | Newly Required Term #6 | Routine Mechanism | `Batch 2` | Exfoliation habit demand |
| `GTR010` | **`keratosis pilaris`** | Newly Required Term #7 | Clinical Condition (`CLN002`) | `Batch 2` | Clinical KP concern (`29.2%` derm cue) |
| `GTR002` | `salicylic acid body lotion` | Legacy Workbook `GTR002` *(Preserved)* | Leave-On Lotion Peer | `Batch 2` | Competing leave-on format |
| `GTR011` | **`body bumps`** | Newly Required Term #8 | Symptom / Texture | `Batch 3` | Vernacular bumpy-skin query |
| `GTR012` | **`ingrown hair`** | Newly Required Term #9 | Post-Removal / Follicle | `Batch 3` | Adjacent bumpy/folliculitis concern |
| `GTR004` | `bacne treatment India` | Legacy Workbook `GTR004` *(Preserved)* | Treatment Intent | `Batch 3` | Treatment-seeking commercial intent |

---

## 3. Formal Data Dictionary (All 8 Required Fields + Governance Columns)

| Column Name | Type | Nullable? | Allowed Format / Controlled Vocabulary | Definition & Epistemic Rule |
| :--- | :--- | :---: | :--- | :--- |
| **`keyword`** | `string` | No (`PK`) | Exact lowercase trimmed search string from `GTR001–GTR012` | Exact Google Trends query term as entered in the Trends explorer box (no quotes unless exported verbatim). |
| **`date`** | `string` | Conditional* | ISO `YYYY-MM-DD` (weekly/daily) or `YYYY-MM` (monthly `multiTimeline.csv`); **`ALL_PERIODS_5Y`** ONLY for static regional `geoMap.csv` summary rows | Period timestamp of observation. *Missing dates fail automated validation unless explicitly flagged as `ALL_PERIODS_5Y` on Geo rows.* |
| **`geography`** | `string` | No (`PK`) | Normalized ISO/Country or State: `'India'` (`IN`) or `'India - <Canonical State/UT>'` (e.g., `'India - Maharashtra'`) | Geography scope of the query. Raw abbreviations (`'IN'`, `'in'`, `'Maharashtra'`) are canonicalized and inconsistent labels flagged. |
| **`interest_index`** | `number` | Nullable (`N/A` if Unavailable) | Decimal / Integer **`0.0` to `100.0`** (with optional `is_less_than_one = True` flag if raw export reads `<1`, parsed numerically only for flagging—never treated as exact `0` search count) | **RELATIVE INDEX ONLY (`0–100`).** Represents search interest relative to the highest point on the chart for the given `(batch, geography, timeframe, category, search_type)`. **NEVER interpret or multiply into absolute monthly search volume.** |
| **`category`** | `string` | No (`PK`) | Standard Google Trends Category string: `'All categories'` (`0`) or `'Beauty & Fitness'` (`44`) or `'Health'` (`45`) | Trends topical filter active at export time. Switching categories changes the `100` denominator. |
| **`search_type`** | `string` | No (`PK`) | Enum: `'Web Search'`, `'Google Shopping'`, `'YouTube Search'`, `'Image Search'`, `'News Search'` | Google property queried. Priority order for GTM demand: `Web Search` + `Google Shopping` / `YouTube Search`. |
| **`source_url`** | `string` | No | Valid `https://trends.google.com/trends/explore?...` URL capturing exact query parameters | Traceable export URL pasted directly from browser address bar during CSV download. |
| **`extraction_date`** | `date` | No (when imported) | ISO `YYYY-MM-DD` (`Blank` / `N/A` when status = `Unavailable Data`) | Calendar date on which the analyst downloaded the official Google Trends CSV files. |
| *`data_state`* | `enum` | No | `'verified_imported'` \| `'unavailable'` \| `'illustrative'` | Enforces 3-tier UI separation so imported actuals (`verified_imported`) never mix with `N/A` placeholders (`unavailable`) or framework guides (`illustrative`). |
| *`batch_id`* | `string` | Conditional | `'Batch_1_Acne_Spray'` \| `'Batch_2_KP_Lotion'` \| `'Batch_3_Texture_Intent'` | Tracks which 5-term comparison denominator scaled `interest_index`, preventing invalid cross-batch comparisons without anchor rescaling (`salicylic acid body wash`). |

---

## 4. Relative Index vs. Absolute Search Volume Policy

1. **Strict Non-Conversion Rule:** A `interest_index = 100` means that term achieved peak *relative share of total Google searches* inside that specific `(India, Past 5 years, Batch N)` pull. Even across identical keywords, `interest_index` **cannot** be converted into monthly searches (`SV`), impressions, or INR market demand unless paired with a separate documented keyword-volume tool (e.g., **Google Ads Keyword Planner** or **SEMrush/Ahrefs** historical SV export stored in its own logged table).
2. **Cross-Batch Anchor Scaling:** When merging `Batch 1`, `Batch 2`, and `Batch 3`, every non-anchor keyword index $I_{k, b}(t)$ is rescaled to the `Batch 1` scale strictly using the contemporaneous ratio of the shared anchor (`salicylic acid body wash`, $A$):
   $$\text{Anchor Factor}_{b \to 1}(t) = \frac{I_{A, 1}(t)}{I_{A, b}(t)} \quad \text{(only valid where } I_{A, b}(t) > 0\text{ and } <1 \text{ flags are absent)}$$
   If the anchor peaks very differently or stays below `1` in one batch, cross-batch comparisons must carry a **`Ratio Unstable / Low-Volume Caveat`**.

---

## 5. Manual CSV Export & Validation Workflow

### Step 1: Browser Export Protocol (3 Normalized Batches + Shopping/YouTube Check)
1. Open `https://trends.google.com/trends/explore?geo=IN&date=today%205-y&cat=44` in Chrome/Edge.
2. Set **Location = `India`**, **Timeframe = `Past 5 years`**, **Category = `Beauty & Fitness`** (`cat=44`, primary setting; optionally cross-check `All categories` separately), **Search Type = `Web Search`**.
3. Run the 3 batches in order keeping **`salicylic acid body wash`** first in every batch and drop exported CSVs into `D:\p\GTM\Google_Trends_Raw\`:
   - **Batch 1:** `salicylic acid body wash`, `body acne`, `back acne`, `body acne spray`, `back acne spray`
   - **Batch 2:** `salicylic acid body wash`, `salicylic acid body lotion`, `strawberry legs`, `body exfoliation`, `keratosis pilaris`
   - **Batch 3:** `salicylic acid body wash`, `body bumps`, `ingrown hair`, `bacne treatment India`
4. Download **`multiTimeline.csv`** (`Time Series`) and **`geoMap.csv`** (`Interest by Subregion`) for each batch, copy the full browser `source_url`, and record today's `extraction_date` (`YYYY-MM-DD`).

### Step 2: Automated Validation (`validate_and_import_trends.py`)
Populate [Google_Trends_CSV_Import_Template.csv](file:///d:/p/GTM/Google_Trends_CSV_Import_Template.csv) (or pass raw `multiTimeline.csv` exports) into [validate_and_import_trends.py](file:///d:/p/GTM/validate_and_import_trends.py). The script executes five mandatory quality checks before admitting rows as **`verified_imported`**:

| Rule ID | Check Name | Rejection / Flag Criterion |
| :---: | :--- | :--- |
| **`VAL01`** | **Missing or Malformed Dates** | Rejects blank `date` on time-series rows or strings not matching `YYYY-MM`, `YYYY-MM-DD`, or `YYYY-MM-DD - YYYY-MM-DD`. |
| **`VAL02`** | **Duplicate Key Detection** | Flags/deduplicates identical composite keys `(keyword, date, geography, category, search_type)` and rejects conflicting `interest_index` values on identical keys. |
| **`VAL03`** | **Geography Consistency** | Maps `'IN'`, `'India (All)'`, bare state names (`'Maharashtra'`) into canonical `'India'` or `'India - <State>'` and flags unmapped geographies. |
| **`VAL04`** | **Valid Index Bounds & Type** | Accepts only `0 <= interest_index <= 100` (cleanly flagging Google Trends `<1` tokens via `is_less_than_one = True`); rejects `< 0`, `> 100`, `#REF!`, `N/A` on `verified_imported` rows, or non-numeric garbage. |
| **`VAL05`** | **Missing Keywords & Provenance** | Rejects blank `keyword`; checks `GTR001–GTR012`, requires valid `trends.google.com` `source_url`, and validates ISO `extraction_date`. |
| **`VAL06`** | **Inconsistent Date Ranges** | Compares min..max time-series spans across `Batch 1`, `Batch 2`, and `Batch 3` files; errors if batch exports cover mismatched windows. |
| **`VAL07`** | **CSV Encoding Issues** | Handles `UTF-8-SIG` cleanly and warns on `UTF-16` or `latin-1` fallbacks to catch character corruption. |


---

## Validated 2-Batch Import Schema (5 December 2026)

- **Source:** Google Trends (India, `2021-12-05` to `2026-11-29`, 261 weekly observations per batch, 36 geographic region rows per batch).
- **Files:** `Google_Trends_Validated_Import.xlsx`, `Google_Trends_Cleaned_TimeSeries.csv`, `Google_Trends_Cleaned_GeoMap.csv`, `Google_Trends_Validation_Report.md`.
- **Batch 1 (Core Demand):** `Salicylic acid body wash`, `Body acne` (anchor), `Back acne`, `Body acne spray`, `Body bumps`.
- **Batch 2 (Adjacent Skin Concerns):** `Keratosis pilaris`, `Body exfoliation`, `Strawberry legs`, `Body acne` (anchor), `Ingrown hair`.
- **Time-Series Columns (`Google_Trends_Cleaned_TimeSeries.csv`):** `batch`, `week`, `keyword`, `interest_index_raw`, `interpretation_note`.
- **Geo-Map Columns (`Google_Trends_Cleaned_GeoMap.csv`):** `batch`, `region`, `keyword`, `geo_interest_share_reported`, `geo_interest_share_numeric`, `interpretation_note`.
- **Governance Rules:**
  1. Preserve Batch 1 and Batch 2 separately; never directly compare raw indices across batches (`Body acne` is normalized independently in each batch).
  2. Preserve `0` values as returned by Google Trends (insufficient relative interest/rounding, not zero actual searches) and blank/missing geographic values as `No value returned; do not interpret as zero`.
  3. Never use Google Trends indices to calculate actual search volumes, customer incidence, TAM, or SAM.
