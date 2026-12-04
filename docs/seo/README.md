# SEO program: index and progress record

## Documents

| File | What it covers |
| --- | --- |
| `indexing-strategy.md` | Which pages are indexed and why, sitemap contents, structured data, the claims audit |
| `content-plan.md` | Category guides, part-type pages, the published guides and the next content in priority order |
| `keyword-map.md` | Real US query patterns (Google Autocomplete) mapped to pages; how to add verified volumes |
| `competitor-analysis.md` | How AutoZone, Advance, O'Reilly, RockAuto and others structure their pages, and what RockAutoTec should and shouldn't copy |
| `technical-audit.md` | December 2026 audit results, fixes, known issues and how to repeat the audit |
| `measurement-plan.md` | GA4 lead events, GA4 and Search Console setup, monthly KPIs, baseline table |
| `authority-building.md` | Legitimate link and authority building, with eligibility caveats |
| `roadmap.md` | Month-by-month plan for the 6 months after deploy |
| `search-readiness-checklist.md` | One-time Search Console, Bing and GA4 setup steps |
| `data/` | Raw research data with collection dates |

## Completed

| Phase | What | Where |
| --- | --- | --- |
| Priority 1 | Technical SEO foundations, quote attribution | PR #7 (merged) |
| Priority 2 | Fitment guides for the 10 thin category pages | PR #8 (merged) |
| Priority 3 | 26 make pages rebuilt: verified US models (NHTSA vPIC), no unverified years, quote-prefilled model links, a single `/search` link, EV- and truck-aware links, unique copy | Branch `seo/priority-3-makes` |
| Program | The 6 original category guides brought up to the full standard (all 16 now complete) | Branch `seo/program` |
| Program | Page-specific Open Graph and Twitter tags on every indexable page; meta descriptions 120–160 characters; breadcrumb markup on hub, business and policy pages | Branch `seo/program` |
| Program | GA4 lead measurement: `generate_lead`, `quote_cta_click`, `phone_call_click`; the Ads call conversion is unchanged | Branch `seo/program` |
| Program | 5 guides and the `/guides` hub, with `Article` markup, linked from categories, `/fitment`, `/parts`, the home page and the footer | Branch `seo/program` |
| Program | `/parts` links to all 26 make pages; homepage heading text fix | Branch `seo/program` |
| Program | Keyword map, competitor analysis, technical audit, measurement plan, authority plan, roadmap | Branch `seo/program` |

## Remaining (needs the owner, access or data)

- [ ] **Deploy:** merge the PRs and deploy. This needs the owner's approval.
- [ ] **Search Console:** submit the sitemap, request indexing and record the baseline.
- [ ] **GA4:** mark `generate_lead` as a key event and add the custom dimensions.
- [ ] **PageSpeed and Core Web Vitals:** run PageSpeed Insights and check field data. The API quota was exhausted during the audit.
- [ ] **Mechanic review:** the 12 part-type pages and the brake, overheating and no-start guides.
- [ ] **Brands:** confirm sourced brands per part type, which unlocks indexable brand pages.
- [ ] **Google Business Profile:** decide whether the business is eligible.
- [ ] **Search volumes:** add verified volumes to `keyword-map.md` from Search Console or Keyword Planner.
- [ ] **Redirect chain:** optional Vercel domain change so the bare domain redirects in one hop.
