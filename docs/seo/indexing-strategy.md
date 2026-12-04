# Indexing strategy and technical SEO audit

Last reviewed: December 2, 2026. Canonical host: `https://www.rockautotec.com` (the apex `rockautotec.com` 301-redirects to www in `next.config.ts`).

## What we want Google to index

| Page type | Indexed | In sitemap | Why |
| --- | --- | --- | --- |
| Home `/` | Yes | Yes | Main brand and service page. |
| Catalog hub `/parts` | Yes | Yes | Links to every category. |
| Category `/category/[slug]` (16) | Yes | Yes | Main landing pages for part searches such as "brake parts". All 16 have a fitment guide (`CATEGORY_GUIDES` in `lib/category-content.ts`). The ten added in SEO Priority 2 also explain each catalog part type and list buying considerations. |
| Part-type landing pages `/category/[slug]/[type]` (12) | Yes | Yes | Landing pages for part-type searches such as "brake pads" or "front pad". Content lives in `lib/part-type-content.ts`. See "Part-type landing pages" below. |
| Vehicle make `/make/[make]` (26) | Yes | Yes | Landing pages for "Ford parts" style searches. Since SEO Priority 3, each has make-specific copy (`lib/makes.ts`), model cards that open the homepage quote form prefilled with the make and model, and links to categories chosen for trucks, EVs or other vehicles. |
| Brand `/brand/[brand]` (10) | **No** (`noindex, follow`) | No | No brand × part-type combination is supplier-confirmed yet, so brand pages show no listings (only "Brand options are confirmed in your quote"). Kept out of the index until supplier-confirmed data exists; then add it to `lib/verified-listings.ts` and re-index. |
| Business pages `/fleet`, `/fitment`, `/about`, `/contact`, `/reviews` | Yes | Yes | Genuine information about how the service works. |
| Policy pages (shipping, returns, refunds, warranty, SMS terms, privacy, terms) | Yes | Yes | Needed for trust and for merchant and SMS reviews. |
| Guides `/guides` and `/guides/[slug]` (1 + 5) | Yes | Yes | Buying and fitment guides (`lib/guides.ts`) with `Article` and `BreadcrumbList` markup. See `content-plan.md`. |
| `/credits` | Yes | No | Image attributions. Fine to index, but not a search landing page. |
| Sourcing listings `/part/[id]` (~1,610) | **No** (`noindex, follow`; unverified ones redirect) | No | See below. Every listing is currently unverified, so each URL temporarily (307) redirects to its part-type landing page or category part-type view. |
| Filtered or paginated views (`?type=`, `?brand=`, `?category=`, `?page=`, vehicle params) | Canonical points to the clean URL | No | Avoids duplicate URLs for the same content. `?type=` for the 12 landing-page part types 308-redirects to the landing page instead. |
| `/search` | No (`noindex, follow`, and disallowed in robots.txt) | No | Internal search results. |
| `/admin/*`, `/quote/*`, `/orders`, `/cart`, `/checkout`, `/login`, `/profile`, `/api/*` | No (noindex metadata or `X-Robots-Tag`, and disallowed in robots.txt) | No | Private or transactional pages. |

### Why sourcing listings are `noindex, follow`

The catalog in `lib/catalog.ts` is generated from 161 part-type templates multiplied by 10 brands, which gives about 1,610 pages. On any two listings of the same part type, only the brand name, listing reference and manufacturer line differ. None of them has a price, stock level, part number or vehicle fitment, by design. Google treats large sets of near-identical template pages as thin or doorway content, and that can drag down how the whole site is assessed.

The listings therefore:
- are hidden while their brand × part-type combination is not supplier-confirmed (`lib/verified-listings.ts`, currently empty): they're not shown on category, brand or search pages, and their URLs temporarily (307) redirect to the part type. A verified listing is shown and works as before;
- are `noindex, follow`, so Google still follows their links to categories, brands and policies;
- were removed from the sitemap. Previously they made up 1,610 of the sitemap's 1,677 URLs; the sitemap had 68 after that change. It now has 74: 14 business and policy pages, the guides hub and 5 guides, 16 categories, 26 vehicle makes and 12 part-type landing pages.

**Impact:** any `/part/...` URLs Google has already indexed will drop out of results over the coming weeks. Search traffic for part types should go to the part-type landing pages and category pages instead. Reverse this for an individual listing only if it gains genuinely unique content, such as a verified part number, specifications and a fitment list.

**Search Console review (December 2026).** About 66 `/part/` URLs had impressions over three months; the best had 88 and 55 impressions with 1 click each. The decision above was re-checked against this data and kept:
- Until November 30, 2026 these URLs showed the old generated catalog, with invented "OEM" and interchange numbers, prices, ratings, stock and fitment, so most of those impressions were for content that no longer exists and was not accurate.
- Today's listings share 89–99% of their wording; only the brand name, manufacturer line and listing reference differ.
- The top page (`/part/10004`, "Gates Brake Pad Set – Front") is one of the brand × part-type combinations flagged as likely incorrect below.

### Part-type landing pages

Twelve indexable pages answer part-type searches that the noindexed listings used to pick up:

| URL | Part type |
| --- | --- |
| `/category/brakes/brake-pads` | Brake Pads |
| `/category/brakes/brake-rotors` | Brake Rotors |
| `/category/brakes/brake-calipers` | Brake Calipers |
| `/category/suspension/shocks` | Shocks |
| `/category/suspension/struts` | Struts |
| `/category/suspension/control-arms` | Control Arms |
| `/category/suspension/ball-joints` | Ball Joints |
| `/category/suspension/wheel-bearings` | Wheel Bearings |
| `/category/electrical/alternators` | Alternators |
| `/category/electrical/starters` | Starters |
| `/category/cooling/radiators` | Radiators |
| `/category/cooling/thermostats` | Thermostats |

- **Content:** 255–326 words of copy written for each page, covering what changes the part, how it's fitted or replaced, symptoms, and what to send for a quote. General fitment knowledge only; `tests/seo-content.test.mts` enforces at least 250 words, no repeated sentences, unique titles and descriptions, and no price, stock, guarantee, mileage or part-number claims.
- **Brands:** no brand listings are shown until the owner confirms which brands RockAutoTec sources for each part type (`confirmedBrands` in `lib/part-type-content.ts`). Until then the page shows "Brand options are confirmed in your quote."
- **Redirects:** `/category/[slug]?type=<part type>` 308-redirects to the landing page (case-insensitive), keeping `brand`, `year`, `make` and `model` and dropping `page`. Other part types keep the filter view. Slugs are permanent; renaming one later needs another redirect.
- **Links:** category part-type cards and chips, the homepage parts carousel, and the breadcrumb and "See all …" link on the matching listing pages all point to the landing pages. Each landing page links to its category, `/fitment` and two or three related landing pages.
- **Sitemap:** 74 URLs in total, including these 12 (brand pages are excluded, see the table above).
- **Pending mechanic review:** all 12 pages have `reviewStatus: "pending-mechanic-review"`. Nothing on the site claims the content is technically verified; change the status only after someone with hands-on repair experience has signed it off.
- **Core returns:** the alternator and starter pages say the core charge, return deadline, return shipping and condition are stated in each quote, and the charge is refunded only after the supplier accepts the core.

### Structured data

| Schema | Where | Notes |
| --- | --- | --- |
| `Organization` and `WebSite` | Every page (`app/layout.tsx`) | Previously `AutoPartsStore`. That type is a LocalBusiness and implies a physical store with a public address and opening hours, which RockAutoTec doesn't have. Only name, legal name, URL, phone and email are stated, all of them shown on the site. |
| `BreadcrumbList` | Category, brand, make and part pages | Matches each page's visible breadcrumb. |
| Not used | — | No `Product`, `Offer`, `AggregateRating` or `Review` markup. The listings have no price or confirmed availability, and published reviews don't yet support an aggregate rating. Add `Review` or `AggregateRating` only once there are approved reviews, and only on a page that shows them. |

## Accuracy review of public claims

The whole public site (`app/`, `components/`, `lib/`) was searched for in-stock, same-day, guaranteed, free-shipping, founding-year ("since…"), OEM-number, rating, award, certification and timing claims.

**Clean:** there are no "in stock", "same-day shipping", "free shipping", "since 20xx", ratings or certification claims. The shipping page explicitly says no inventory is held and delivery dates are estimates. Listings state that the listing reference is not an OEM number.

**Fixed on this branch:**

| Where | Was | Now | Why |
| --- | --- | --- | --- |
| Site description (`app/layout.tsx`) | "Every part is VIN-checked" | "Fitment is checked against your VIN or vehicle details" | Fitment is checked against a VIN *or* year/make/model/engine (see the part page and `/fitment`), so "every part is VIN-checked" overstated it. |
| My Garage (`components/my-garage.tsx`) | "Save multiple vehicles for instant fitment checks across the site." | "Save your vehicles on this device so their details are handy when you request a quote." | The saved vehicle is stored only in the browser and isn't used anywhere else on the site. No fitment check happens. |
| My Garage, empty state | "Add one to get fitment confirmation on every part page." | "Add one to keep its year, make, model and engine to hand. A specialist confirms fitment in your quote." | Same reason. |

**Owner decisions applied (December 2026):**

1. **Brand × part-type combinations.** All unverified combinations are hidden (none are supplier-confirmed yet). Brand pages stay noindex. Add confirmed combinations to `lib/verified-listings.ts` only from supplier data.
2. **Fitment Guarantee.** Our fitment error: correct replacement part plus prepaid return label, no restocking fee; if the replacement can't be sourced, a refund for the part only. Reported within 7 calendar days after delivery. Customer's own wrong details or wrong order: standard return policy and any applicable restocking fee.
3. **OEM wording.** Homepage heading changed to "OEM parts on request".
4. **Shipping timings.** No general processing or transit estimate is published (no supplier dispatch records support one); each quotation states its own timeline. YunExpress removed from the carrier list. Customer reporting deadlines are in calendar days.

## Other findings

- **Robots.txt** is correct for private routes. `/search` is both disallowed and `noindex`, so Google never sees the noindex, but it also won't crawl it. This is acceptable.
- **Make pages (fixed in SEO Priority 3, December 2026):** they used to send 26–48 model and year links each to the blocked `/search`, showed the same unverified 2000–2025 range for every model, and listed the Ram Rampage, which isn't sold in the US. Now each page has one "Search all … parts" link to `/search`. Model cards link to the homepage quote form (`/?make=…&model=…#check-availability`, whose canonical is `/`). No model years are shown. The model lists were checked against NHTSA vPIC for model years 2000–2027. Category links point to the clean `/category/[slug]` URLs, all-electric makes don't link to engine-only categories or part types, and the breadcrumb is Home › {Make} parts. Building per-model pages still isn't recommended until there's unique model content, because they'd be thin.
- **Headings:** every indexable template has exactly one `<h1>` (verified in the built HTML).
- **Image alt text:** product, category and part images have descriptive alt text. The two empty `alt=""` images (the category-grid tiles and the page-hero background) are decorative, with the label shown as text next to them, which is correct.
- **Social metadata:** a default Open Graph and Twitter image is set site-wide, with page-specific OG titles on category and part pages.
- **Performance:** images use `next/image` with `sizes`, and fonts use `display: swap`. Field Core Web Vitals can only be measured once Search Console has data. See `search-readiness-checklist.md`.
