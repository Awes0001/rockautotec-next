import { BUSINESS } from "@/lib/business";

/** Absolute URL on the canonical production host (www). Paths must start with "/". */
export function absoluteUrl(path: string): string {
  return path === "/" ? BUSINESS.siteUrl : `${BUSINESS.siteUrl}${path}`;
}

/**
 * BreadcrumbList JSON-LD matching the breadcrumb trail shown on the page.
 * Each item is [visible label, path]; the last item is the current page.
 */
export function breadcrumbJsonLd(items: [name: string, path: string][]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [["Home", "/"] as [string, string], ...items].map(([name, path], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: absoluteUrl(path),
    })),
  };
}

/** Serialize JSON-LD for a <script type="application/ld+json">, escaping "<" so content can't close the tag. */
export function jsonLdString(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
