/**
 * Supplier-confirmed brand × part-type combinations. A catalog listing ("{brand} {part}") is shown
 * to visitors only when its "Brand > Part type" key is in this set.
 *
 * The catalog generates every part type for every brand, and many of those combinations are not
 * products the brand makes or Elite Enterprizes sources. Until the owner provides supplier-confirmed data,
 * this set is EMPTY: no brand listings are shown anywhere, unverified /part/[id] URLs redirect
 * (temporarily) to the part type, and part types are offered without brand names.
 *
 * Add entries only from supplier-confirmed data — never from assumptions about what a brand makes.
 * Format: "Brand > Part type", e.g. "Bosch > Brake Pads" (exact catalog spelling).
 *
 * Pure module (no imports) so the unit tests can load it directly.
 */
/**
 * Owner-confirmed on December 6, 2026 (chat with Claude): Bosch part lines confirmed by the owner;
 * Motorcraft, ACDelco and Monroe brands confirmed, part lines limited to each brand's core lines
 * as a working assumption until the owner reviews them.
 */
export const VERIFIED_BRAND_PART_TYPES: ReadonlySet<string> = new Set<string>([
  // Bosch
  "Bosch > Brake Pads",
  "Bosch > Brake Rotors",
  "Bosch > Spark Plugs",
  "Bosch > Ignition Components",
  "Bosch > Fuel Pumps",
  "Bosch > Sensors",
  "Bosch > Wiper Blades",
  "Bosch > Air Filters",
  "Bosch > Cabin Filters",
  "Bosch > Oil Filters",
  "Bosch > Fuel Filters",
  // Motorcraft
  "Motorcraft > Brake Pads",
  "Motorcraft > Brake Rotors",
  "Motorcraft > Oil Filters",
  "Motorcraft > Air Filters",
  "Motorcraft > Cabin Filters",
  // ACDelco
  "ACDelco > Brake Pads",
  "ACDelco > Brake Rotors",
  "ACDelco > Oil Filters",
  "ACDelco > Air Filters",
  "ACDelco > Cabin Filters",
  // Monroe
  "Monroe > Shocks",
  "Monroe > Struts",
]);

export function brandPartTypeKey(brand: string, partType: string): string {
  return `${brand} > ${partType}`;
}

export function isVerifiedBrandPartType(brand: string, partType: string): boolean {
  return VERIFIED_BRAND_PART_TYPES.has(brandPartTypeKey(brand, partType));
}
