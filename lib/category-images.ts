import type { Category } from "@/lib/catalog";

/** Representative photography per category (see public/images/CREDITS.md). Categories without a photo fall back to an icon tile. */
export const CATEGORY_IMAGES: Partial<Record<Category, string>> = {
  Brakes: "/images/brake-rotor-workshop.webp",
  Suspension: "/images/suspension-strut-workshop.webp",
  Engine: "/images/engine-on-stand.webp",
  Performance: "/images/engine-turbo.webp",
  Lighting: "/images/lighting-headlights.webp",
  Cooling: "/images/engine-chrome-v8.webp",
  "Filters & Maintenance": "/images/engine-v8-air-cleaner.webp",
  Exhaust: "/images/exotic-supercar.webp",
  Drivetrain: "/images/suspension-spring.webp",
  "Body Parts": "/images/classic-camaro.webp",
};

/** Categories shown with photos on the homepage, in display order. */
export const FEATURED_CATEGORIES: Category[] = [
  "Engine", "Brakes", "Suspension", "Performance", "Cooling", "Lighting", "Exhaust", "Filters & Maintenance",
];
