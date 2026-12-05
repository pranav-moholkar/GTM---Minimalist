# Retention Channel & Email ESP Data Model (`Phase 6`)

**Status:** **`SCHEMA READY — AWAITING CHANNEL TELEMETRY`**  
**Mandatory Separation Rule:** **`Email ESP`** metrics are strictly separated from **`WhatsApp CRM`**, **`SMS`**, and **`Other Retention (Push / Referral)`**. **Never assign `CHN004` WhatsApp/CRM agency benchmarks (`₹120` avg / `₹132.32` deliv CAC) as Email ESP performance.**

---

## 1. Channel Isolation Policy (`CRM_Retention_Fact`)

| Retention Channel ID | Platform Scope | Historical Agency Reference in Capstone | True Experimental Status | Allowed Benchmark Usage |
| :--- | :--- | :--- | :---: | :--- |
| **`RET_EMAIL`** | **Email ESP** (Klaviyo / WebEngage / Netcore Flows: Welcome, D7 Guide, D21 Review, D35 Refill) | `Not Separately Published` (`Missing` from `CHN004`) | **`Unverified / Pending ESP Cohort Log`** | **Do NOT use `₹120` WhatsApp figure**; capture true ESP CPM/subscriber fee & click attribution separately. |
| **`RET_WA`** | **WhatsApp Business CRM** (`COMP001–003` cross-sell & D30–D35 1-click reorder bot) | `CHN004` (`SRC019`: `₹120` pre-RTO / **`₹132.32` deliv** avg; `₹60.65` TQ) | `Partially Verified (Agency Est.)` | Valid as directional WhatsApp API + discount reactivation proxy only. |
| **`RET_SMS`** | **Transactional & DLT Promotional SMS** (COD-to-UPI convert, delivery alerts, lapse winback) | `Not Published` | **`Pending DLT Cost & CVR Data`** | Model per-SMS DLT charge separately cleanly after launch. |
| **`RET_OTHER`** | **Web/App Push + Referral Loops** | `Referral ₹150` avg / `₹120` med noted inside `SRC019` text only | **`Pending Program Setup`** | Separate referral reward cost (`₹100` voucher / COGS) from cash CAC. |

---

## 2. Normalized Schema (`fact_retention_channel_performance`)

Every campaign wave or automated flow must log cleanly by exact channel (`channel_id in {RET_EMAIL, RET_WA, RET_SMS, RET_OTHER}`):

| Column | Type | Metric Formula / Governance Definition |
| :--- | :--- | :--- |
| `campaign_id` / `flow_name` | `string` | e.g., `D07_360_Mist_Guide`, `D35_Refill_Nudge`, `COMP001_CrossSell` |
| `channel_id` | `enum` | Strictly `RET_EMAIL`, `RET_WA`, `RET_SMS`, or `RET_OTHER` *(No blended buckets)* |
| `period_month` | `string` | `YYYY-MM` |
| `delivered_count` | `integer` | Successfully delivered messages (`Sent - Bounces`) |
| `opens_count` (`open_rate`) | `integer` (`%`) | Unique opens / `delivered_count` (`N/A` where channel lacks open tracking, e.g. SMS; caveated under Apple MPP on Email) |
| `clicks_count` (`ctr`) | `integer` (`%`) | Unique UTM-tagged link clicks / `delivered_count` |
| `unsubscribes_count` | `integer` (`%`) | Opt-outs / `delivered_count` (`Spam / Block` guard `<= 0.5%`) |
| `conversions_orders` | `integer` | **Net Delivered & Retained Orders** matching `campaign_id` (`Excl. RTO & Cancellations`) |
| `revenue_ex_gst_inr` | `decimal` | Net invoice ÷ `1.18` *(Strictly excludes GST & `₹99` deposits)* |
| `campaign_cost_inr` | `decimal` | Platform ESP/WA template fee + variable send fee + incremental creative/coupon margin cost |
| `net_retention_cac_inr` | `decimal` | `campaign_cost_inr / conversions_orders` |
| `incremental_lift_vs_holdout` | `decimal` | Uplift measured against mandatory **`10%` randomized non-messaged holdout group** (`Prevents CRM double-counting organic repeats`) |
