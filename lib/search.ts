/**
 * lib/search.ts
 * Scored search over the sourcing listings: listing reference, brand, part
 * type, category and name. Part numbers that aren't in the catalog are
 * handled by the quote request flow instead.
 */

import { CATEGORIES, LISTED_PRODUCTS, getPartTypesByCategory, type Category, type Product } from "./catalog";

export interface PartTypeResult {
  category: Category;
  partType: string;
  score: number;
}

/**
 * Brand-independent search over part types ("brake pads", "alternator", "cooling").
 * Used while brand listings are hidden pending supplier confirmation.
 */
export function searchPartTypes(query: string): PartTypeResult[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const singular = (s: string) => s.replace(/s$/, "");
  const words = q.split(/\s+/).filter(Boolean);
  const results: PartTypeResult[] = [];
  for (const category of CATEGORIES) {
    const cat = category.toLowerCase();
    for (const partType of getPartTypesByCategory(category)) {
      const type = partType.toLowerCase();
      let score = 0;
      if (type === q || singular(type) === singular(q)) score = 100;
      else if (type.includes(q)) score = 80;
      else if (words.every((w) => `${type} ${cat}`.includes(singular(w)))) score = 60;
      if (score > 0) results.push({ category, partType, score });
    }
  }
  return results.sort((a, b) => b.score - a.score || a.partType.localeCompare(b.partType));
}

export interface SearchResult {
  product: Product;
  matchType: "reference" | "part-type" | "brand" | "category" | "name";
  score: number;
}

export function searchProducts(query: string): SearchResult[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const qClean = q.replace(/[-\s]/g, "");
  const words = q.split(/\s+/).filter(Boolean);

  const results: SearchResult[] = [];
  // Only supplier-confirmed listings are searchable (see lib/verified-listings.ts).
  for (const product of LISTED_PRODUCTS) {
    const sku = product.sku.toLowerCase();
    const name = product.name.toLowerCase();
    const brand = product.brand.toLowerCase();
    const partType = product.partType.toLowerCase();
    const category = product.category.toLowerCase();
    const haystack = `${name} ${brand} ${partType} ${category}`;

    let score = 0;
    let matchType: SearchResult["matchType"] = "name";
    if (sku === qClean) { score = 100; matchType = "reference"; }
    else if (qClean.length >= 4 && sku.includes(qClean)) { score = 80; matchType = "reference"; }
    else if (partType === q || partType.replace(/s$/, "") === q.replace(/s$/, "")) { score = 70; matchType = "part-type"; }
    else if (name.includes(q)) { score = 60; matchType = "name"; }
    else if (words.every((w) => haystack.includes(w))) {
      score = 50;
      matchType = brand.includes(q) ? "brand" : category.includes(q) ? "category" : "name";
    }
    if (score > 0) results.push({ product, matchType, score });
  }
  return results.sort((a, b) => b.score - a.score || a.product.id - b.product.id);
}
