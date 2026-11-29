// Genuine, commercially licensed photography per part type (Pexels License — see
// public/images/CREDITS.md). Each photo shows that kind of part; they are representative
// photos, not the exact brand/part number, which is confirmed in the customer's quote.
//
// Part types without an accurate photo map to null and render a clean branded fallback
// (components/part-image.tsx) instead of a misleading image.

const P = (slug: string) => `/images/parts/${slug}.webp`;

const BY_TYPE: Record<string, string | null> = {
  // Brakes
  // No genuine close-up of brake pads available yet (supplier product imagery recommended).
  "Brakes > Brake Pads": null,
  "Brakes > Brake Rotors": "/images/brake-rotor-workshop.webp",
  "Brakes > Brake Calipers": P("brake-caliper"),
  "Brakes > Brake Drums": P("brake-drums"),
  "Brakes > Brake Shoes": P("brake-shoes"),
  "Brakes > Brake Hoses": null,
  "Brakes > Brake Fluid": null,
  "Brakes > ABS Sensors": null,
  "Brakes > Brake Hardware": P("brake-assembly"),
  // Suspension
  "Suspension > Shocks": P("shock-absorber"),
  "Suspension > Struts": "/images/suspension-strut-workshop.webp",
  "Suspension > Control Arms": P("control-arms"),
  "Suspension > Ball Joints": P("control-arms"),
  "Suspension > Steering": null,
  "Suspension > Sway Bar": null,
  "Suspension > Wheel Bearings": null,
  "Suspension > Strut Mounts": "/images/suspension-strut-workshop.webp",
  "Suspension > Coil Springs": P("coil-spring"),
  // Engine
  "Engine > Timing": P("timing-belt"),
  "Engine > Gaskets & Seals": null,
  "Engine > Pumps": null,
  "Engine > Engine Mounts": null,
  "Engine > Engine Internals": P("engine-pistons"),
  "Engine > Belts": P("engine-belts"),
  // Cooling
  "Cooling > Radiators": P("radiator"),
  "Cooling > Cooling Fans": null,
  "Cooling > Thermostats": null,
  "Cooling > Coolant & Antifreeze": P("coolant"),
  "Cooling > Hoses": null,
  // Electrical
  "Electrical > Alternators": null,
  "Electrical > Starters": null,
  "Electrical > Batteries": P("car-battery"),
  "Electrical > Sensors": null,
  "Electrical > Modules": null,
  "Electrical > Window Parts": null,
  "Electrical > Switches": null,
  "Electrical > Charging System": null,
  "Electrical > Wiring & Harnesses": null,
  // Fuel system
  "Fuel System > Fuel Pumps": null,
  "Fuel System > Fuel Injectors": null,
  "Fuel System > Filters": null,
  "Fuel System > Throttle Body": null,
  "Fuel System > Fuel System Components": null,
  "Fuel System > Fuel Tanks": null,
  "Fuel System > Emission Components": P("catalytic-converters"),
  "Fuel System > Hoses": null,
  // Ignition
  "Ignition > Spark Plugs": P("spark-plugs"),
  "Ignition > Ignition Components": null,
  "Ignition > Wiring & Harnesses": null,
  "Ignition > Switches": null,
  "Ignition > Sensors": null,
  "Ignition > Glow Plugs": null,
  // Exhaust
  "Exhaust > Mufflers": P("exhaust-parts"),
  "Exhaust > Catalytic Converters": P("catalytic-converters"),
  "Exhaust > Exhaust Manifolds": P("exhaust-parts"),
  "Exhaust > Exhaust Pipes": P("exhaust-parts"),
  "Exhaust > Exhaust Hardware": P("exhaust-parts"),
  "Exhaust > Gaskets & Seals": null,
  "Exhaust > Exhaust Tips": P("exhaust-tips"),
  "Exhaust > Sensors": null,
  // Lighting
  "Lighting > Lighting": P("headlight"),
  "Lighting > Switches": null,
  "Lighting > Modules": null,
  "Lighting > Detailing Products": null,
  // Body
  "Body Parts > Mirrors": P("side-mirror"),
  "Body Parts > Door Hardware": P("door-handle"),
  "Body Parts > Hood Parts": P("engine-bay"),
  "Body Parts > Body Panels": null,
  "Body Parts > Bumper Components": P("bumper"),
  "Body Parts > Window Parts": null,
  "Body Parts > Floor Liners & Mats": null,
  "Body Parts > Wiper Blades": P("wiper"),
  "Body Parts > Pumps": null,
  // Tires & wheels
  "Tires & Wheels > Tires": P("tire"),
  "Tires & Wheels > Wheels": P("wheel"),
  "Tires & Wheels > Wheel Hardware": P("lug-nuts"),
  "Tires & Wheels > TPMS": null,
  "Tires & Wheels > Wheel Accessories": P("wheel-accessories"),
  // Performance
  "Performance > Intake & Exhaust": P("air-intake"),
  "Performance > Brakes": P("performance-brakes"),
  "Performance > Drivetrain Performance": null,
  "Performance > Suspension Performance": P("control-arms"),
  "Performance > Electronics": null,
  "Performance > Engine Performance": P("engine-block"),
  // Towing & hauling
  "Towing & Hauling > Hitches": P("trailer-hitch"),
  "Towing & Hauling > Wiring & Harnesses": null,
  "Towing & Hauling > Towing Accessories": P("trailer-hitch"),
  "Towing & Hauling > Bed Accessories": P("truck-bed"),
  "Towing & Hauling > Mirrors": P("side-mirror"),
  // Climate control
  "Climate Control > AC Components": null,
  "Climate Control > Filters": P("air-filter"),
  "Climate Control > Heating Components": null,
  "Climate Control > Blower Motors": null,
  "Climate Control > Controls": P("climate-controls"),
  // Drivetrain
  "Drivetrain > Axles": P("axle-undercarriage"),
  "Drivetrain > Differentials": P("axle-undercarriage"),
  "Drivetrain > Transfer Case": null,
  "Drivetrain > Drive Shafts": null,
  "Drivetrain > Fluids": null,
  "Drivetrain > Bearings": null,
  // Filters & maintenance
  "Filters & Maintenance > Oil Filters": P("oil-filter"),
  "Filters & Maintenance > Engine Oil": P("engine-oil-check"),
  "Filters & Maintenance > Drain Hardware": null,
  "Filters & Maintenance > Air Filters": P("air-filter"),
  "Filters & Maintenance > Cabin Filters": P("air-filter"),
  "Filters & Maintenance > Fuel Filters": null,
  "Filters & Maintenance > Transmission Filters": null,
  "Filters & Maintenance > Fluids": null,
  "Filters & Maintenance > Belts": P("engine-belts"),
  "Filters & Maintenance > Emission Components": P("catalytic-converters"),
};

/** Genuine representative photo for a part type, or null when no accurate photo is available. */
export function partTypeImage(category: string, partType: string): string | null {
  return BY_TYPE[`${category} > ${partType}`] ?? null;
}

/** True for a real image URL (as opposed to a placeholder token). */
export function isImageUrl(token: string | undefined): token is string {
  return Boolean(token && (token.startsWith("/") || token.startsWith("http")));
}
