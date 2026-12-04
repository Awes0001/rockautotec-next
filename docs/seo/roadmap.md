# SEO growth roadmap: months 1–6 after deploy

**Starting point:**
- 74 indexable, technically clean URLs, all on the sitemap:
  - 26 make pages;
  - 16 category pages with full guides;
  - 12 part-type pages;
  - 5 guides plus the guides hub;
  - 14 business and policy pages.
- GA4 lead events are in place.
- Authority is low: few known backlinks, and Search Console history is short.

**What success looks like (measurable):**
- all 74 sitemap URLs indexed;
- organic impressions and clicks rising month over month;
- organic `generate_lead` events recorded every month and growing.

No traffic figures are promised. A young site with few links usually takes 3–6 months to see the effect of new pages.

## Month 1: deploy and measure

- [ ] **Merge and deploy** the Priority 3 and SEO program PRs.
- [ ] **Search Console:** submit the sitemap, then request indexing for the home page, `/parts`, `/guides`, the 5 guides and the top make pages (Ford, Chevrolet, Toyota, Honda, Ram).
- [ ] **GA4:** mark `generate_lead` as a key event and create the custom dimensions (`measurement-plan.md`).
- [ ] **Baseline:** record the 28-day baseline in `measurement-plan.md`.
- [ ] **PageSpeed:** run PageSpeed Insights on the home page, a category, a make page and a guide (mobile), and record the results in `technical-audit.md`.
- [ ] **Business listings:** decide on Google Business Profile eligibility and create or claim the BBB and LinkedIn profiles (`authority-building.md`).
- [ ] **Mechanic review:** have a mechanic read the brake, overheating and no-start guides and the 12 part-type pages.

**KPI check at the end of month 1:** sitemap status "Success"; more than half of the 74 URLs indexed; `generate_lead` visible in GA4.

## Month 2: fix what the data shows

- [ ] **Indexing:** in Search Console → Pages, for any "Crawled – currently not indexed" sitemap URL, extend its content or strengthen its internal links.
- [ ] **Titles and descriptions:** in Search Console → Performance, find pages with high impressions and a click-through rate under about 2%, and rewrite their titles and descriptions. Change one batch at a time and note the date.
- [ ] **Performance:** if field Core Web Vitals fail, work through the performance items in `technical-audit.md`, starting with the home page hero.
- [ ] **Brand pages:** confirm sourced brands per part type in `lib/verified-listings.ts` and `confirmedBrands`, so brand pages can become indexable.

## Month 3: content round 2

- [ ] **New guide:** publish "Timing belt and chain kits: what's included", after mechanic review.
- [ ] **Extend landing pages:** add "shocks vs struts" to the shocks and struts pages and "wheel bearing noise" to the wheel-bearings page. Both come from autocomplete demand.
- [ ] **Expand `/fleet`:** how multi-vehicle and VIN-list requests work. Add account terms only if they're real.
- [ ] **Re-check keywords:** re-run the autocomplete collection and update `keyword-map.md`.

**KPI check at the end of month 3:** at least 90% of the URLs indexed; organic clicks above the baseline; first organic leads attributed by landing page.

## Month 4: conversion rate

- [ ] **Quote-path funnel:** in GA4, run a funnel exploration of landing page → `quote_cta_click` → `generate_lead`, split by `page_type`.
- [ ] **Low-converting templates:** if one template gets clicks but few quote starts, test a clearer call to action there. One change at a time, run for 4 weeks.
- [ ] **Form drop-off:** if quote starts are high but leads are low, review the form's required fields. Year, make, model and part are required today; VIN is optional.

## Month 5: authority

- [ ] **Relationship links:** ask confirmed suppliers and brands about reseller or partner listings, and ask satisfied fleet and shop customers about vendor pages.
- [ ] **Guide outreach:** offer the OEM vs aftermarket warranty guide as a source to two or three automotive blogs or local news "car care" features.

## Month 6: review and plan the next half-year

- [ ] **Compare:** compare the 6-month KPIs with the baseline.
- [ ] **Decide on model pages:** for example `/make/ford/f-150`, but only if Search Console shows significant model-level impressions to the make pages **and** unique, verified model content can be written for them.
- [ ] **Re-audit:** repeat the technical audit and competitor review.
