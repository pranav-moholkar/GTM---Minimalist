# Secondary Research Verification Report — Minimalist India GTM Project
**Audit Date:** 5 December 2026  
**Scope:** Forensic methodological & sample-size audit of the five secondary research organisations cited in the Minimalist Body Clarifying Leave-On Product India D2C GTM dossier (**AAA Digital**, **Buzzlab**, **EVERQ / 1Lattice**, **Hercules**, and **Redseer Strategy Consultants**).  
**Companion Deliverables:** `Secondary_Research_Verification.xlsx` (12 worksheets, 0 formula errors) & `Research_Evidence/Evidence_Capture_Manifest.md` *(Note: No external PDFs or screenshots were downloaded into the offline sandbox VM; all verbatim excerpts and live public URLs are logged transparently).*

---

## 1. Executive Summary

An audit of the existing Minimalist GTM research documents (`Minimalist_Body_Clarifying_Spray_GTM_Research_Workbook_INR.xlsx`, `Minimalist_Combined_Consumer_Insights_and_Personas.md`, `Minimalist Body Clarifying Leave-on Lotion TAM SAM SOM (India).md`, `verfin.pdf`, and the 18-slide GTM deck) confirms that **only one of the five cited organisations (Hercules) publicly discloses an exact consumer survey sample size**, and even its headline skincare figures rely on a tiny **`n = 100` Gen Z sub-survey** explicitly labelled by Hercules itself as *"an early signal, not final answers."*

Four critical methodological findings require immediate citation tightening in the GTM dossier (without deleting existing figures):
1. **AAA Digital & Buzzlab did NOT conduct consumer surveys:** AAA Digital (`SRC018`) publishes internal agency ad-account telemetry (*"₹100+ crore annual ad spend"*, brand/account count undisclosed), while **Buzzlab (`SRC019`) conducted zero primary research**—its December 4, 2026 post is a **tertiary agency commentary** citing ClickPost (Nov 26, 2026), which in turn cites **Growww Tech's *State of Indian D2C 2026*** (200+ cross-category D2C brands, per-channel `n` undisclosed, original report unread by Buzzlab).
2. **EVERQ and 1Lattice are distinct organisations (Sponsor + Research Firm), and their sample size is undisclosed:** Puresta's **EVERQ** (a commercial derm-led skincare brand) commissioned the November 2026 study conducted by market intelligence firm **1Lattice** (`SRC022` / MediaNews4U; `SRC002` / IBEF Nov 25, 2026). Neither press coverage nor `1lattice.com` discloses the consumer survey sample size, demographics, or exact cities. Crucially, the cited **58% (non-metro) vs. 26% (metro)** dermatologist-access barriers are **conditional subgroup percentages** (only among respondents *who did not consult a dermatologist first*).
3. **Hercules' "100% check buyer reviews" claim is a qualitative interview note, not a 7,783-person survey stat:** While Hercules (`SRC023`) surveyed **7,783 verified Indian consumers** on the Aadhaar-KYC SuperJ smartphone app, each published stat comes from a **separate sub-survey** (`n = 100` Gen Z skincare, `n = 265` blind pack test, `n = 200` daily sunscreen). The **"100% checked real buyer reviews"** figure comes from qualitative **one-on-one interviews** whose interviewee count is `Not publicly disclosed`.
4. **Redseer's BPC figures are GMV/platform tracking and proprietary IP modelling, not consumer surveys:** Redseer's August 2026 Quick Commerce Digest tracks **1,500+ BPC brands** across India's top-3 quick-commerce platforms (NOT consumer respondents), and the 2024 Nykaa–Redseer report relies on **Nykaa platform data** (top 9 prestige brands = 50% prestige sales; non-metros defined as cities `<4 Mn`) plus undisclosed expert interviews.

---

## 2. Master Consolidated Verification Tables (Section 8)

### Table 2A: Consolidated Organisation-Level Verification Table

| Organisation | Exact Report / Publication | Pub. Date | Total Sample Size | Consumer Respondents | Expert Interviews | Geography | Methodology | Primary Public Source | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **AAA Digital** | *Beauty & Personal Care D2C Benchmarks (2026)* & *India D2C Benchmarks 2026* (49-p PDF) | 2026-11-16 | Not publicly disclosed (₹100+ Cr annual ad spend; brand count undisclosed) | Not applicable | Not applicable | India (D2C online) | Agency Meta/Google ad-account telemetry + platform benchmarks + logistics COD/RTO data | [AAA Digital Blog](https://aaadigital.marketing/blog/beauty-d2c-benchmarks-india/) | `Partially confirmed` |
| **Buzzlab** | *CAC Benchmarks for Indian D2C Brands (2026)* [citing ClickPost / Growww Tech] | 2026-12-04 | Not applicable for Buzzlab (Upstream Growww Tech: 200+ D2C brands via ClickPost; per-channel `n` undisclosed) | Not applicable | Not applicable | India (D2C brands, ₹5L–₹5Cr/mo) | Tertiary agency commentary synthesising ClickPost (Growww Tech 2026), Razorpay & Base | [Buzzlab Post](https://www.buzzlab.in/post/cac-benchmarks-india-d2c) | `Third-party reported` |
| **EVERQ / 1Lattice** | EVERQ-Commissioned 1Lattice Skincare Study (MediaNews4U) & 1Lattice Market Sizing (IBEF) | 2026-11-23 / 2026-11-25 | Not publicly disclosed | Not publicly disclosed | Not publicly disclosed | India (Metro vs. Non-metro) | Commissioned consumer survey (mode/sampling undisclosed) + 1Lattice market sizing | [MediaNews4U](https://www.medianews4u.com/90-of-indian-consumers-prefer-clinical-evidence-over-brand-storytelling-for-skincare-report/) \| [IBEF](https://www.ibef.org/news/india-s-dermatologist-led-skincare-market-set-to-nearly-double-to-us-1-10-billion-by-2030-1lattice) | `Not publicly disclosed` |
| **Hercules** | *How India Shops for Beauty & Wellness* (2026 Outlook) | 2026-10-28 | **7,783 verified consumers total** (Gen Z skincare: `n=100`; blind pack test: `n=265`; sunscreen: `n=200`) | **7,783 total** (100 Gen Z skincare; 1-on-1 interview count undisclosed) | Not applicable | India (Metros, Tier 2 & Tier 3; SuperJ smartphone skew) | Online mobile surveys on SuperJ app (Aadhaar-KYC + ZKP) + qualitative 1-on-1 interviews | [Business Standard PR](https://www.business-standard.com/content/press-releases-ani/how-india-shops-for-beauty-wellness-126102900002_1.html) \| [SuperJ Methodology](https://hercules.works/panel-methodology) | `Confirmed` |
| **Redseer Strategy Consultants** | *BPC Brands on QC* (Aug 2026), *Online BPC* (Mar 2026), *Body Lotion* (Jan 2026), *Nykaa Trends* (2024) | 2024 – 2026-08 | Not publicly disclosed (Brand Index tracks **1,500+ BPC brands** by GMV — not a survey) | Not publicly disclosed | Not publicly disclosed (cited as qualitative input) | India (Online, QC & Nykaa non-metros `<4 Mn`) | Top-3 QC platform GMV tracking (1,500+ brands), Nykaa trends data, expert interviews & Redseer IP | [Redseer QC Digest](https://redseer.com/digests/bpc-brands-quick-commerce-india/) \| [Redseer Body Lotion](https://redseer.com/reports/the-body-lotion-opportunity-in-indian-e-commerce/) | `Partially confirmed` |

### Table 2B: Detailed Research-Question Verification Table

| Organisation | Research Question | Verified Finding | Evidence / Verbatim Quote | Page / Section | Source URL | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **AAA Digital** | Does AAA Digital disclose survey sample size or brand count? | No consumer survey conducted; exact client brand/account count is undisclosed (only ₹100+ Cr annual spend). | *"aggregated AAA Digital campaign data (₹100+ crore annual ad spend)"* | Landing Page Methodology | [AAA Digital Report](https://aaadigital.marketing/d2c-benchmarks-report/) | `Not publicly disclosed` |
| **Buzzlab** | Was Buzzlab's study based on primary research and is it reproducible? | No primary research; tertiary synthesis of ClickPost/Growww Tech. Not reproducible (original report unread). | *"We couldn't read the original Growww Tech report in this run, and ClickPost doesn't publish sample sizes per channel..."* | Benchmark Caveats | [Buzzlab Post](https://www.buzzlab.in/post/cac-benchmarks-india-d2c) | `Confirmed` |
| **EVERQ / 1Lattice** | Are EVERQ & 1Lattice interchangeable, and is the 58% denominator disclosed? | Distinct entities (EVERQ = sponsor; 1Lattice = researcher). Total `n` undisclosed; 58% is a conditional subgroup stat. | *"commissioned by Puresta's EVERQ and conducted by... 1Lattice"* / *"Among non-metro respondents who did not consult a dermatologist first... 58%"* | Lead & Para 2 | [IndianTelevision](https://indiantelevision.com/mam/90-per-cent-of-indian-consumers-prefer-science-backed-skincare/) \| [MediaNews4U](https://www.medianews4u.com/90-of-indian-consumers-prefer-clinical-evidence-over-brand-storytelling-for-skincare-report/) | `Not publicly disclosed` |
| **Hercules** | Is the Gen Z skincare sample representative of India, and what backs "100% check reviews"? | No — Gen Z skincare is `n=100` opt-in smartphone buyers ("early signal"). "100% check reviews" is from undisclosed-`n` 1-on-1 interviews. | *"Surveys of 100 people are early signals, not final answers."* / *"Every shopper we interviewed checked reviews from real buyers..."* | Section 01 & Methodology | [Business Standard PR](https://www.business-standard.com/content/press-releases-ani/how-india-shops-for-beauty-wellness-126102900002_1.html) | `Confirmed` |
| **Redseer** | Does Redseer disclose consumer `n`, expert interview counts, or forecast formulas? | No. Tracks 1,500+ brands on top-3 QC platforms and cites Nykaa data + expert interviews without disclosing counts or model equations. | *"ranks 1,500+ BPC brands by JFM 2026 GMV"* / *"Source(s): Nykaa trends data, Expert interviews, Redseer research."* | Digest Intro & Nykaa p. 15 | [Redseer QC Digest](https://redseer.com/digests/bpc-brands-quick-commerce-india/) \| [Nykaa Trends](https://www.nykaa.com/beauty-trends-report/lp) | `Not publicly disclosed` |

---

## 3. Organisation-Wise Methodology Findings

### 3.1 AAA Digital (`SRC018`)
- **Cited Studies:** *Beauty & Personal Care D2C Benchmarks: CPM to ROAS by Subcategory (2026)* (Nov 16, 2026) and *India D2C Benchmarks 2026: ROAS, CAC, COD & RTO by Category* (49-page email-gated PDF).
- **Methodology:** Aggregated internal Meta and Google ad-account telemetry across **₹100+ crore of annual ad spend** run and audited by AAA Digital across 20 D2C categories (8 beauty subcategories), cross-checked against Meta Ads Manager regional benchmarks, agency reports, and logistics partner COD/RTO data.
- **Audit Gaps:** Sample size: **Not publicly disclosed in sources inspected** (zero consumer respondents; exact count of beauty brands/ad accounts and spend dates are omitted). Furthermore, AAA Digital's live Skincare row lists **COD 35–45% and RTO 12–18%** (the GTM workbook took midpoints 40% and 15%) and labels ₹450–₹1,080 as **CPP (Cost Per Purchase)** on ad platforms—not RTO-adjusted new-customer CAC.

### 3.2 Buzzlab (`SRC019`)
- **Cited Study:** *CAC Benchmarks for Indian D2C Brands (2026)* (Dec 4, 2026).
- **Methodology:** **Zero primary research.** Buzzlab is a tertiary agency blog explicitly quoting **ClickPost** (Nov 26, 2026), which in turn cites **Growww Tech's *State of Indian D2C 2026*** report (200+ Indian D2C brands with ₹5 lakh–₹5 crore monthly revenue), alongside Razorpay's Dec 15, 2025 CAC guide (beauty ₹300–₹500) and Base's table (beauty ₹400–₹900).
- **Audit Gaps:** Buzzlab candidly admits it **could not read the original Growww Tech report** and that ClickPost omits per-channel sample sizes. Buzzlab also warns that Meta/Google dashboard CPP understates true delivered new-customer CAC by **50% or more** once RTO and repeat buyers are stripped out.

### 3.3 EVERQ / 1Lattice (`SRC002` & `SRC022`)
- **Correct Attribution:** **Puresta's EVERQ** (a commercial derm-led skincare brand) **commissioned** the study; **1Lattice** (a market intelligence firm) **conducted** the consumer study and produced the market sizing. They are distinct organisations.
- **Audit Gaps:** Across all inspected public press coverage (MediaNews4U Nov 23, 2026; IndianTelevision Nov 24, 2026; India Education Diary Nov 23, 2026; IBEF Nov 25, 2026) and `1lattice.com`, **total sample size, respondent count, expert interview count, age/gender/income breakdown, city list, fieldwork dates, and question wording are `Not publicly disclosed`**.
- **Denominator & Bias Traps:**
  - The **58% (non-metro) vs. 26% (metro)** access-barrier stats apply strictly to the **conditional subgroup who did not consult a dermatologist first**, NOT all respondents.
  - Purchase drivers sum above 100% (`56% + 55% + 45% = 156%`), implying multi-select responses without disclosing the question prompt or base `n`.
  - Commercial sponsorship by a derm-led skincare brand introduces framing bias; IBEF's market-sizing brief also carries an explicit secondary-research disclaimer.

### 3.4 Hercules (`SRC023`)
- **Exact Identity & Study:** **Hercules** (`hercules.works`, an Agentic Consumer Intelligence platform built by **Jupiter Meta**) published *How India Shops for Beauty & Wellness* via PNN/ANI on Business Standard (Oct 28–29, 2026).
- **Methodology (`Confirmed`):** **7,783 verified Indian consumers** surveyed in 2026 via online mobile surveys on the incentivised **SuperJ app** (one-time Aadhaar-based KYC + zero-knowledge proof stored on Jupiter Meta's JMDT blockchain; ₹100 minimum reward withdrawal), supplemented by qualitative **one-on-one interviews** (count undisclosed).
- **Subgroup Sample Transparency & Limitations:**
  - Disclosed sub-surveys: Quick commerce (`n=3,000`), Urban wellness (`n=2,268`), Fragrance (`n=1,500`), Blind skincare pack test (`n=265`), Daily sunscreen (`n=200`), and **Gen Z skincare buyers (`n=100`, explicitly labelled *"an early signal, not final answers"*)**.
  - SuperJ's official methodology page explicitly warns that members are concentrated in **Mumbai, Hyderabad, and Delhi** and that **offline or low-connectivity households are under-represented**.
  - **"100% checked real buyer reviews"** applies only to qualitative one-on-one interviewees (*"Every shopper we interviewed"*), whose `n` is undisclosed.

### 3.5 Redseer Strategy Consultants (`SRC001`, `SRC005`, `SRC031`)
- **Four Distinct Cited Publications:**
  1. *BPC Brands on Quick Commerce India 2026* (Aug 12, 2026) & *The Redseer Brand Index* (Jul 20, 2026): Ranks **1,500+ BPC brands** by JFM 2026 GMV across top-3 QC platforms (~$1B annualized GMV, ~90% YoY; Total BPC $25B → $41–48B FY31).
  2. *BPC in Quick Commerce: From Convenience to Everyday Relevance* (Mar 4, 2026): Verifies CY25 Online BPC **~₹52K Cr** (2.4× from ~₹21K Cr in CY22).
  3. *The Body Lotion Opportunity in Indian E-Commerce* (Jan 8, 2026): Verifies online >50% of body lotion purchases by 2030 and masstige **₹1.5–₹6/ml** driving >30% of online opportunity.
  4. *Nykaa Beauty Trends Report* (2024, co-published with Nykaa): Attributes data to *"Nykaa trends data, Expert interviews, Redseer IP, Redseer research, IMF"*; page 15 defines non-metros as cities `<4 Mn` population and anchors the prestige split to *"top 9 prestige brands on Nykaa which contribute 50% of overall prestige beauty sales as of 2023."*
- **Audit Gaps:** Consumer survey `n`, expert interview counts, triangulation weights, and forecasting model equations are `Not publicly disclosed` in public digests/summaries; full reports are request-gated.

---

## 4. Sample-Size, Respondent Profile & Primary vs. Secondary Distinction

| Dimension | AAA Digital | Buzzlab | EVERQ / 1Lattice | Hercules | Redseer |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Primary vs. Secondary** | Primary agency ad telemetry + secondary benchmarks | **100% Tertiary / Secondary** | Primary survey (undisclosed) + secondary market sizing | **Primary consumer surveys + 1-on-1 interviews** | Platform GMV tracking + Nykaa data + expert interviews |
| **Population Measured** | D2C advertiser ad accounts | Cross-category Indian D2C brands (₹5L–₹5Cr/mo) | Indian skincare/haircare consumers (undisclosed profile) | Verified Indian smartphone shoppers (SuperJ panel) | 1,500+ QC BPC brands & Nykaa platform shoppers |
| **India-Wide Consumer Representativeness** | Not applicable | Not applicable | Unverifiable (`n` & sampling undisclosed) | **No** (opt-in smartphone skew; Gen Z skincare `n=100`) | Directional macro/channel only (not consumer survey) |

---

## 5. Existing GTM Claim Verification & Unsupported / Weakly Supported Statistics (Section 9)

All 10 load-bearing GTM claims tied to these five organisations are audited in full in `Secondary_Research_Verification.xlsx` (`GTM_Claim_Verification`). The **four highest-priority revisions** (retain numbers, tighten wording & attribution) are:
1. **`CLM02` (Buzzlab Channel CAC Table — `Flag — Revise`):** Currently cited as Buzzlab (`SRC019`). **Fix:** Re-attribute to *Growww Tech State of Indian D2C 2026 (via ClickPost & Buzzlab, 200+ cross-category D2C brands, per-channel `n` undisclosed, directional)* and note that dashboard CPP understates true delivered CAC by 30–50%+.
2. **`CLM03` & `CLM04` (EVERQ–1Lattice 54%/2%/56%/58% Stats — `Flag — Revise`):** Currently cited generically as a "derm-led industry survey" without subgroup caveats. **Fix:** Attribute explicitly to *EVERQ–1Lattice press release (Nov 2026, sample size `n` undisclosed, brand-commissioned)* and specify that 58% (non-metro) vs. 26% (metro) applies strictly to **respondents who did not consult a dermatologist first**.
3. **`CLM07` (Hercules "100% of Surveyed Shoppers Check Reviews" — `Flag — Revise`):** Currently presented in `BEN_S1` as a 100% quantitative benchmark. **Fix:** Rewrite as *"All shoppers in Hercules' qualitative one-on-one interviews (exact interviewee count undisclosed) reported checking verified buyer reviews."*
4. **`CLM01`, `CLM06` & `CLM10` (`Caution — Qualify`):** Relabel AAA Digital's ₹450–₹1,080 as ad-platform CPP (with published COD 35–45% / RTO 12–18%), explicitly attach `(n=100 Gen Z smartphone buyers, early signal)` to Hercules' 40%/8%/44%/36% stats, and qualify Nykaa–Redseer's ~55% non-metro prestige figure as **Nykaa platform prestige sales (cities `<4 Mn`)**.
5. **URL Fix (`CLM05` & `CLM08`):** Replace the broken IBEF healthcare URL (`SRC002`) with the live Nov 25, 2026 IBEF 1Lattice news URL, and cite Redseer's Mar 4, 2026 article for the CY25 ₹52K Cr Online BPC figure and Jan 8, 2026 report for the ₹1.5–₹6/ml body-lotion masstige band.

---

## 6. Complete Public Source Register (Access Date: 2026-12-05)

1. **AAA Digital (Nov 16, 2026):** [Beauty & Personal Care D2C Benchmarks (2026)](https://aaadigital.marketing/blog/beauty-d2c-benchmarks-india/)
2. **AAA Digital (2026):** [India D2C Benchmarks 2026 Landing Page](https://aaadigital.marketing/d2c-benchmarks-report/)
3. **Buzzlab (Dec 4, 2026):** [CAC Benchmarks for Indian D2C Brands (2026)](https://www.buzzlab.in/post/cac-benchmarks-india-d2c)
4. **ClickPost (Nov 26, 2026):** [D2C Customer Acquisition Cost India 2026 (citing Growww Tech)](https://www.clickpost.ai/blog/d2c-customer-acquisition-cost-india)
5. **MediaNews4U (Nov 23, 2026):** [90% of Indian consumers prefer clinical evidence over brand storytelling (EVERQ–1Lattice)](https://www.medianews4u.com/90-of-indian-consumers-prefer-clinical-evidence-over-brand-storytelling-for-skincare-report/)
6. **IndianTelevision (Nov 24, 2026):** [90 per cent of Indian consumers prefer science-backed skincare (Puresta's EVERQ–1Lattice)](https://indiantelevision.com/mam/90-per-cent-of-indian-consumers-prefer-science-backed-skincare/)
7. **India Education Diary (Nov 23, 2026):** [EVERQ–1Lattice Report Press Release](https://indiaeducationdiary.in/90-of-indian-consumers-prefer-clinical-evidence-over-brand-storytelling-when-choosing-skincare-products-everq-1lattice-report/)
8. **IBEF (Nov 25, 2026):** [India's Dermatologist-Led Skincare Market Set to Nearly Double to US$ 1.10 Billion by 2030: 1Lattice](https://www.ibef.org/news/india-s-dermatologist-led-skincare-market-set-to-nearly-double-to-us-1-10-billion-by-2030-1lattice)
9. **Business Standard / PNN-ANI (Oct 28–29, 2026):** [How India Shops for Beauty & Wellness (Hercules)](https://www.business-standard.com/content/press-releases-ani/how-india-shops-for-beauty-wellness-126102900002_1.html)
10. **Hercules Works (Oct 13, 2026):** [SuperJ Panel Methodology](https://hercules.works/panel-methodology) & [About SuperJ](https://hercules.works/help/aboutsuperj)
11. **Redseer Strategy Consultants (Aug 12, 2026):** [BPC Brands on Quick Commerce India 2026](https://redseer.com/digests/bpc-brands-quick-commerce-india/)
12. **Redseer Strategy Consultants (Jul 20, 2026):** [Quick Commerce BPC Brand Index India 2026](https://redseer.com/reports/the-redseer-brand-index/)
13. **Redseer Strategy Consultants (Mar 4, 2026):** [Beauty & Personal Care in Quick Commerce](https://redseer.com/articles/beauty-personal-care-in-quick-commerce/)
14. **Redseer Strategy Consultants (Jan 8, 2026):** [The Body Lotion Opportunity in Indian E-Commerce](https://redseer.com/reports/the-body-lotion-opportunity-in-indian-e-commerce/)
15. **Nykaa & Redseer (2024):** [Nykaa Beauty Trends Report](https://www.nykaa.com/beauty-trends-report/lp)

---

## 7. Final Completion Tracker (Section 11)

| Organisation | Original Report Identified | Sample Size Found | Respondent Profile Found | Methodology Found | Public Source Recorded |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **AAA Digital** | `Confirmed` | `Not publicly disclosed` | `Not applicable` | `Partially confirmed` | `Confirmed` |
| **Buzzlab** | `Confirmed` | `Not applicable` | `Not applicable` | `Confirmed` | `Confirmed` |
| **EVERQ / 1Lattice** | `Third-party reported` | `Not publicly disclosed` | `Not publicly disclosed` | `Not publicly disclosed` | `Confirmed` |
| **Hercules** | `Confirmed` | `Confirmed` | `Confirmed` | `Confirmed` | `Confirmed` |
| **Redseer** | `Confirmed` | `Not publicly disclosed` | `Not publicly disclosed` | `Partially confirmed` | `Confirmed` |
