/**
 * Supplier-confirmed brand × part-type combinations. A catalog listing ("{brand} {part}") is shown
 * to visitors only when its "Brand > Part type" key is in this set.
 *
 * The catalog generates every part type for every brand, and many of those combinations are not
 * products the brand makes or RockAutoTec sources. Until the owner provides supplier-confirmed data,
 * this set is EMPTY: no brand listings are shown anywhere, unverified /part/[id] URLs redirect
 * (temporarily) to the part type, and part types are offered without brand names.
 *
 * Add entries only from supplier-confirmed data — never from assumptions about what a brand makes.
 * Format: "Brand > Part type", e.g. "Bosch > Brake Pads" (exact catalog spelling).
 *
 * Pure module (no imports) so the unit tests can load it directly.
 */
export const VERIFIED_BRAND_PART_TYPES: ReadonlySet<string> = new Set<string>([]);

export function brandPartTypeKey(brand: string, partType: string): string {
  return `${brand} > ${partType}`;
}

export function isVerifiedBrandPartType(brand: string, partType: string): boolean {
  return VERIFIED_BRAND_PART_TYPES.has(brandPartTypeKey(brand, partType));
}
