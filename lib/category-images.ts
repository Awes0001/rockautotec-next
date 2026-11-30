import type { Category } from "@/lib/catalog";

/**
 * Category cover photos — a genuine photo of a part from that category (see public/images/CREDITS.md
 * and /credits). No general workshop or vehicle photos are used as category covers.
 */
export const CATEGORY_IMAGES: Partial<Record<Category, string>> = {
  Brakes: "/images/parts/brake-caliper.webp",
  Suspension: "/images/parts/shock-absorber.webp",
  Engine: "/images/parts/engine-pistons.webp",
  Cooling: "/images/parts/radiator.webp",
  Electrical: "/images/parts/alternator.webp",
  "Fuel System": "/images/parts/fuel-injector.webp",
  Ignition: "/images/parts/spark-plugs.webp",
  Exhaust: "/images/parts/exhaust-pipe.webp",
  Lighting: "/images/parts/headlight.webp",
  "Body Parts": "/images/parts/side-mirror.webp",
  "Tires & Wheels": "/images/parts/wheel.webp",
  Performance: "/images/parts/turbocharger.webp",
  "Towing & Hauling": "/images/parts/trailer-hitch.webp",
  "Climate Control": "/images/parts/ac-compressor.webp",
  Drivetrain: "/images/parts/differential.webp",
  "Filters & Maintenance": "/images/parts/oil-filter-cartridge.webp",
};

/** Categories shown with photos on the homepage, in display order. */
export const FEATURED_CATEGORIES: Category[] = [
  "Engine", "Brakes", "Suspension", "Lighting", "Cooling", "Electrical", "Exhaust", "Performance",
  "Tires & Wheels", "Fuel System", "Ignition", "Body Parts", "Climate Control", "Drivetrain", "Towing & Hauling", "Filters & Maintenance",
];
