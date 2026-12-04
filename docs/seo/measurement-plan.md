# SEO measurement plan

How to tell whether the SEO work is producing leads, not just visits.

## What the site sends (since December 2026)

| Event | Sent to | When | Parameters |
| --- | --- | --- | --- |
| `generate_lead` | GA4 only | The server accepts a quote request (home page form) or a message (`/contact`, `/fleet`) | `form_name`: `quote_request`, `contact` or `fleet`. For quotes, `prefilled`: true when the form arrived prefilled from a make, part or vehicle link. |
| `quote_cta_click` | GA4 only | A link to the quote form is clicked | `page_type` (home, make, category, part_type, guides …), `page_path` |
| `phone_call_click` | GA4 only | A `tel:` link is clicked | `page_type`, `page_path` |
| Google Ads `conversion` | Google Ads only | The business phone number is clicked | Unchanged (`components/call-tracker.tsx`) |

**Privacy:** no names, emails, phone numbers, VINs, request references, form text or query strings are sent. The events don't fire on private quote links (`/quote/…`) or the staff dashboard, where analytics doesn't load. The code is in `lib/analytics-events.ts` and `components/engagement-tracker.tsx`, with tests in `tests/analytics-events.test.mts`.

## One-time setup in GA4 (owner, about 10 minutes)

1. **Admin → Events:** after the deploy, wait until `generate_lead` appears, which can take up to 24 hours after the first lead. Then mark it as a **key event**. Optionally mark `phone_call_click` as a key event too.
2. **Admin → Custom definitions → Create custom dimensions** (event scope): `form_name`, `page_type`, `prefilled`. Without them the parameters aren't reportable.
3. **Admin → Product links:** link Search Console to the GA4 property (see `search-readiness-checklist.md`, section 7).
4. **Optional:** in Google Ads, import the GA4 `generate_lead` key event as a secondary conversion. Leave the existing call conversion as the primary one unless you decide otherwise. Changing conversion settings affects bidding, so don't do it casually.

## Monthly report (15 minutes)

| KPI | Where | Notes |
| --- | --- | --- |
| Organic clicks and impressions | Search Console → Performance, filtered to page groups (`/make/`, `/category/`, `/guides/`) | Compare month over month and against the same month last year once a year of data exists. |
| Indexed pages | Search Console → Pages | Target: all 74 sitemap URLs indexed. Expected exclusions are listed in `search-readiness-checklist.md`. |
| Organic leads | GA4 → Reports → Engagement → Key events, with the session default channel group set to Organic Search | `generate_lead` count, split by `form_name`. |
| Organic lead rate | Organic `generate_lead` ÷ organic sessions | The main efficiency number. |
| Assisted paths | GA4 → Explore: landing page → `quote_cta_click` → `generate_lead` | Which landing pages start quote requests. |
| Calls from organic | `phone_call_click` with the channel group set to Organic Search | A click isn't a completed call. The Ads call conversion uses the same click. |

## Baseline

No baseline figures are recorded here yet, because there is no access to Search Console or GA4 data from this project. Record the numbers for the 28 days before the deploy in the table below, so later months have something to compare against.

| Metric | 28 days before deploy | Month 1 | Month 3 | Month 6 |
| --- | --- | --- | --- | --- |
| Organic clicks |  |  |  |  |
| Organic impressions |  |  |  |  |
| Indexed sitemap URLs (of 74) |  |  |  |  |
| Organic `generate_lead` | n/a (event is new) |  |  |  |
| Organic sessions |  |  |  |  |
