import { BUSINESS } from "@/lib/business";
import { BRAND_DISPLAY_NAMES, BRAND_SLUGS, CATEGORIES, CATEGORY_SLUGS, getProductsByBrand } from "@/lib/catalog";
import { CATEGORY_SEO } from "@/lib/category-content";
import { GUIDES } from "@/lib/guides";
import { MAKES } from "@/lib/makes";
import { PART_TYPE_PAGES, partTypeHref } from "@/lib/part-type-content";
import { absoluteUrl } from "@/lib/seo";

/**
 * /llms.txt — a plain-Markdown summary of the site for AI assistants and answer engines
 * (format: https://llmstxt.org). Built from the same data as the pages and the sitemap, so it
 * lists only indexable pages and stays in sync when guides or landing pages are added.
 * Same content rules as the pages: no prices, stock, delivery times or guarantees.
 */
export const dynamic = "force-static";

function link(label: string, path: string, note?: string): string {
  return `- [${label}](${absoluteUrl(path)})${note ? `: ${note}` : ""}`;
}

export function GET() {
  const lines = [
    `# ${BUSINESS.name}`,
    "",
    `> ${BUSINESS.name} (operated by ${BUSINESS.legalName}) sources OEM and aftermarket auto parts for cars, trucks, SUVs, fleets and classic vehicles across the United States. Customers send a VIN or year, make and model; a parts specialist confirms fitment, price and availability in an individual quote before anything is charged.`,
    "",
    "Key facts:",
    "",
    "- Service area: United States.",
    "- How ordering works: request a quote online or by phone; prices and availability are given per quote, not listed on the site.",
    "- Strengths: VIN-matched parts sourcing, OEM and aftermarket options, older and discontinued makes, parts for repair shops and fleets.",
    `- Contact: ${BUSINESS.phoneDisplay}, or a quote request on the website.`,
    "",
    "## Start here",
    "",
    link("Home", "/", "overview and quote form"),
    link("All parts categories", "/parts"),
    link("Fitment and VIN help", "/fitment", "how fitment is confirmed before quoting"),
    link("OEM part number search", "/part-number", "which car maker a part number format belongs to, and how to get it quoted"),
    link("How ordering works", "/how-it-works", "each step from quote request to delivery, and when payment is taken"),
    link("Fleet and repair shop sourcing", "/fleet"),
    link("Parts guides", "/guides"),
    "",
    "## Guides",
    "",
    ...GUIDES.map((g) => link(g.h1, `/guides/${g.slug}`, g.description)),
    "",
    "## Part types",
    "",
    ...PART_TYPE_PAGES.map((p) => link(p.h1, partTypeHref(p), p.description)),
    "",
    "## Categories",
    "",
    ...CATEGORIES.map((c) => link(CATEGORY_SEO[c]?.h1 ?? c, `/category/${CATEGORY_SLUGS[c]}`)),
    "",
    "## Parts brands we source",
    "",
    ...BRAND_SLUGS.filter((slug) => getProductsByBrand(slug).length > 0).map((slug) =>
      link(`${BRAND_DISPLAY_NAMES[slug]} parts`, `/brand/${slug}`),
    ),
    "",
    "## Vehicle makes",
    "",
    ...MAKES.map((m) => link(`${m.name} parts`, `/make/${m.slug}`)),
    "",
    "## Policies",
    "",
    link("Shipping", "/shipping"),
    link("Returns", "/returns"),
    link("Warranty", "/warranty"),
    link("Contact", "/contact"),
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
