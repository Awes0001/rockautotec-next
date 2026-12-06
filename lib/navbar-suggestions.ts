import { CATEGORY_SLUGS, type Category } from "./catalog";
import { searchPartTypes, searchProducts } from "./search";
import { landingForPartType, partTypeHref } from "./part-type-content";

export interface NavSuggestion {
  key: string;
  href: string;
  title: string;
  subtitle: string;
  category: Category;
}

/**
 * Header search suggestions: supplier-confirmed listings first, then brand-free part types.
 * Loaded on demand by components/navbar.tsx (dynamic import) so the catalog, search index and
 * landing-page content stay out of every page's initial JavaScript.
 */
export function navbarSuggestions(query: string): NavSuggestion[] {
  if (query.trim().length < 2) return [];
  return [
    ...searchProducts(query).map(({ product: p }) => ({
      key: `p-${p.id}`,
      href: `/part/${p.id}`,
      title: p.name,
      subtitle: `${p.brand} · ${p.partType}`,
      category: p.category,
    })),
    ...searchPartTypes(query).map(({ category, partType }) => {
      const landing = landingForPartType(category, partType);
      return {
        key: `t-${category}-${partType}`,
        href: landing ? partTypeHref(landing) : `/category/${CATEGORY_SLUGS[category]}?type=${encodeURIComponent(partType)}`,
        title: partType,
        subtitle: `${category} · brand options confirmed in your quote`,
        category,
      };
    }),
  ].slice(0, 6);
}
