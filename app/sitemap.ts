import type { MetadataRoute } from "next";
import { ALL_PRODUCTS, CATEGORIES, CATEGORY_SLUGS as CATALOG_CATEGORY_SLUGS, BRAND_SLUGS } from "@/lib/catalog";
import { MAKE_SLUGS } from "@/lib/makes";
import { BUSINESS } from "@/lib/business";

const BASE_URL = BUSINESS.siteUrl;

const CATEGORY_SLUGS = CATEGORIES.map((cat) => CATALOG_CATEGORY_SLUGS[cat]);

const STATIC_PAGES: MetadataRoute.Sitemap = [
  { url: BASE_URL,              changeFrequency: "daily",   priority: 1.0 },
  { url: `${BASE_URL}/parts`,   changeFrequency: "weekly",  priority: 0.9 },
  // Business pages
  { url: `${BASE_URL}/about`,    changeFrequency: "monthly", priority: 0.6 },
  { url: `${BASE_URL}/contact`,  changeFrequency: "monthly", priority: 0.6 },
  { url: `${BASE_URL}/fleet`,    changeFrequency: "monthly", priority: 0.7 },
  { url: `${BASE_URL}/fitment`,  changeFrequency: "monthly", priority: 0.7 },
  // Policy pages
  { url: `${BASE_URL}/shipping`, changeFrequency: "monthly", priority: 0.5 },
  { url: `${BASE_URL}/returns`,  changeFrequency: "monthly", priority: 0.5 },
  { url: `${BASE_URL}/refunds`,  changeFrequency: "monthly", priority: 0.5 },
  { url: `${BASE_URL}/sms-terms`, changeFrequency: "monthly", priority: 0.4 },
  { url: `${BASE_URL}/warranty`, changeFrequency: "monthly", priority: 0.5 },
  { url: `${BASE_URL}/privacy`,  changeFrequency: "yearly",  priority: 0.3 },
  { url: `${BASE_URL}/terms`,    changeFrequency: "yearly",  priority: 0.3 },
  { url: `${BASE_URL}/reviews`,  changeFrequency: "weekly",  priority: 0.5 },
  { url: `${BASE_URL}/credits`,  changeFrequency: "yearly",  priority: 0.2 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const categoryPages: MetadataRoute.Sitemap = CATEGORY_SLUGS.map((slug) => ({
    url: `${BASE_URL}/category/${slug}`,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  const makePages: MetadataRoute.Sitemap = MAKE_SLUGS.map((slug) => ({
    url: `${BASE_URL}/make/${slug}`,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const brandPages: MetadataRoute.Sitemap = BRAND_SLUGS.map((slug) => ({
    url: `${BASE_URL}/brand/${slug}`,
    changeFrequency: "weekly",
    priority: 0.75,
  }));

  const partPages: MetadataRoute.Sitemap = ALL_PRODUCTS.map((p) => ({
    url: `${BASE_URL}/part/${p.id}`,
    changeFrequency: "monthly",
    priority: 0.5,
  }));

  return [...STATIC_PAGES, ...categoryPages, ...makePages, ...brandPages, ...partPages];
}
