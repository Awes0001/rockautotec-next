# Indexing strategy and technical SEO audit

Last reviewed: December 2, 2026. Canonical host: `https://www.rockautotec.com` (the apex `rockautotec.com` 301-redirects to www in `next.config.ts`).

## What we want Google to index

| Page type | Indexed | In sitemap | Why |
| --- | --- | --- | --- |
| Home `/` | Yes | Yes | Main brand and service page. |
| Catalog hub `/parts` | Yes | Yes | Links to every category. |
| Category `/category/[slug]` (16) | Yes | Yes | Main landing pages for part searches such as "brake parts". Six have a fitment guide (brakes, suspension, engine, cooling, electrical, drivetrain/transmission). |
| Part-type landing pages `/category/[slug]/[type]` (12) | Yes | Yes | Landing pages for part-type searches such as "brake pads" or "front pad". Content lives in `lib/part-type-content.ts`. See "Part-type landing pages" below. |
| Vehicle make `/make/[make]` (26) | Yes | Yes | Landing pages for "Ford parts" style searches, with model and category links. |
| Brand `/brand/[brand]` (10) | **No** (`noindex, follow`) | No | Each brand page lists every catalog part type under that brand, and many of those brand × part-type combinations are not supplier-confirmed (for example "Gates Brake Pad Set"). Kept usable for visitors but out of the index until the owner confirms which brands are sourced for which parts; then restrict the catalog and re-index. |
| Business pages `/fleet`, `/fitment`, `/about`, `/contact`, `/reviews` | Yes | Yes | Genuine information about how the service works. |
| Policy pages (shipping, returns, refunds, warranty, SMS terms, privacy, terms) | Yes | Yes | Needed for trust and for merchant and SMS reviews. |
| `/credits` | Yes | No | Image attributions. Fine to index, but not a search landing page. |
| Sourcing listings `/part/[id]` (~1,610) | **No** (`noindex, follow`) | No | See below. |
| Filtered or paginated views (`?type=`, `?brand=`, `?category=`, `?page=`, vehicle params) | Canonical points to the clean URL | No | Avoids duplicate URLs for the same content. `?type=` for the 12 landing-page part types 308-redirects to the landing page instead. |
| `/search` | No (`noindex, follow`, and disallowed in robots.txt) | No | Internal search results. |
| `/admin/*`, `/quote/*`, `/orders`, `/cart`, `/checkout`, `/login`, `/profile`, `/api/*` | No (noindex metadata or `X-Robots-Tag`, and disallowed in robots.txt) | No | Private or transactional pages. |

### Why sourcing listings are `noindex, follow`

The catalog in `lib/catalog.ts` is generated from 161 part-type templates multiplied by 10 brands, which gives about 1,610 pages. On any two listings of the same part type, only the brand name, listing reference and manufacturer line differ. None of them has a price, stock level, part number or vehicle fitment, by design. Google treats large sets of near-identical template pages as thin or doorway content, and that can drag down how the whole site is assessed.

The listings therefore:
- stay live and work exactly as before: they're linked from category and brand pages and the quote buttons work;
- are `noindex, follow`, so Google still follows their links to categories, brands and policies;
- were removed from the sitemap. Previously they made up 1,610 of the sitemap's 1,677 URLs; the sitemap now has 68: 14 business and policy pages, 16 categories, 26 vehicle makes and 12 part-type landing pages.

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
- **Sitemap:** 68 URLs in total, including these 12 (brand pages are excluded, see the table above).
- **Before publishing:** the copy should be reviewed by someone with hands-on repair experience.
- **Owner to confirm:** the alternator and starter pages say "ask us whether a core return applies". Confirm this matches how core returns will be handled.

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

**Needs an owner decision (not changed):**

1. **Brand × part-type combinations in the catalog.** Every part type is listed under all 10 brands, which produces listings such as "NGK Brake Pad Set", "Monroe Alternator" or "Motorcraft" parts for non-Ford vehicles. Several of these brands don't make those products. Each page includes a disclaimer, but the listing title itself is an unsupported claim. **Proposed fix:** restrict each brand to the product lines it actually makes, or that you actually source from it. This needs your supplier list, so it hasn't been changed. Until then the listing pages and the brand pages are noindex, which limits search exposure but not on-site visibility.
2. **"Fitment Guarantee"** (`/fitment#guarantee`, linked from the footer, returns and terms). It's a defined policy with terms, but `docs/owner-confirmations.md` lists guarantee wording among the claims needing confirmation. Confirm that the stated process (prepaid return label, no restocking fee for a wrong-fit part when the details supplied were correct) is how you'll actually handle it.
3. **"Genuine OEM parts" card on the homepage** (`components/home/oem-aftermarket.tsx`). The supporting text is accurate ("quote the OEM part where our suppliers can provide it"), but the heading could read as an inventory claim. Possible alternative: **"OEM parts on request"**.
4. **Policy timings** (1–3 business-day processing, 2–7 day transit, and so on). These are already listed as unconfirmed in `docs/owner-confirmations.md`.

## Other findings

- **Robots.txt** is correct for private routes. `/search` is both disallowed and `noindex`, so Google never sees the noindex, but it also won't crawl it. This is acceptable.
- **Make pages** send most model and year links to `/search?…`, which is blocked. Crawlers reach categories and other makes, but the model links pass no SEO value. Building per-model pages isn't recommended until there's unique model content, because they'd be thin.
- **Headings:** every indexable template has exactly one `<h1>` (verified in the built HTML).
- **Image alt text:** product, category and part images have descriptive alt text. The two empty `alt=""` images (the category-grid tiles and the page-hero background) are decorative, with the label shown as text next to them, which is correct.
- **Social metadata:** a default Open Graph and Twitter image is set site-wide, with page-specific OG titles on category and part pages.
- **Performance:** images use `next/image` with `sizes`, and fonts use `display: swap`. Field Core Web Vitals can only be measured once Search Console has data. See `search-readiness-checklist.md`.
