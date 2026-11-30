// Genuine, commercially licensed photography per part type. Sources: Pexels License, Wikimedia
// Commons and Flickr via Openverse (CC0 / public domain / CC BY / CC BY-SA only — no NC/ND) — see public/images/CREDITS.md and /credits.
// Each photo shows that kind of part; it is a representative photo, not the exact brand or part
// number, which is confirmed in the customer's quote.
//
// Rules:
//  - Every photo is assigned to exactly ONE part type (no photo is reused for a different part).
//  - Part types without an accurate photo map to null and render the branded
//    "Photo available on request" placeholder (components/part-image.tsx).
//  - Grids additionally show each photo at most once per page (see uniqueImages below).

const P = (slug: string) => `/images/parts/${slug}.webp`;

const BY_TYPE: Record<string, string | null> = {
  // Brakes
  "Brakes > Brake Pads": P("brake-pads-caliper"),
  "Brakes > Brake Rotors": P("brake-rotor"),
  "Brakes > Brake Calipers": P("brake-caliper"),
  "Brakes > Brake Drums": P("brake-drums"),
  "Brakes > Brake Shoes": P("brake-shoes"),
  "Brakes > Brake Hoses": null,
  "Brakes > Brake Fluid": P("brake-fluid"),
  "Brakes > ABS Sensors": P("abs-sensor"),
  "Brakes > Brake Hardware": null,
  // Suspension
  "Suspension > Shocks": P("shock-absorber"),
  "Suspension > Struts": P("strut"),
  "Suspension > Control Arms": P("control-arms"),
  "Suspension > Ball Joints": P("ball-joint"),
  "Suspension > Steering": P("tie-rod-end"),
  "Suspension > Sway Bar": P("sway-bar"),
  "Suspension > Wheel Bearings": null,
  "Suspension > Strut Mounts": P("strut-mount"),
  "Suspension > Coil Springs": P("coil-spring"),
  // Engine
  "Engine > Timing": P("timing-belt"),
  "Engine > Gaskets & Seals": P("head-gasket"),
  "Engine > Pumps": P("water-pump"),
  "Engine > Engine Mounts": null,
  "Engine > Engine Internals": P("engine-pistons"),
  "Engine > Belts": P("serpentine-belt"),
  // Cooling
  "Cooling > Radiators": P("radiator"),
  "Cooling > Cooling Fans": P("cooling-fan"),
  "Cooling > Thermostats": P("thermostat"),
  "Cooling > Coolant & Antifreeze": P("coolant-pour"),
  "Cooling > Hoses": P("radiator-hose"),
  // Electrical
  "Electrical > Alternators": P("alternator"),
  "Electrical > Starters": P("starter-motor"),
  "Electrical > Batteries": P("car-battery"),
  "Electrical > Sensors": P("speed-sensor"),
  "Electrical > Modules": P("ecu-module"),
  "Electrical > Window Parts": P("window-regulator-module"),
  "Electrical > Switches": P("window-switch"),
  "Electrical > Charging System": P("voltage-regulator"),
  "Electrical > Wiring & Harnesses": P("wiring-connector"),
  // Fuel system
  "Fuel System > Fuel Pumps": null,
  "Fuel System > Fuel Injectors": P("fuel-injector"),
  "Fuel System > Filters": P("fuel-filter"),
  "Fuel System > Throttle Body": P("throttle-body"),
  "Fuel System > Fuel System Components": P("fuel-rail"),
  "Fuel System > Fuel Tanks": null,
  "Fuel System > Emission Components": P("egr-valve"),
  "Fuel System > Hoses": null,
  // Ignition
  "Ignition > Spark Plugs": P("spark-plugs"),
  "Ignition > Ignition Components": P("ignition-coil"),
  "Ignition > Wiring & Harnesses": P("spark-plug-wires"),
  "Ignition > Switches": P("ignition-switch"),
  "Ignition > Sensors": P("cam-sensor"),
  "Ignition > Glow Plugs": P("glow-plug"),
  // Exhaust
  "Exhaust > Mufflers": P("mufflers"),
  "Exhaust > Catalytic Converters": P("catalytic-converters"),
  "Exhaust > Exhaust Manifolds": P("exhaust-parts"),
  "Exhaust > Exhaust Pipes": P("exhaust-pipe"),
  "Exhaust > Exhaust Hardware": P("exhaust-clamp"),
  "Exhaust > Gaskets & Seals": null,
  "Exhaust > Exhaust Tips": P("exhaust-tips-dual"),
  "Exhaust > Sensors": P("o2-sensor"),
  // Lighting
  "Lighting > Lighting": P("headlight"),
  "Lighting > Switches": P("headlight-switch"),
  "Lighting > Modules": P("hid-ballast-kit"),
  "Lighting > Detailing Products": null,
  // Body
  "Body Parts > Mirrors": P("side-mirror"),
  "Body Parts > Door Hardware": P("door-handle"),
  "Body Parts > Hood Parts": null,
  "Body Parts > Body Panels": null,
  "Body Parts > Bumper Components": P("bumper"),
  "Body Parts > Window Parts": null,
  "Body Parts > Floor Liners & Mats": P("floor-mat"),
  "Body Parts > Wiper Blades": P("wiper"),
  "Body Parts > Pumps": null,
  // Tires & wheels
  "Tires & Wheels > Tires": P("tire"),
  "Tires & Wheels > Wheels": P("wheel"),
  "Tires & Wheels > Wheel Hardware": P("lug-nuts"),
  "Tires & Wheels > TPMS": P("tpms"),
  "Tires & Wheels > Wheel Accessories": P("wheel-lock"),
  // Performance
  "Performance > Intake & Exhaust": P("air-intake"),
  "Performance > Brakes": P("performance-brakes"),
  "Performance > Drivetrain Performance": P("limited-slip-differential"),
  "Performance > Suspension Performance": P("air-suspension"),
  "Performance > Electronics": null,
  "Performance > Engine Performance": P("turbocharger"),
  // Towing & hauling
  "Towing & Hauling > Hitches": P("trailer-hitch"),
  "Towing & Hauling > Wiring & Harnesses": P("trailer-socket"),
  "Towing & Hauling > Towing Accessories": P("ball-mount"),
  "Towing & Hauling > Bed Accessories": P("tonneau-cover"),
  "Towing & Hauling > Mirrors": null,
  // Climate control
  "Climate Control > AC Components": P("ac-compressor"),
  "Climate Control > Filters": P("cabin-filters-compare"),
  "Climate Control > Heating Components": null,
  "Climate Control > Blower Motors": null,
  "Climate Control > Controls": P("climate-controls"),
  // Drivetrain
  "Drivetrain > Axles": null,
  "Drivetrain > Differentials": P("differential"),
  "Drivetrain > Transfer Case": P("transfer-case"),
  "Drivetrain > Drive Shafts": P("driveshaft"),
  "Drivetrain > Fluids": P("gear-oil"),
  "Drivetrain > Bearings": P("drivetrain-bearing"),
  // Filters & maintenance
  "Filters & Maintenance > Oil Filters": P("oil-filter-cartridge"),
  "Filters & Maintenance > Engine Oil": P("engine-oil"),
  "Filters & Maintenance > Drain Hardware": null,
  "Filters & Maintenance > Air Filters": P("air-filter"),
  "Filters & Maintenance > Cabin Filters": P("cabin-filter"),
  "Filters & Maintenance > Fuel Filters": null,
  "Filters & Maintenance > Transmission Filters": null,
  "Filters & Maintenance > Fluids": P("power-steering-fluid"),
  "Filters & Maintenance > Belts": P("belt-tensioner"),
  "Filters & Maintenance > Emission Components": P("catalyst-substrate"),
};

/** Every part type key ("Category > Part type") with its photo or null — used for the coverage report. */
export const PART_TYPE_PHOTOS: Readonly<Record<string, string | null>> = BY_TYPE;

/** Genuine representative photo for a part type, or null when no accurate photo is available. */
export function partTypeImage(category: string, partType: string): string | null {
  return BY_TYPE[`${category} > ${partType}`] ?? null;
}

/** True for a real image URL (as opposed to a placeholder token). */
export function isImageUrl(token: string | undefined): token is string {
  return Boolean(token && (token.startsWith("/") || token.startsWith("http")));
}

/**
 * Shows each photo at most once in a grid: the first listing that uses a photo keeps it, later
 * listings on the same page get the "Photo available on request" placeholder instead of a repeat.
 */
export function uniqueImages<T extends { images: string[] }>(items: T[]): T[] {
  const seen = new Set<string>();
  return items.map((item) => {
    const src = item.images[0];
    if (!isImageUrl(src)) return item;
    if (seen.has(src)) return { ...item, images: ["placeholder-1"] };
    seen.add(src);
    return item;
  });
}

/** Stable sort that puts listings with a genuine photo first (keeps catalog order otherwise). */
export function photosFirst<T extends { images: string[] }>(items: T[]): T[] {
  return [...items].sort((a, b) => Number(!isImageUrl(a.images[0])) - Number(!isImageUrl(b.images[0])));
}
