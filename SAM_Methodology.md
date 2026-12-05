# Serviceable Addressable Market (SAM) Validation Methodology (`Phase 2`)

**Model Files:** [SAM_Validation_Model.xlsx](file:///d:/p/GTM/SAM_Validation_Model.xlsx) | [SAM_Assumptions_Register.csv](file:///d:/p/GTM/SAM_Assumptions_Register.csv)  
**Epistemic Ruling:** **`PARAMETRIC SCENARIO ESTIMATE — NOT VALIDATED`** (Until deferred `n~500` survey & `₹20k` smoke test close, `SAM` cannot be reported as verified market size.)

---

## 1. Why Original Top-Down Ranges (`₹29.5–₹212.2 Cr`) Needed Decomposition
Earlier scenario estimates divided `MKT005` (`₹5,900 Cr` Derma Skin+Hair) and `MKT007` (`₹5,807–₹6,063 Cr` India Body Lotion) using assumed top-down percentages. While useful for upper bounds across *all* active body-acne formats (washes + lotions + sprays), top-down splits risk conflating clinical need with active spending and hide unit-level adoption friction (`151,483` wash reviews vs `2,149` SA spray ratings = `70.5×` wash dominance).

---

## 2. Separately Audited Funnel Equations (`No Double Counting`)

### A. Consumer-Unit Bottom-Up Spray-Only Funnel (`Path C`)
$$\text{SAM}_{\text{Spray (Ex-GST)}} = P_{\text{Online}} \times I_{\text{Clinical}} \times C_{\text{Participation}} \times A_{\text{Spray Switch}} \times F_{\text{Annual}} \times \text{ASP}_{\text{Ex-GST}}$$

| Funnel Stage | Low | Base | High | Evidence Classification & No-Double-Count Guardrail |
| :--- | :---: | :---: | :---: | :--- |
| **1. Urban Online Skincare Cohort ($P$)** | `30.0M` | `45.0M` | `60.0M` | **`[UNVERIFIED ASSUMPTION]`** — Sub-universe under Online BPC (`MKT002 ₹52,000 Cr`). |
| **2. Clinical Need Rate ($I$)** | `15.0%` | `22.0%` | **`28.2%`** | **`[CLINICAL ANCHOR]`** — Anchored at `<=28.2%` back-acne involvement (`IJDVL 2009`, `n=309` Indian acne cohort, DOI `10.4103/0378-6323.51244`). *Chest (`20.1%`) & Arms (`10.0%`) are NOT added on top to prevent anatomical double-counting.* **Clinical need != willing buyer.** |
| **3. Active Body Category Participation ($C$)** | `20.0%` | `28.0%` | `35.0%` | **`[UNVERIFIED ASSUMPTION]`** — Separates sufferers who actively buy exfoliating BHA SKUs vs passive non-buyers (`41%` acne salience, `EVERQ`). |
| **4. Leave-On Spray Format Adoption ($A$)** | `10.0%` | `16.0%` | `25.0%` | **`[UNVERIFIED ASSUMPTION]`** — Share choosing a leave-on mist over rinse-off washes (`70.5×` review gap). |
| **5. Annual Purchase Frequency ($F$)** | `1.35×` | `1.85×` | `2.50×` | **`[PHASE 5 MODEL SYNC]`** — Matches Financial Model Conservative / Base / Optimistic 12M orders/buyer. |
| **6. Ex-GST Realized ASP (`₹549` Tier)** | `₹395.49` | `₹418.73` | `₹441.99` | **`[DOCUMENTED PRICING]`** — `₹549` MRP minus `15%/10%/5%` promo ÷ `1.18` GST. |
| **Resulting Bottom-Up Spray SAM (Ex-GST)** | **`₹4.80 Cr`** | **`₹34.36 Cr`** | **`₹163.59 Cr`** | **`[PARAMETRIC SCENARIO ONLY]`** (`90k` / `443.5k` / `1.48M` spray buyers/yr). |

### B. Triangulation Against Top-Down Category SAM & Operational SOM
- **All-Format Body-Acne Category SAM (`Path A` Clinical `₹5,900 Cr × 20%–35%` sourced online):** `₹29.50 Cr` (Low) / **`₹85.18 Cr` (Base)** / `₹185.85 Cr` (High).
- **All-Format Lotion Check (`Path B` Reconciled `MKT007`):** `₹34.84 Cr` (Low) / **`₹100.05 Cr` (Base)** / `₹212.22 Cr` (High).
- **Minimalist Y1 Base Hybrid SOM (`₹1.33 Cr` Ex-GST, `27,407` net orders):** Represents **`3.86%`** of Base Spray-Only Bottom-Up SAM (`₹34.36 Cr`) and **`1.56%`** of Base All-Format Clinical SAM (`₹85.18 Cr`) — demonstrating commercial plausibility without inflating unrealistic penetration assumptions.
