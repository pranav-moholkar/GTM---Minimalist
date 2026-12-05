# UTM Tracking & Attribution Specification (`Phase 5`)

**Mandatory Format:** All UTM values must be strictly `lowercase`, hyphenated (`-` not spaces), and appended automatically via Meta `url_tags` / Google ValueTrack templates.

| Parameter | Standard Rule | Meta Reels Example (`Cell B`) | Google Exact Search Example (`Cell C Duo`) |
| :--- | :--- | :--- | :--- |
| `utm_source` | Platform (`meta`, `google`, `whatsapp`, `email`, `creator`) | `meta` | `google` |
| `utm_medium` | Channel type (`paid_social`, `paid_search`, `crm`, `influencer`, `organic`) | `paid_social` | `paid_search` |
| `utm_campaign` | `gtm_spray_<phase>_<cell>` | `gtm_spray_smoketest_cellb_549` | `gtm_spray_smoketest_cellc_749duo` |
| `utm_content` | Creative/format variant (`ugc_360mist_v1`, `static_2pct_sa`) | `ugc_360mist_v1` | `rsa_exact_bacne_kit` |
| `utm_term` | Keyword / audience (`back_acne_spray`, `lal_wash_buyers`) | `int_bodycare_tier1_2` | `{keyword}` |
| `price_cell` | Custom query lock (`cell_a_499`, `cell_b_549`, `cell_c_749duo`) | `cell_b_549` | `cell_c_749duo` |
| `is_new_customer` | Server-side checkout flag (`true`/`false` against Uprising D2C ID) | Checked at checkout | Checked at checkout |

## Attribution & Anti-Double-Counting Rules
1. **`₹99` Escrow Exclusion:** Refundable `₹99` validation deposits log under event `Escrow_Intent_99`, **never** firing Meta `Purchase` or GA4 `purchase` revenue.
2. **Primary Truth Source:** Actual `CAC = Actual_Spend / Net_Delivered_New_Orders` and `ROAS = Net_Ex_GST_Revenue / Actual_Spend` use server-side GA4 + checkout order logs, isolated from Meta's `7d-click / 1d-view` view-through inflation and `10%` CRM holdout control.
