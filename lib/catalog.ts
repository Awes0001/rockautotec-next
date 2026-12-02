import { partTypeImage } from "./part-images";
import { isVerifiedBrandPartType } from "./verified-listings";
/**
 * lib/catalog.ts
 * Single source of truth for the RockAutoTec parts catalog.
 * Sourcing listings are generated deterministically from part-type templates
 * × brands we source. They describe what can be sourced; price, availability
 * and vehicle fitment are confirmed per customer in an individual quotation.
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

const BRAND_CODES: Record<Brand, string> = {
  Bosch: "BSH",
  Denso: "DEN",
  NGK: "NGK",
  Gates: "GAT",
  Monroe: "MON",
  KYB: "KYB",
  Moog: "MOG",
  ACDelco: "ACD",
  Motorcraft: "MTC",
  "Standard Motor Products": "SMP",
};

export function brandSlug(brand: string): string {
  return brand.toLowerCase().replace(/\s+/g, "-");
}

export const BRAND_SLUGS: string[] = BRANDS.map(brandSlug);

export const BRAND_DISPLAY_NAMES: Record<string, string> = Object.fromEntries(
  BRANDS.map((b) => [brandSlug(b), b])
);

// ─── Part-type templates (10 per category × 10 categories = 100 templates) ────

interface PartTemplate {
  category: Category;
  partType: string;
  namePattern: string; // "{brand}" placeholder substituted with brand name
}

const TEMPLATES: PartTemplate[] = [
  // Brakes
  { category: "Brakes", partType: "Brake Pads",        namePattern: "{brand} Brake Pad Set – Front" },
  { category: "Brakes", partType: "Brake Pads",        namePattern: "{brand} Brake Pad Set – Rear" },
  { category: "Brakes", partType: "Brake Rotors",      namePattern: "{brand} Brake Rotor – Front (Each)" },
  { category: "Brakes", partType: "Brake Rotors",      namePattern: "{brand} Brake Rotor – Rear (Each)" },
  { category: "Brakes", partType: "Brake Calipers",    namePattern: "{brand} Brake Caliper – Front" },
  { category: "Brakes", partType: "Brake Drums",       namePattern: "{brand} Brake Drum (Each)" },
  { category: "Brakes", partType: "Brake Shoes",       namePattern: "{brand} Brake Shoe Set – Rear" },
  { category: "Brakes", partType: "Brake Hoses",       namePattern: "{brand} Brake Hose – Front" },
  { category: "Brakes", partType: "Brake Fluid",       namePattern: "{brand} DOT 4 Brake Fluid (32oz)" },
  { category: "Brakes", partType: "ABS Sensors",       namePattern: "{brand} ABS Wheel Speed Sensor" },
  { category: "Brakes", partType: "Brake Hardware",    namePattern: "{brand} Brake Hardware Kit" },

  // Suspension
  { category: "Suspension", partType: "Shocks",         namePattern: "{brand} Shock Absorber – Front (Each)" },
  { category: "Suspension", partType: "Shocks",         namePattern: "{brand} Shock Absorber – Rear (Each)" },
  { category: "Suspension", partType: "Struts",         namePattern: "{brand} Strut Assembly – Front" },
  { category: "Suspension", partType: "Control Arms",   namePattern: "{brand} Control Arm – Front Lower" },
  { category: "Suspension", partType: "Ball Joints",    namePattern: "{brand} Ball Joint – Front Upper" },
  { category: "Suspension", partType: "Steering",       namePattern: "{brand} Tie Rod End – Outer" },
  { category: "Suspension", partType: "Sway Bar",       namePattern: "{brand} Sway Bar Link Kit" },
  { category: "Suspension", partType: "Wheel Bearings", namePattern: "{brand} Wheel Bearing & Hub Assembly" },
  { category: "Suspension", partType: "Strut Mounts",   namePattern: "{brand} Strut Mount" },
  { category: "Suspension", partType: "Coil Springs",   namePattern: "{brand} Coil Spring – Front (Each)" },

  // Engine
  { category: "Engine", partType: "Timing",          namePattern: "{brand} Timing Belt Kit with Water Pump" },
  { category: "Engine", partType: "Timing",          namePattern: "{brand} Timing Chain Kit" },
  { category: "Engine", partType: "Gaskets & Seals", namePattern: "{brand} Head Gasket Set" },
  { category: "Engine", partType: "Gaskets & Seals", namePattern: "{brand} Valve Cover Gasket Set" },
  { category: "Engine", partType: "Pumps",           namePattern: "{brand} Oil Pump" },
  { category: "Engine", partType: "Engine Mounts",   namePattern: "{brand} Engine Mount" },
  { category: "Engine", partType: "Engine Internals",namePattern: "{brand} Piston Ring Set" },
  { category: "Engine", partType: "Gaskets & Seals", namePattern: "{brand} Crankshaft Seal Kit" },
  { category: "Engine", partType: "Belts",           namePattern: "{brand} Serpentine Belt" },
  { category: "Engine", partType: "Engine Internals",namePattern: "{brand} Engine Bearing Set" },

  // Cooling
  { category: "Cooling", partType: "Radiators",        namePattern: "{brand} Radiator Assembly" },
  { category: "Cooling", partType: "Radiators",        namePattern: "{brand} Radiator Cap" },
  { category: "Cooling", partType: "Cooling Fans",     namePattern: "{brand} Cooling Fan Assembly" },
  { category: "Cooling", partType: "Thermostats",      namePattern: "{brand} Thermostat with Gasket" },
  { category: "Cooling", partType: "Coolant & Antifreeze", namePattern: "{brand} Coolant Reservoir" },
  { category: "Cooling", partType: "Hoses",            namePattern: "{brand} Heater Hose Kit" },
  { category: "Cooling", partType: "Coolant & Antifreeze", namePattern: "{brand} Antifreeze/Coolant (1 Gal)" },
  { category: "Cooling", partType: "Hoses",            namePattern: "{brand} Radiator Hose – Upper" },
  { category: "Cooling", partType: "Hoses",            namePattern: "{brand} Radiator Hose – Lower" },
  { category: "Cooling", partType: "Cooling Fans",     namePattern: "{brand} Fan Clutch" },

  // Electrical
  { category: "Electrical", partType: "Alternators",   namePattern: "{brand} Alternator – Remanufactured" },
  { category: "Electrical", partType: "Starters",      namePattern: "{brand} Starter Motor – Remanufactured" },
  { category: "Electrical", partType: "Batteries",     namePattern: "{brand} Automotive Battery (Group 35)" },
  { category: "Electrical", partType: "Sensors",       namePattern: "{brand} Mass Air Flow Sensor" },
  { category: "Electrical", partType: "Sensors",       namePattern: "{brand} Oxygen Sensor – Upstream" },
  { category: "Electrical", partType: "Modules",       namePattern: "{brand} ABS Control Module" },
  { category: "Electrical", partType: "Window Parts",  namePattern: "{brand} Window Regulator Motor" },
  { category: "Electrical", partType: "Switches",      namePattern: "{brand} Power Window Switch" },
  { category: "Electrical", partType: "Charging System", namePattern: "{brand} Voltage Regulator" },
  { category: "Electrical", partType: "Wiring & Harnesses", namePattern: "{brand} Engine Wiring Harness" },

  // Fuel System
  { category: "Fuel System", partType: "Fuel Pumps",      namePattern: "{brand} Fuel Pump Module Assembly" },
  { category: "Fuel System", partType: "Fuel Injectors",  namePattern: "{brand} Fuel Injector" },
  { category: "Fuel System", partType: "Filters",         namePattern: "{brand} Fuel Filter" },
  { category: "Fuel System", partType: "Throttle Body",   namePattern: "{brand} Throttle Body Assembly" },
  { category: "Fuel System", partType: "Fuel System Components", namePattern: "{brand} Fuel Pressure Regulator" },
  { category: "Fuel System", partType: "Fuel Tanks",      namePattern: "{brand} Fuel Tank" },
  { category: "Fuel System", partType: "Fuel System Components", namePattern: "{brand} Fuel Sending Unit" },
  { category: "Fuel System", partType: "Fuel System Components", namePattern: "{brand} Idle Air Control Valve" },
  { category: "Fuel System", partType: "Emission Components", namePattern: "{brand} Vapor Canister Purge Valve" },
  { category: "Fuel System", partType: "Hoses",            namePattern: "{brand} Fuel Line Hose (Per Foot)" },

  // Ignition
  { category: "Ignition", partType: "Spark Plugs",     namePattern: "{brand} Spark Plug Set (4-Pack)" },
  { category: "Ignition", partType: "Ignition Components", namePattern: "{brand} Ignition Coil" },
  { category: "Ignition", partType: "Wiring & Harnesses", namePattern: "{brand} Spark Plug Wire Set" },
  { category: "Ignition", partType: "Switches",        namePattern: "{brand} Ignition Switch" },
  { category: "Ignition", partType: "Ignition Components", namePattern: "{brand} Distributor Cap" },
  { category: "Ignition", partType: "Ignition Components", namePattern: "{brand} Distributor Rotor" },
  { category: "Ignition", partType: "Sensors",         namePattern: "{brand} Crankshaft Position Sensor" },
  { category: "Ignition", partType: "Sensors",         namePattern: "{brand} Camshaft Position Sensor" },
  { category: "Ignition", partType: "Ignition Components", namePattern: "{brand} Ignition Control Module" },
  { category: "Ignition", partType: "Glow Plugs",      namePattern: "{brand} Diesel Glow Plug" },

  // Exhaust
  { category: "Exhaust", partType: "Mufflers",            namePattern: "{brand} Muffler" },
  { category: "Exhaust", partType: "Catalytic Converters", namePattern: "{brand} Catalytic Converter – Direct Fit" },
  { category: "Exhaust", partType: "Exhaust Manifolds",   namePattern: "{brand} Exhaust Manifold" },
  { category: "Exhaust", partType: "Exhaust Pipes",       namePattern: "{brand} Exhaust Flex Pipe" },
  { category: "Exhaust", partType: "Exhaust Hardware",    namePattern: "{brand} Exhaust Clamp (2-Pack)" },
  { category: "Exhaust", partType: "Mufflers",            namePattern: "{brand} Resonator" },
  { category: "Exhaust", partType: "Gaskets & Seals",     namePattern: "{brand} Exhaust Manifold Gasket Set" },
  { category: "Exhaust", partType: "Exhaust Tips",        namePattern: "{brand} Exhaust Tip" },
  { category: "Exhaust", partType: "Exhaust Pipes",       namePattern: "{brand} Tail Pipe" },
  { category: "Exhaust", partType: "Sensors",             namePattern: "{brand} O2 Sensor Extension Harness" },

  // Lighting
  { category: "Lighting", partType: "Lighting",      namePattern: "{brand} Headlight Assembly – Driver Side" },
  { category: "Lighting", partType: "Lighting",      namePattern: "{brand} Tail Light Assembly – Driver Side" },
  { category: "Lighting", partType: "Lighting",      namePattern: "{brand} Fog Light Assembly" },
  { category: "Lighting", partType: "Lighting",      namePattern: "{brand} Turn Signal Bulb (2-Pack)" },
  { category: "Lighting", partType: "Lighting",      namePattern: "{brand} Headlight Bulb – Halogen (2-Pack)" },
  { category: "Lighting", partType: "Lighting",      namePattern: "{brand} LED Interior Light Kit" },
  { category: "Lighting", partType: "Switches",      namePattern: "{brand} Headlight Switch" },
  { category: "Lighting", partType: "Lighting",      namePattern: "{brand} Brake Light Bulb (2-Pack)" },
  { category: "Lighting", partType: "Modules",       namePattern: "{brand} Daytime Running Light Module" },
  { category: "Lighting", partType: "Detailing Products", namePattern: "{brand} Headlight Restoration Kit" },

  // Body Parts
  { category: "Body Parts", partType: "Mirrors",        namePattern: "{brand} Side Mirror Assembly – Driver Side" },
  { category: "Body Parts", partType: "Door Hardware",  namePattern: "{brand} Door Handle – Exterior" },
  { category: "Body Parts", partType: "Hood Parts",     namePattern: "{brand} Hood Strut / Lift Support (2-Pack)" },
  { category: "Body Parts", partType: "Body Panels",    namePattern: "{brand} Fender Assembly – Front" },
  { category: "Body Parts", partType: "Bumper Components", namePattern: "{brand} Bumper Cover – Front" },
  { category: "Body Parts", partType: "Body Panels",    namePattern: "{brand} Grille Assembly" },
  { category: "Body Parts", partType: "Window Parts",   namePattern: "{brand} Window Regulator – Manual" },
  { category: "Body Parts", partType: "Floor Liners & Mats", namePattern: "{brand} Floor Liner Set (4-Piece)" },
  { category: "Body Parts", partType: "Wiper Blades",   namePattern: "{brand} Wiper Blade Set (2-Pack)" },
  { category: "Body Parts", partType: "Pumps",          namePattern: "{brand} Windshield Washer Pump" },

  // Tires & Wheels
  { category: "Tires & Wheels", partType: "Tires",            namePattern: "{brand} All-Season Tire (Each)" },
  { category: "Tires & Wheels", partType: "Tires",            namePattern: "{brand} Performance Tire (Each)" },
  { category: "Tires & Wheels", partType: "Wheels",           namePattern: "{brand} Alloy Wheel Rim (Each)" },
  { category: "Tires & Wheels", partType: "Wheel Hardware",   namePattern: "{brand} Wheel Lug Nut Set (20-Pack)" },
  { category: "Tires & Wheels", partType: "TPMS",             namePattern: "{brand} Tire Pressure Sensor (TPMS)" },
  { category: "Tires & Wheels", partType: "Wheel Accessories",namePattern: "{brand} Wheel Hub Cap" },
  { category: "Tires & Wheels", partType: "Tires",            namePattern: "{brand} Spare Tire Kit" },
  { category: "Tires & Wheels", partType: "Wheel Hardware",   namePattern: "{brand} Wheel Lock Set" },
  { category: "Tires & Wheels", partType: "Wheel Accessories",namePattern: "{brand} Tire Valve Stem (4-Pack)" },
  { category: "Tires & Wheels", partType: "Wheel Accessories",namePattern: "{brand} Wheel Center Cap" },

  // Performance
  { category: "Performance", partType: "Intake & Exhaust",        namePattern: "{brand} Cold Air Intake System" },
  { category: "Performance", partType: "Intake & Exhaust",        namePattern: "{brand} Cat-Back Performance Exhaust" },
  { category: "Performance", partType: "Brakes",                  namePattern: "{brand} Performance Brake Pad Set – Front" },
  { category: "Performance", partType: "Drivetrain Performance",   namePattern: "{brand} Short Throw Shifter" },
  { category: "Performance", partType: "Suspension Performance",   namePattern: "{brand} Lowering Spring Kit" },
  { category: "Performance", partType: "Suspension Performance",   namePattern: "{brand} Strut Tower Brace" },
  { category: "Performance", partType: "Electronics",              namePattern: "{brand} Performance Tuner" },
  { category: "Performance", partType: "Engine Performance",       namePattern: "{brand} Underdrive Pulley Kit" },
  { category: "Performance", partType: "Drivetrain Performance",   namePattern: "{brand} Performance Clutch Kit" },
  { category: "Performance", partType: "Engine Performance",       namePattern: "{brand} Turbocharger Upgrade Kit" },

  // Towing & Hauling
  { category: "Towing & Hauling", partType: "Hitches",            namePattern: "{brand} Trailer Hitch – Class III" },
  { category: "Towing & Hauling", partType: "Wiring & Harnesses", namePattern: "{brand} Trailer Wiring Harness" },
  { category: "Towing & Hauling", partType: "Hitches",            namePattern: "{brand} Adjustable Ball Mount" },
  { category: "Towing & Hauling", partType: "Hitches",            namePattern: "{brand} Weight Distribution Hitch Kit" },
  { category: "Towing & Hauling", partType: "Towing Accessories", namePattern: "{brand} Trailer Brake Controller" },
  { category: "Towing & Hauling", partType: "Bed Accessories",    namePattern: "{brand} Spray-On Bed Liner Kit" },
  { category: "Towing & Hauling", partType: "Bed Accessories",    namePattern: "{brand} Roll-Up Tonneau Cover" },
  { category: "Towing & Hauling", partType: "Towing Accessories", namePattern: "{brand} Hitch-Mount Cargo Carrier" },
  { category: "Towing & Hauling", partType: "Hitches",            namePattern: "{brand} Trailer Coupler Lock" },
  { category: "Towing & Hauling", partType: "Mirrors",            namePattern: "{brand} Towing Mirror Pair" },

  // Climate Control
  { category: "Climate Control", partType: "AC Components",    namePattern: "{brand} AC Compressor" },
  { category: "Climate Control", partType: "AC Components",    namePattern: "{brand} AC Condenser" },
  { category: "Climate Control", partType: "Filters",          namePattern: "{brand} Cabin Air Filter" },
  { category: "Climate Control", partType: "Heating Components", namePattern: "{brand} Heater Core" },
  { category: "Climate Control", partType: "AC Components",    namePattern: "{brand} AC Receiver Drier" },
  { category: "Climate Control", partType: "Blower Motors",    namePattern: "{brand} HVAC Blower Motor" },
  { category: "Climate Control", partType: "Controls",         namePattern: "{brand} HVAC Control Module" },
  { category: "Climate Control", partType: "AC Components",    namePattern: "{brand} AC Refrigerant Recharge Kit" },
  { category: "Climate Control", partType: "AC Components",    namePattern: "{brand} AC Evaporator Core" },
  { category: "Climate Control", partType: "AC Components",    namePattern: "{brand} AC Compressor Clutch" },

  // Drivetrain
  { category: "Drivetrain", partType: "Axles",        namePattern: "{brand} CV Axle Shaft – Front" },
  { category: "Drivetrain", partType: "Axles",        namePattern: "{brand} CV Joint Boot Kit" },
  { category: "Drivetrain", partType: "Differentials",namePattern: "{brand} Rear Differential Assembly" },
  { category: "Drivetrain", partType: "Transfer Case", namePattern: "{brand} Transfer Case Assembly" },
  { category: "Drivetrain", partType: "Drive Shafts", namePattern: "{brand} Front Drive Shaft" },
  { category: "Drivetrain", partType: "Drive Shafts", namePattern: "{brand} U-Joint Kit" },
  { category: "Drivetrain", partType: "Fluids",       namePattern: "{brand} Differential Fluid (1qt)" },
  { category: "Drivetrain", partType: "Bearings",     namePattern: "{brand} 4WD Wheel Hub & Bearing" },
  { category: "Drivetrain", partType: "Bearings",     namePattern: "{brand} Transmission Output Shaft Seal" },
  { category: "Drivetrain", partType: "Bearings",     namePattern: "{brand} Axle Bearing & Seal Kit" },

  // Filters & Maintenance
  { category: "Filters & Maintenance", partType: "Oil Filters",    namePattern: "{brand} Engine Oil Filter" },
  { category: "Filters & Maintenance", partType: "Engine Oil",     namePattern: "{brand} Full Synthetic Engine Oil (5qt)" },
  { category: "Filters & Maintenance", partType: "Drain Hardware", namePattern: "{brand} Oil Drain Plug Washer (5-Pack)" },
  { category: "Filters & Maintenance", partType: "Air Filters",    namePattern: "{brand} Engine Air Filter" },
  { category: "Filters & Maintenance", partType: "Cabin Filters",  namePattern: "{brand} Cabin Air Filter" },
  { category: "Filters & Maintenance", partType: "Fuel Filters",   namePattern: "{brand} Fuel Filter" },
  { category: "Filters & Maintenance", partType: "Transmission Filters", namePattern: "{brand} Transmission Filter Kit" },
  { category: "Filters & Maintenance", partType: "Fluids",         namePattern: "{brand} Windshield Washer Fluid (1 Gal)" },
  { category: "Filters & Maintenance", partType: "Belts",          namePattern: "{brand} Serpentine Belt Tensioner" },
  { category: "Filters & Maintenance", partType: "Emission Components", namePattern: "{brand} PCV Valve" },
];

// ─── Vehicle fitment data ──────────────────────────────────────────────────────

// ─── Product type & generation ─────────────────────────────────────────────────

/**
 * A sourcing listing: a part type we can source from a given brand. Listings
 * deliberately carry no price, stock level, rating, OEM/interchange number or
 * vehicle fitment — those depend on the exact vehicle and supplier and are
 * confirmed by a specialist in the customer's individual quotation.
 */
export interface Product {
  id: number;
  name: string;
  brand: Brand;
  manufacturer: string;
  /** RockAutoTec internal listing reference — not a manufacturer or OEM part number. */
  sku: string;
  category: Category;
  /** Doubles as "Subcategory" — e.g. category "Brakes", partType "Brake Pads". */
  partType: string;
  condition: "New" | "Remanufactured";
  /**
   * Image gallery tokens. A token is either a real image URL (starts with
   * "http" or "/") or a placeholder identifier like "placeholder-1", which
   * components/product-gallery.tsx renders as a category icon tile.
   */
  images: string[];
}

function generateProducts(): Product[] {
  const products: Product[] = [];
  let id = 10000;

  TEMPLATES.forEach((tpl) => {
    BRANDS.forEach((brand) => {
      id += 1;
      const code = BRAND_CODES[brand];
      const name = tpl.namePattern.replace("{brand}", brand);
      products.push({
        id,
        name,
        brand,
        manufacturer: MANUFACTURER_NAMES[brand],
        sku: `${code}${tpl.partType.replace(/[^A-Za-z]/g, "").slice(0, 3).toUpperCase()}${id}`,
        category: tpl.category,
        partType: tpl.partType,
        condition: name.includes("Remanufactured") ? "Remanufactured" : "New",
        // Genuine representative photo for the part type, or a placeholder token (branded fallback).
        images: [partTypeImage(tpl.category, tpl.partType) ?? "placeholder-1"],
      });
    });
  });

  return products;
}

export const ALL_PRODUCTS: Product[] = generateProducts();

// ─── Verified listings ──────────────────────────────────────────────────────────

/** True when this brand × part-type combination is supplier-confirmed (lib/verified-listings.ts). */
export function isListingVerified(p: Pick<Product, "brand" | "partType">): boolean {
  return isVerifiedBrandPartType(p.brand, p.partType);
}

/**
 * Listings visitors may see: supplier-confirmed brand × part-type combinations only. Every public
 * listing view (category, brand, search, navbar suggestions, landing pages) reads from this.
 * ALL_PRODUCTS still holds every generated listing so existing /part/[id] URLs can be resolved
 * and redirected to their part type.
 */
export const LISTED_PRODUCTS: Product[] = ALL_PRODUCTS.filter(isListingVerified);

/** Part types per category (brand-independent), in template order. */
export const PART_TYPES_BY_CATEGORY: Record<string, string[]> = {};
for (const p of ALL_PRODUCTS) {
  const list = (PART_TYPES_BY_CATEGORY[p.category] ??= []);
  if (!list.includes(p.partType)) list.push(p.partType);
}

export function getPartTypesByCategory(category: string): string[] {
  return PART_TYPES_BY_CATEGORY[category] ?? [];
}

// ─── Derived lookups ────────────────────────────────────────────────────────────

/** Visible (verified) listings per category. */
export const PRODUCTS_BY_CATEGORY: Record<string, Product[]> = {};
for (const p of LISTED_PRODUCTS) {
  (PRODUCTS_BY_CATEGORY[p.category] ??= []).push(p);
}

/** Visible (verified) listings per brand slug. */
export const PRODUCTS_BY_BRAND: Record<string, Product[]> = {};
for (const p of LISTED_PRODUCTS) {
  const slug = brandSlug(p.brand);
  (PRODUCTS_BY_BRAND[slug] ??= []).push(p);
}

export const ALL_SUBCATEGORIES: string[] = Array.from(
  new Set(ALL_PRODUCTS.map((p) => p.partType))
).sort();

/** Any generated listing, verified or not (used to resolve and redirect old /part/[id] URLs). */
export function getProductById(id: number): Product | undefined {
  return ALL_PRODUCTS.find((p) => p.id === id);
}

export function getProductsByCategory(category: string): Product[] {
  return PRODUCTS_BY_CATEGORY[category] ?? [];
}

export function getProductsByBrand(brandSlugValue: string): Product[] {
  return PRODUCTS_BY_BRAND[brandSlugValue] ?? [];
}

/** Same part type from other brands first, then other part types in the same category. */
export function getRelatedProducts(product: Product, count = 4): Product[] {
  return LISTED_PRODUCTS
    .filter((p) => p.id !== product.id && p.category === product.category)
    .map((p) => ({ p, score: (p.partType === product.partType ? 4 : 0) + (p.brand === product.brand ? 2 : 0) }))
    .sort((a, b) => b.score - a.score || a.p.id - b.p.id)
    .slice(0, count)
    .map(({ p }) => p);
}

/** One listing per part type (first brand), useful for compact category overviews. */
export function getPartTypesForCategory(category: string): Product[] {
  const seen = new Set<string>();
  return getProductsByCategory(category).filter((p) => (seen.has(p.partType) ? false : (seen.add(p.partType), true)));
}
