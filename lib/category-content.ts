import type { Category } from "@/lib/catalog";

/**
 * Search titles, meta descriptions and on-page guide content for category pages.
 *
 * Rules for this file (see docs/seo/content-plan.md):
 * - General, verifiable automotive fitment knowledge only. No prices, stock, delivery times,
 *   OEM numbers, ratings or company history.
 * - Describe RockAutoTec only as it actually works: a sourcing service that confirms fitment,
 *   price and availability in an individual quote. No inventory or "in stock" claims.
 */

export interface CategorySeo {
  /** Natural search phrase used in the <title>, e.g. "Brake Parts". */
  title: string;
  description: string;
}

export interface CategoryGuide {
  heading: string;
  intro: string[];
  /** Vehicle and part details that let a specialist identify the right part for this category. */
  quoteDetails: string[];
  /** Related categories (by name) to link to. */
  related: Category[];
}

export const CATEGORY_SEO: Record<Category, CategorySeo> = {
  Brakes: {
    title: "Brake Parts — Pads, Rotors, Calipers & ABS Sensors",
    description: "Source OEM and aftermarket brake pads, rotors, calipers, drums, shoes, hoses and ABS sensors. RockAutoTec checks fitment against your VIN or brake package and quotes each part individually.",
  },
  Suspension: {
    title: "Suspension & Steering Parts — Shocks, Struts, Control Arms",
    description: "Source shocks, struts, control arms, ball joints, tie rod ends, sway bar links and wheel bearings. Fitment checked against your vehicle and drivetrain, quoted individually by RockAutoTec.",
  },
  Engine: {
    title: "Engine Parts — Timing, Gaskets, Belts, Pumps & Mounts",
    description: "Source engine parts including timing components, gaskets and seals, belts, pumps and engine mounts. RockAutoTec matches parts to your engine code and VIN before quoting.",
  },
  Cooling: {
    title: "Cooling System Parts — Radiators, Thermostats, Fans & Hoses",
    description: "Source radiators, thermostats, cooling fans, hoses and coolant. RockAutoTec checks fitment for your engine, transmission and options, then quotes each part individually.",
  },
  Electrical: {
    title: "Electrical Parts — Alternators, Starters, Batteries & Sensors",
    description: "Source alternators, starters, batteries, sensors, switches, modules and wiring. RockAutoTec confirms connectors, ratings and fitment for your vehicle before quoting.",
  },
  "Fuel System": {
    title: "Fuel System Parts",
    description: "Source fuel pumps, fuel injectors, fuel filters, fuel tanks and throttle bodies. Fitment checked for your vehicle and quoted individually by RockAutoTec.",
  },
  Ignition: {
    title: "Spark Plugs & Ignition Parts",
    description: "Source spark plugs, glow plugs, ignition components, sensors and wiring. Fitment checked against your engine and quoted individually by RockAutoTec.",
  },
  Exhaust: {
    title: "Exhaust Parts",
    description: "Source catalytic converters, mufflers, exhaust pipes, manifolds, gaskets and sensors. Fitment checked for your vehicle and quoted individually by RockAutoTec.",
  },
  Lighting: {
    title: "Automotive Lighting Parts",
    description: "Source automotive lighting parts, lighting modules and switches. Fitment checked for your vehicle and trim, quoted individually by RockAutoTec.",
  },
  "Body Parts": {
    title: "Auto Body Parts",
    description: "Source body panels, bumper components, mirrors, door hardware, hood parts and wiper blades. Fitment and trim checked for your vehicle and quoted individually by RockAutoTec.",
  },
  "Tires & Wheels": {
    title: "Tire & Wheel Parts",
    description: "Source tires, wheels, TPMS sensors and wheel hardware. Size and fitment checked for your vehicle and quoted individually by RockAutoTec.",
  },
  Performance: {
    title: "Performance Parts",
    description: "Source engine, intake and exhaust, suspension, brake and drivetrain performance parts. Fitment and compatibility checked for your vehicle and quoted individually by RockAutoTec.",
  },
  "Towing & Hauling": {
    title: "Towing & Hauling Parts",
    description: "Source hitches, towing wiring, towing mirrors and bed accessories for trucks and SUVs. Fitment checked for your vehicle and quoted individually by RockAutoTec.",
  },
  "Climate Control": {
    title: "A/C & Heating Parts",
    description: "Source A/C components, blower motors, heater parts and climate controls. Fitment checked for your vehicle and climate system and quoted individually by RockAutoTec.",
  },
  Drivetrain: {
    title: "Drivetrain Parts — Axles, Differentials, Drive Shafts",
    description: "Source CV axles, differential parts, drive shafts, transfer case parts and drivetrain fluids. RockAutoTec checks your drivetrain and axle details before quoting.",
  },
  "Filters & Maintenance": {
    title: "Filters & Maintenance Parts",
    description: "Source oil, air, cabin, fuel and transmission filters, engine oil and fluids. Fitment checked for your engine and quoted individually by RockAutoTec.",
  },
};

export const CATEGORY_GUIDES: Partial<Record<Category, CategoryGuide>> = {
  Brakes: {
    heading: "Getting the right brake parts",
    intro: [
      "Brake parts often differ within a single model year. The same model can leave the factory with different rotor diameters, caliper designs or a drum or disc rear brake depending on trim, engine, towing or police/heavy-duty packages and production date.",
      "Front and rear pads, rotors and hoses are almost always different parts, so tell us which axle you need. If your vehicle has an electronic parking brake or ABS sensors built into the hub, mention it — those details change which part fits.",
    ],
    quoteDetails: [
      "VIN (the most reliable way to identify the factory brake package)",
      "Front, rear or both axles",
      "Rotor diameter or the size cast on the existing caliper or rotor, if you can see it",
      "Any part number stamped on the old part",
    ],
    related: ["Suspension", "Tires & Wheels", "Electrical"],
  },
  Suspension: {
    heading: "Getting the right suspension and steering parts",
    intro: [
      "Suspension parts depend on more than the model: two-wheel versus four-wheel drive, ride height, factory sport or off-road packages and air or electronically adjustable suspension all use different shocks, struts and control arms.",
      "Shocks and struts are normally replaced in axle pairs, and control arms and ball joints are often sold as left or right parts. After replacing steering or suspension components, a wheel alignment is usually needed.",
    ],
    quoteDetails: [
      "VIN, or year, make, model, trim and drive type (2WD, 4WD or AWD)",
      "Which corner(s): front or rear, left or right, upper or lower",
      "Any lift or lowering kit, or air/adaptive suspension",
      "Any part number on the old part",
    ],
    related: ["Brakes", "Drivetrain", "Tires & Wheels"],
  },
  Engine: {
    heading: "Getting the right engine parts",
    intro: [
      "Most engine parts are matched to the engine, not just the vehicle. Many models are offered with several engines in the same year, and the engine code (usually the 8th character of the VIN on US vehicles) is what identifies the correct timing parts, gaskets, pumps and belts.",
      "Timing components are often replaced as a set — chain or belt, tensioner, guides and sometimes the water pump. If you are unsure what your repair needs, tell us the symptom or the shop's diagnosis and we will quote the parts that go with it.",
    ],
    quoteDetails: [
      "VIN (identifies the engine code)",
      "Engine size, for example 5.3L V8 or 2.0L turbo",
      "Which parts or repair you need (for example timing set, head gasket set, water pump)",
      "Any part number or casting number from the old part",
    ],
    related: ["Cooling", "Ignition", "Filters & Maintenance"],
  },
  Cooling: {
    heading: "Getting the right cooling system parts",
    intro: [
      "Radiators and cooling fans often differ by engine and by transmission, because automatic transmissions are frequently cooled through the radiator. Towing packages and factory A/C can also change the radiator or fan assembly.",
      "Coolant type matters too: manufacturers specify different coolant chemistries, and mixing types can reduce protection. Tell us your vehicle and we will match the specified type.",
    ],
    quoteDetails: [
      "VIN, or year, make, model and engine",
      "Automatic or manual transmission",
      "Towing package or heavy-duty cooling, if fitted",
      "Which hose (upper, lower, heater or bypass) if you need hoses",
    ],
    related: ["Engine", "Climate Control", "Electrical"],
  },
  Electrical: {
    heading: "Getting the right electrical parts",
    intro: [
      "Alternators and starters are matched by output rating, mounting and connector, and these can change within a model year — for example with heavy-duty electrical packages or start-stop systems. Batteries are matched by group size, terminal layout and cold-cranking amps; start-stop vehicles usually need an AGM or EFB battery.",
      "Sensors and modules are often specific to the engine or options fitted, and some modules must be programmed to the vehicle after installation. Tell us where the part is fitted and what it does, and we confirm the correct one.",
    ],
    quoteDetails: [
      "VIN, or year, make, model and engine",
      "Alternator amperage or battery group size, if known",
      "Whether the vehicle has start-stop",
      "The part number or label from the old part",
    ],
    related: ["Ignition", "Lighting", "Engine"],
  },
  Drivetrain: {
    heading: "Getting the right drivetrain parts",
    intro: [
      "Drivetrain parts depend on the drive type and axle configuration. Axle shafts, differentials and drive shafts change between 2WD, 4WD and AWD versions of the same model, and differential parts depend on the axle model and gear ratio — usually shown on a tag on the differential cover or on the build sheet.",
      "Transmission parts are not listed individually in our catalog. Send a quote request with your VIN and the transmission type or code and a specialist will look into it.",
    ],
    quoteDetails: [
      "VIN, or year, make, model and drive type",
      "Front or rear, left or right",
      "Axle ratio or the tag on the differential, if you can find it",
      "For transmission parts: automatic or manual, and the transmission code if known",
    ],
    related: ["Suspension", "Engine", "Towing & Hauling"],
  },
};
