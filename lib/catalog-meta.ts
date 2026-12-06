/**
 * lib/catalog-meta.ts
 * Category and brand names, slugs and icons: the small, data-free part of the catalog. Client
 * components (navbar, footer) import this instead of lib/catalog.ts so the generated listings
 * aren't shipped and built in every page's JavaScript. lib/catalog.ts re-exports all of it.
 *
 * Pure module (no imports) so the unit tests can load it directly.
 */

// ─── Categories ────────────────────────────────────────────────────────────────

export const CATEGORIES = [
  "Brakes", "Suspension", "Engine", "Cooling", "Electrical",
  "Fuel System", "Ignition", "Exhaust", "Lighting", "Body Parts",
  "Tires & Wheels", "Performance", "Towing & Hauling", "Climate Control", "Drivetrain",
  "Filters & Maintenance",
] as const;

export type Category = (typeof CATEGORIES)[number];

export const CATEGORY_SLUGS: Record<Category, string> = {
  Brakes: "brakes",
  Suspension: "suspension",
  Engine: "engine",
  Cooling: "cooling",
  Electrical: "electrical",
  "Fuel System": "fuel-system",
  Ignition: "ignition",
  Exhaust: "exhaust",
  Lighting: "lighting",
  "Body Parts": "body-parts",
  "Tires & Wheels": "tires-wheels",
  Performance: "performance",
  "Towing & Hauling": "towing-hauling",
  "Climate Control": "climate-control",
  Drivetrain: "drivetrain",
  "Filters & Maintenance": "filters-maintenance",
};

export const SLUG_TO_CATEGORY: Record<string, Category> = Object.fromEntries(
  (Object.entries(CATEGORY_SLUGS) as [Category, string][]).map(([cat, slug]) => [slug, cat])
);

/** Icon name (lucide-react export) used to render this category — see components/part-icon.tsx */
export const CATEGORY_ICON_NAMES: Record<Category, string> = {
  Brakes: "Disc",
  Suspension: "Gauge",
  Engine: "Settings",
  Cooling: "Thermometer",
  Electrical: "Zap",
  "Fuel System": "Fuel",
  Ignition: "Flame",
  Exhaust: "Wind",
  Lighting: "Lightbulb",
  "Body Parts": "Car",
  "Tires & Wheels": "CircleDot",
  Performance: "Rocket",
  "Towing & Hauling": "Truck",
  "Climate Control": "Snowflake",
  Drivetrain: "Cog",
  "Filters & Maintenance": "Filter",
};

// ─── Brands ────────────────────────────────────────────────────────────────────

export const BRANDS = [
  "Bosch", "Denso", "NGK", "Gates", "Monroe",
  "KYB", "Moog", "ACDelco", "Motorcraft", "Standard Motor Products",
] as const;

export type Brand = (typeof BRANDS)[number];

export const MANUFACTURER_NAMES: Record<Brand, string> = {
  Bosch: "Robert Bosch LLC",
  Denso: "Denso International America, Inc.",
  NGK: "NGK Spark Plugs (U.S.A.), Inc.",
  Gates: "Gates Corporation",
  Monroe: "Tenneco Inc. (Monroe)",
  KYB: "KYB Americas Corporation",
  Moog: "Federal-Mogul Motorparts (MOOG)",
  ACDelco: "General Motors LLC (ACDelco)",
  Motorcraft: "Ford Motor Company (Motorcraft)",
  "Standard Motor Products": "Standard Motor Products, Inc.",
};



export function brandSlug(brand: string): string {
  return brand.toLowerCase().replace(/\s+/g, "-");
}

export const BRAND_SLUGS: string[] = BRANDS.map(brandSlug);

export const BRAND_DISPLAY_NAMES: Record<string, string> = Object.fromEntries(
  BRANDS.map((b) => [brandSlug(b), b])
);
