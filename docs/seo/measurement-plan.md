# SEO measurement plan

How to tell whether the SEO work is producing qualified leads, not just visits.

## What the site sends

| Event | Destination | When it fires | Parameters |
| --- | --- | --- | --- |
| `generate_lead` | GA4 only | After the homepage quote request or Contact/Fleet form receives a successful response | `form_name`: `quote_request`, `contact` or `fleet`. For quotes, `prefilled`: true when the form arrived prefilled from a make, part or vehicle link. |
| `quote_cta_click` | GA4 only | A link to the quote form is clicked | `page_type`, `page_path` |
| `phone_call_click` | GA4 only | A `tel:` link is clicked | `page_type`, `page_path` |
| Google Ads `conversion` | Google Ads only | The business phone number is clicked | Unchanged (`components/call-tracker.tsx`) |

**Privacy:** no names, emails, phone numbers, VINs, request references, form text or query strings are sent. The events don't fire on private quote links (`/quote/…`) or the staff dashboard, where analytics doesn't load. Code is in `lib/analytics-events.ts`, `components/availability-request.tsx`, `components/contact-form.tsx` and `components/engagement-tracker.tsx`, with tests in `tests/analytics-events.test.mts`.

## GA4 setup status (December 6, 2026)

- GA4 property `559148012` (www.rockautotec.com) is connected in OpenSEO.
- Web measurement ID: `G-QMTF5JVRYW`; GA4 Admin measurement-health check reported one web stream and zero setup issues.
- Event-scoped custom dimensions already exist: `form_name`, `prefilled`, `page_type`.
- Current key events: `purchase`, `close_convert_lead`, `qualify_lead`.
- `generate_lead` is implemented in the site but is not yet marked as a key event. Mark it as a key event in GA4 Admin after confirming it appears. Optionally mark `phone_call_click` too; keep `quote_cta_click` as funnel activity rather than a completed lead.
- Realtime/DebugView receipt has not yet been verified. The key-event report returned zero rows for Nov 8–Dec 5; because `generate_lead` is not currently a key event, that report alone does not prove whether the event was received.
- The property is connected through `sayedawes143@gmail.com`. Property time zone: America/New_York.

## Monthly report

| KPI | Where | Notes |
| --- | --- | --- |
| Organic clicks and impressions | Search Console → Performance, filtered to page groups (`/make/`, `/category/`, `/guides/`) | Compare month over month and against the same month last year once a year of data exists. |
| Indexed pages | Search Console → Pages | The sitemap currently lists 74 URLs. Keep known intended exclusions separate from indexable content pages. |
| Organic leads | GA4 → Reports → Engagement → Key events, filtered to Organic Search | Count `generate_lead`, split by `form_name`, once it is configured as a key event. |
| Organic lead rate | Organic `generate_lead` ÷ organic sessions | Main efficiency KPI once event receipt is verified. |
| Assisted paths | GA4 → Explore: landing page → `quote_cta_click` → `generate_lead` | Shows which landing pages start quote requests. |
| Calls from organic | `phone_call_click` with channel group set to Organic Search | A click is not a completed call. Google Ads call conversion uses the same click. |

## First GA4 baseline

Property time zone: America/New_York. These are the latest 28 complete property days available at the December 6 check.

| Metric | Nov 8–Dec 5, 2026 | Previous 28 days (Oct 11–Nov 7) |
| --- | ---: | ---: |
| Organic sessions | 52 | 94 |
| Active users | 25 | 59 |
| Engaged sessions | 32 | 55 |
| Engagement rate | 61.5% | 58.5% |
| Key events (currently configured events only) | 0 | 0 |
| `generate_lead` key-event count | Not measurable yet | Not measurable yet |

Sessions and active users were lower in the latest period, while engagement rate was slightly higher. No conclusions about leads should be drawn until `generate_lead` is marked as a key event and event receipt is verified.

## Search Console data caveat

The connected Search Console property returned zero page-performance rows for Aug 6, 2025–Dec 3, 2026. Treat organic clicks and impressions as unavailable from this report, not as proof of zero visits or zero search demand. Recheck Search Console performance before setting a click/impression baseline.

## Follow-up checklist

1. In GA4 Realtime or DebugView, test one quote CTA click, one phone link click and one approved test lead submission; confirm `quote_cta_click`, `phone_call_click` and `generate_lead`.
2. In GA4 Admin → Events, mark `generate_lead` as a key event once it appears. Optionally mark `phone_call_click`; do not mark quote CTA clicks as completed leads.
3. Keep the existing custom dimensions `form_name`, `page_type` and `prefilled`; they are already configured.
4. Link Search Console to GA4 under Admin → Product links only if the reporting workflow needs the native Search Console reports inside GA4.
5. In Google Ads, import the GA4 `generate_lead` key event as a secondary conversion only after reviewing the bidding impact. Leave the existing call conversion as primary unless that setup is intentionally changed.
