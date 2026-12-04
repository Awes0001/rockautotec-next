# Competitor analysis (US auto parts)

**Date:** December 4, 2026.

**Method:**
- Direct page fetches. AutoZone, O'Reilly, NAPA, CarParts.com and PartsGeek blocked automated requests (403/410), and Advance Auto Parts showed a maintenance page.
- So most observations come from Google's indexed results for those sites, plus RockAuto's own page.
- **No traffic, ranking or revenue estimates are given.** None were available from a verifiable source.

## What the large retailers do

| Site | Observed structure | Source |
| --- | --- | --- |
| RockAuto | One catalog URL per make (`/en/parts/ford`); title "FORD \| Shop Now at RockAuto"; description built around price, catalog speed and manufacturer warranty. Very little editorial copy on catalog pages. | Direct fetch, Dec 4, 2026 |
| Advance Auto Parts | `/find/` landing pages for make + model ("Ford F-150 Parts"), make + model + year ("2013 Ford F-150 Car Parts & Accessories"), and variants such as "F-150 Heritage". Pages list live products with prices. | Google results for "Advance Auto Parts Ford F-150 parts page" |
| O'Reilly Auto Parts | Model pages (`/ford-f-150-parts`) linking to model + part-type pages (F-150 brake pads, rotors, starters). A separate "How-To Hub" with buying guides, for example "best brake pads". | Google results |
| AutoZone | Product pages ask the shopper to "Add Your Vehicle" before confirming fit. Product copy includes installation tips such as replacing hardware with pads. | Google results |
| Walmart | Model directory pages (`/c/auto-directory/parts/ford/f-150`). | Google results |

## What that means for RockAutoTec

1. **Don't copy the model × year × part grid.** The big retailers can build millions of make, model and year pages because each one lists real inventory with prices and fitment data. RockAutoTec quotes each request individually and has no fitment database or public prices. The same pages here would be thin doorway pages, which Google demotes. That's why the site has 26 make pages, 16 category pages and 12 part-type pages, and no model pages. See `content-plan.md`.
2. **Win on explanation and on the quote experience.** The retailers' catalog pages carry almost no explanation. RockAutoTec's pages explain what decides fitment and what to send, which is the business's real difference:
   - category guides covering every part type;
   - make pages that say what changes parts within a lineup;
   - guides on VIN fitment and OEM vs aftermarket.
3. **Guides are a proven format.** O'Reilly runs a how-to hub. Guides can rank for research queries that catalog pages don't, such as "brake calipers sticking" or "how to find vin number on car", and they pass internal links to the commercial pages.
4. **Target the queries the retailers serve badly:**
   - fleet and repair-shop sourcing (multi-vehicle, VIN lists);
   - OEM part-number requests;
   - discontinued or hard-to-find parts.

   These fit a quote-first service better than a cart. Expanding `/fleet` is on the content plan, but only with real account terms.
5. **Don't compete on what RockAutoTec can't honestly claim.** Avoid store locations ("near me"), price ("lowest price", "cheap"), and delivery speed (same-day, next-day).

## Revisit

Repeat this review every six months, or sooner if Search Console shows a competitor's domain taking over queries the site used to rank for. Use a paid tool (Ahrefs, Semrush) only if the budget allows. Its traffic estimates are modelled, not measured, so label them that way.
