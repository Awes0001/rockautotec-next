import type { MetadataRoute } from "next";
import { BRAND_SLUGS, CATEGORIES, CATEGORY_SLUGS, getProductsByBrand } from "@/lib/catalog";
import { MAKE_SLUGS } from "@/lib/makes";
import { absoluteUrl } from "@/lib/seo";
import { PART_TYPE_PAGES, partTypeHref } from "@/lib/part-type-content";
import { GUIDES } from "@/lib/guides";

/**
 * Sitemap of the pages we want Google to index — see docs/seo/indexing-strategy.md.
 *
 * Included: home, catalog hub, category and vehicle make landing pages, the parts guides
 * (lib/guides.ts), the 12 part-type landing
 * pages (lib/part-type-content.ts), and the business and policy pages customers rely on.
 *
 * Deliberately excluded:
 * - /brand/[brand] pages without owner-confirmed part types (`noindex, follow`).
 * - /part/[id] sourcing listings (~1,600 template pages that differ only by brand name). They are
 *   `noindex, follow`, still linked from category and brand pages, and fully usable by visitors.
 * - Filtered/paginated views (?type=, ?brand=, ?page=, vehicle params) — they canonicalize to the clean URL;
 *   ?type= views for the 12 landing-page part types 308-redirect to the landing page.
 * - /credits (image attributions; indexable, but not a search landing page).
 * - Private and transactional routes (/admin, /quote, /orders, /cart, /checkout, /login, /search),
 *   which are noindex and/or disallowed in robots.txt.
 *
 * Google ignores <priority> and <changefreq>, and <lastmod> is omitted because the pages don't
 * track a reliable modification date (a wrong lastmod is worse than none).
 */
const STATIC_PATHS = [
  "/",
  "/parts",
  "/fleet",
  "/fitment",
  "/part-number",
  "/how-it-works",
  "/guides",
  "/about",
  "/contact",
  "/reviews",
  "/shipping",
  "/returns",
  "/refunds",
  "/warranty",
  "/sms-terms",
  "/privacy",
  "/terms",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...STATIC_PATHS,
    ...CATEGORIES.map((cat) => `/category/${CATEGORY_SLUGS[cat]}`),
    ...MAKE_SLUGS.map((slug) => `/make/${slug}`),
    ...PART_TYPE_PAGES.map((page) => partTypeHref(page)),
    // Brand pages with owner-confirmed part types (lib/verified-listings.ts); the rest stay noindex.
    ...BRAND_SLUGS.filter((slug) => getProductsByBrand(slug).length > 0).map((slug) => `/brand/${slug}`),
  ];
  const guideEntries = GUIDES.map((g) => ({
    url: absoluteUrl(`/guides/${g.slug}`),
    // Guide content tracks its real last-updated date; pass it to search engines.
    lastModified: new Date(`${g.updated}T00:00:00.000Z`),
  }));
  return [...paths.map((path) => ({ url: absoluteUrl(path) })), ...guideEntries];
}
