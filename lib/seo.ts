import { BUSINESS } from "@/lib/business";

/** Absolute URL on the canonical production host (www). Paths must start with "/". */
export function absoluteUrl(path: string): string {
  const origin = BUSINESS.siteUrl.replace(/\/+$/, "");
  return path === "/" ? `${origin}/` : `${origin}${path}`;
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

/** Default share image (Open Graph and Twitter), also used by the root layout. */
export const DEFAULT_SHARE_IMAGE = {
  url: "/images/hero-performance-garage.webp",
  width: 1600,
  height: 1067,
  alt: "Performance car in a workshop garage",
};

/**
 * Title, description, canonical and matching Open Graph / Twitter tags for one page.
 * Next.js replaces (doesn't merge) the layout's `openGraph` and `twitter` objects when a page sets
 * its own, and without them a page shares the home page's title, description and URL. Use this on
 * every indexable page so the shared card always matches the page.
 */
export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }) {
  const shareTitle = `${title} | RockAutoTec`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website" as const,
      locale: "en_US",
      siteName: "RockAutoTec",
      url: path,
      title: shareTitle,
      description,
      images: [DEFAULT_SHARE_IMAGE],
    },
    twitter: { card: "summary_large_image" as const, title: shareTitle, description, images: [DEFAULT_SHARE_IMAGE.url] },
  };
}
