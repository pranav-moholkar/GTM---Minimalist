# MarkNtel Advisors Market-Size Conflict Analysis (`Phase 3` — `MKT006–MKT008`)

**Date:** `2026-12-05`  
**Audit Verdict:** **`UNRESOLVED / PENDING EXTERNAL PUBLISHER CLARIFICATION`** *(Conflicting estimates `$263M` and `$740M` / `$1.17B` are **NEVER averaged**.)*  
**Reconciliation Model:** [Market_Estimate_Reconciliation.xlsx](file:///d:/p/GTM/Market_Estimate_Reconciliation.xlsx) | [Updated_Source_Register.xlsx](file:///d:/p/GTM/Updated_Source_Register.xlsx)

---

## 1. Inspected Live Sources (`2026-12-05`)

Two distinct public pages on `marknteladvisors.com` plus Expert Market Research (`SRC004`) and ResearchAndMarkets (`SRC027`) were fetched directly (`HTTP 200`):

1. **MarkNtel Flagship Research Study (`SRC003` / `SRC029`) — `https://www.marknteladvisors.com/research-library/india-body-lotion-market-study.html` (`HTTP 200`)**
   - **Exact Title:** *India Body Lotion Market Size, Share & Forecast 2027–2033*
   - **Published Valuation & Growth:** **`USD 0.74 Billion` (`2026`) -> `USD 0.79 Billion` (`2027`) -> `USD 1.25 Billion` (`2033`)**, CAGR **`7.80%`** (`2027–2033`).
   - **Disclosed Market Structure & Indicators:** Moisturizing Lotion = **`42%`** share; Sun Protection Lotion = fastest growing (`18%` CAGR); Supermarkets/Hypermarkets lead (`30%`); **Top-5 Player Concentration = `48%`**; Female end-users = **`65%`**; cites **IBEF India FMCG `$289.1B` (`2025`), `8%` household FMCG growth, rural small-pack sachet expansion**, and *CosmoDerma* 2025 (`n=106`, `SRC020`).
   - **Workbook `MKT006` Discrepancy Note:** The original workbook attributed **`$1.17 Billion` (`3.87%` CAGR)** to `SRC003`. Neither `1.17` nor `3.87%` appears anywhere on the `35,027`-char live `SRC003` page. Hence `MKT006` (`$1.17B`) is classified **`Exclude due to incompatible definition`**, whereas live `SRC029` (`$0.74B 2026 @ 7.80%`) **aligns mathematically within `-0.02%` (`-0.0002`)** with EMR `MKT007` (`$686.62M CY25 × 1.078 = $740.18M`).

2. **MarkNtel Press Release (`SRC030`, Orig Source of `MKT008`) — `https://www.marknteladvisors.com/press-release/india-body-lotion-market-share` (`HTTP 200`)**
   - **Exact Title & Date:** *India Body Lotion Market Valued at USD 263 Million in 2025, Projected to Reach USD 710 Million by 2032*, **Published `4 July 2026`** (referencing *India Body Lotion Market Analysis, 2026*).
   - **Published Valuation & Growth:** **`USD 263 Million` (`2025`) -> `USD 284 Million` (`2026`) -> `USD 710 Million` (`2032`)**, CAGR **`16.50%`** (`2026–2032`; exact math check `284 × 1.165^6 = $710.01M`).
   - **Disclosed Structure:** Moisturizing = **`42%`**, Female = **`58%`**, **Top-5 Player Concentration = `57%`**.

3. **Paywalled Syndicated Corroboration (`MKT007` EMR & `SRC027` R&M)**
   - **EMR `EMR8750` (`SRC004`, updated `2026-10-22`):** `$686.62M` (`2025`) -> `$1,455.14M` (`2035`), CAGR **`7.80%`**. Full report paywalled (`ResearchAndMarkets #6095792` `$3,599`: `$636.94M` `2024` -> `$1.34B` `2034` @ `7.80%`, exact `636.94 × 1.078 = $686.62M`).

---

## 2. Diagnostic Comparison Matrix (`$740M @ 7.8%` vs. `$284M @ 16.5%` — `2.61×` Gap)

| Audit Criterion | MarkNtel Study `2027–2033` (`SRC029`) | MarkNtel PR `Jul 4, 2026` (`SRC030` / `MKT008`) | Verdict on Root Cause |
| :--- | :---: | :---: | :--- |
| **Category Scope** | India Body Lotion | India Body Lotion | Same product title (`42%` moist. in both) |
| **Base Year (`Comparable 2026`)** | `2026`: **`$740.0M`** (`2025` implied `$686.5M`) | `2026`: **`$284.0M`** (`2025`: `$263.0M`) | **NOT a base-year mismatch** (`2.61×` persists in exact year `2026`) |
| **Forecast Horizon & CAGR** | `2027–2033`: **`7.80%`** | `2026–2032`: **`16.50%`** | Incompatible growth trajectories |
| **Geography & Currency** | `India` (`USD`) | `India` (`USD`) | **NOT a geo or FX artifact** |
| **Top-5 Brand Concentration** | **`48%`** | **`57%`** | **CONCRETE CLUE:** Higher `57%` concentration fits a narrower organized/modern/branded tier than all-India total retail (`48%`) |
| **Female End-User Share** | **`65%`** | **`58%`** | Confirms two distinct underlying datasets / modeling runs |
| **Retail (RSP) vs. Manufacturer (MSP)** | Explicitly links rural FMCG mass & sachets (`Undisclosed` RSP/MSP in public blurb) | Focuses on urban/middle-class & e-commerce (`39%` Jun–Nov 2024 growth); `Undisclosed` | Probable partial RSP-vs-MSP or organized-vs-all-channel split; **cannot verify due to paywall** |

---

## 3. Classification & Governance Rule
- **No Written Publisher Clarification Obtained:** Both underlying MarkNtel reports and EMR `#8750` are paywalled; neither publisher's public pages explain why MarkNtel published `$263M / 16.5%` on `2026-07-04` alongside `$0.74B / 7.8%` on the flagship study page. Per rules, zero clarification text has been inferred or fabricated.
- **Official Analytical Classification:**
  1. **`MKT006` (`$1.17B / 3.87%`)**: **`Exclude due to incompatible definition`** (absent from cited `SRC003` URL).
  2. **`MKT007` (`$686.62M CY25`) & `SRC029` (`$740M CY26 @ 7.8%`)**: **`Retain as primary market estimate`** (convergent broad Total India Body Lotion consensus `₹5,807–₹6,063 Cr` `2025` / `₹6,535 Cr` `2026` at RBI FY25–26 FX, with paywalled RSP/MSP disclosure noted).
  3. **`MKT008` (`$263M CY25 @ 16.5%`)**: **`Unresolved / Pending Verification`** (retain strictly as high-growth sensitivity note; **never average with `MKT007`**).
