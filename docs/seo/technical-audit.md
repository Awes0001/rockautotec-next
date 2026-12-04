# Technical SEO audit: December 2026

**Scope:**
- All 74 sitemap URLs, rendered from a local production build. The audit started at 68 URLs; the 6 guide URLs were added during this work.
- Redirects and headers on production.
- Lighthouse, mobile emulation.

**Scripts:** the crawl scripts are not in the repo. The checks they ran are listed below so they can be repeated.

## Results after the fixes in this program

| Check | Result |
| --- | --- |
| Status codes | All 74 sitemap URLs return 200. Unknown makes, categories, part types and guides return 404. |
| Canonicals | Every sitemap URL's canonical equals its own `https://www.rockautotec.com` URL. Filtered and paginated views canonicalize to the clean URL. |
| Indexability | No sitemap URL is `noindex`. `/search`, `/orders`, `/login`, `/cart`, `/checkout`, `/admin`, `/quote/`, `/brand/` and `/part/` are `noindex` and/or blocked by robots.txt, as intended. |
| H1 | Exactly one per page. |
| Titles | Unique, and at most 60 characters with the "\| RockAutoTec" suffix. |
| Meta descriptions | Unique, 120–160 characters, enforced by tests. 12 were 165–206 characters and 2 were about 100; all fixed. |
| Open Graph / Twitter | **Fixed.** Before: 54 pages shared the home page's `og:title`, `og:description` and `og:url`, and category and part-type pages had no `og:image`. In Next.js, a page's `openGraph` object replaces the layout's instead of merging with it. Now every indexable page uses `pageMetadata()` in `lib/seo.ts`, and a test enforces it. |
| Structured data | `Organization` and `WebSite` site-wide. `BreadcrumbList` on every page except the home page, matching the visible breadcrumb. `Article` on guides. No `Product`, `Offer`, `Review` or `LocalBusiness` markup, because there are no public prices, no reviews in schema and no storefront. |
| Internal links | No orphan pages. Every sitemap URL is linked from at least one other sitemap page. Make pages link to `/search` (robots-blocked) only once. |
| Sitemap | 74 URLs: 14 business and policy pages, 6 guide pages, 16 categories, 26 makes and 12 part types. No `lastmod`, because no reliable modification dates are tracked. |
| Redirects | `http://` and the apex domain redirect (308) to `https://www`; trailing slashes 308 to the clean URL; legacy `?type=` category views 308 to part-type pages. |
| Security headers | HSTS (2 years, includeSubDomains), `X-Frame-Options: DENY`, `nosniff`, `Referrer-Policy`, `Permissions-Policy`. |
| Lighthouse SEO | 100 on the home page, a category, a make page and a part-type page. |
| Lighthouse best practices | 100. |
| Lighthouse accessibility | 93–97. The remaining items are colour contrast on some grey text and tap-target size on the home page. |

## Known issues not fixed here

1. **Redirect chain on the bare domain over http.** `http://rockautotec.com` → `https://rockautotec.com` → `https://www.rockautotec.com` takes two hops. Vercel's domain settings could make it one hop. This is a production configuration change, so it's left to the owner. The impact is small.
2. **Mobile performance needs field data.** Local Lighthouse with mobile CPU throttling gave a performance score of 50–68 and Total Blocking Time of 0.7–2.8 s. This machine benchmarks at about 650–700 against Lighthouse's typical reference of 1,000 or more, so these numbers overstate real-world blocking. Even a simple policy-style page (`/credits`) scored similarly, which points to shared site-wide JavaScript rather than one page.
   - CLS was 0 everywhere; LCP was about 4 s under throttling.
   - The home page reported no LCP element, because its hero is an auto-advancing crossfade slideshow.

   **Next step:** run PageSpeed Insights on production (keyless API quota was exhausted during this audit), and check Search Console's Core Web Vitals report once field data exists. If field INP or LCP fails, start with:
   - the home page hero slideshow: render the first slide statically and lazy-load the others;
   - client components in the shared layout: navbar menus, My Garage, the vehicle search and the review trust bar.
3. **Accessibility contrast.** Some `text-zinc-500` text on light grey backgrounds falls just under 4.5:1. Changing it is a site-wide visual change, so it should be agreed with the owner first.
4. **Brand pages** (`/brand/[brand]`) stay `noindex` until the owner confirms which brands are sourced for which part types. See `indexing-strategy.md`.

## Repeat this audit

Repeat it quarterly and after any template change:
- crawl the sitemap;
- check status, canonical, robots, a single H1, title and description lengths, `og:*` tags matching the page, valid JSON-LD and orphan pages;
- run Lighthouse on one page of each template.

The unit tests (`npm test`) already cover the metadata, content and link rules.
