# Paid Marketing Smoke Test Plan — Corrected 3-Arm Architecture (`Phase 5 — DEFERRED`)

**Execution Status:** **`DEFERRED — ₹0 / ₹20,000 PAID SPEND EXECUTED`** *(Pre-launch measurement infrastructure ONLY. Do NOT launch live ads or spend money without explicit sign-off.)*  
**Critical Fix Applied:** Restores missing **`Cell B (₹549 Standalone Anchor)`** alongside **`Cell A (₹499 Standalone)`** and **`Cell C (PRC003 ₹749 Wash+Spray Duo)`** under uniform attribution and escrow-exclusion rules.

---

## 1. Three-Arm Experimental Design (Uniform Assumptions Across Arms)

| Parameter | **Cell A (`₹499` Standalone)** | **Cell B (`₹549` Standalone — FIXED)** | **Cell C (`PRC003 ₹749` Duo — Cold Hero)** |
| :--- | :---: | :---: | :---: |
| **Concept SKU** | Hypothetical `100 ml` 2% SA Spray | Hypothetical `100 ml` 2% SA Spray | Hypothetical `200 ml` Wash + `100 ml` Spray |
| **MRP / 10% Promo Invoice** | `₹499` / `₹449.10` | `₹549` / `₹494.10` | `₹898` Combined / **`₹749.00`** Kit |
| **Net Ex-GST Rev (`÷ 1.18`)** | `₹380.59` | `₹418.73` | `₹634.75` |
| **Assumed CM1 Pre-CAC (`Phase 5 Base`)** | `₹197.51` (`51.9%`) | `₹235.13` (`56.2%`) | `₹381.02` (`60.0%`) |
| **2%-CVR Max Pre-RTO CPC (1st-Ord)** | `₹3.58` | `₹4.26` | `₹6.91` |
| **Target Audience** | Identical split: India Tier-1/2, `18–34`, active skincare / acne / exfoliation interests & exact search intent (`bacne spray`, `back acne spray`, `body acne wash`) | Same (Strict randomized 1/3 traffic split) | Same (Strict randomized 1/3 traffic split) |
| **Campaign Objective** | Traffic / Landing Page Views + Intent Checkout (`₹99` refundable UPI deposit proxy; zero fake fulfillment) | Same | Same |
| **Creative Format** | `3` matched clinical + `360°` mist UGC Reels + `1` static active % card (identical except price/offer overlay) | Same | Same (+ Step 1 + Step 2 visual) |
| **Landing Page Route** | `/lp/body-clarifying-spray-499` | `/lp/body-clarifying-spray-549` | `/lp/clarifying-duo-749` |
| **Conversion Event & Escrow** | Primary: `Buy_Now_Click` & `Escrow_Intent_99`; **`Paid_Deposits_99` NEVER counted as sales revenue or ROAS** | Same | Same |
| **Attribution Window** | Primary: GA4 Last-Non-Direct (`is_new_customer` + UTM); Secondary Meta view (`7d-click / 1d-view` isolated) | Same | Same |
| **Planned ₹20,000 Media Split** | **`₹6,666` (`₹4,000` Search + `₹2,666` Meta)** | **`₹6,667` (`₹4,000` Search + `₹2,667` Meta)** | **`₹6,667` (`₹4,000` Search + `₹2,667` Meta)** |
| **Test Duration & Statistical Guard** | `14 days` (or until `>= 300` clicks & `>= 250` LPV/arm before calling `KILL`) | Same | Same |
| **Stop-Loss Rules** | Auto-pause ad set if after `300` clicks: `Search CTR < 3.0%` (`GTE001`), `IG CTR < 0.8%` (`GTE002`), `CPC > ₹12` (solo) / `₹18` (Duo), or `PDP Intent < 4.0%` (`GTE003`) | Same | Same |

*(Setup costs `₹5,000` — `₹3,000` landing pages + Razorpay `₹99` escrow + `₹2,000` 3 lo-fi Reels — tracked separately from `₹20,000` paid media spend. Historical agency benchmarks `BMK002 ₹690` & `CHN001 ₹717` are NEVER substituted as experimental CAC.)*
