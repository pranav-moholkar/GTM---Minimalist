# Manual Google Trends Export Folder (`Google_Trends_Raw/`)

Put downloaded Google Trends CSV files here **before** running `validate_and_import_trends.py`.

## Mandatory Browser Export Settings (`trends.google.com`)
- **Geography:** `India` (`geo=IN`)
- **Timeframe:** `Past 5 years` (`date=today%205-y`)
- **Category:** `Beauty & Fitness` *(primary commercial scope; optionally export `All categories` separately and specify in `category` column)*
- **Search Type:** `Web Search`
- **Anchor Keyword:** `salicylic acid body wash` (MUST be included as term #1 in every batch so relative `0-100` scaling bridges across Batches 1, 2, and 3)

## Expected File Naming
- **Batch 1 (`salicylic acid body wash`, `body acne`, `back acne`, `body acne spray`, `back acne spray`):**
  - `Batch1_multiTimeline.csv`
  - `Batch1_geoMap.csv`
- **Batch 2 (`salicylic acid body wash`, `salicylic acid body lotion`, `strawberry legs`, `body exfoliation`, `keratosis pilaris`):**
  - `Batch2_multiTimeline.csv`
  - `Batch2_geoMap.csv`
- **Batch 3 (`salicylic acid body wash`, `body bumps`, `ingrown hair`, `bacne treatment India`):**
  - `Batch3_multiTimeline.csv`
  - `Batch3_geoMap.csv`

Run validation across the entire folder via:
```powershell
uv run --python 3.12 python "D:\p\GTM\validate_and_import_trends.py" --raw-dir "D:\p\GTM\Google_Trends_Raw" --out-csv "D:\p\GTM\Google_Trends_Cleaned.csv"
```
