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
  /** Natural search phrase used in the <title>, e.g. "Brake Parts". At most 45 characters, so the
   *  "| RockAutoTec" suffix still fits in Google's title width. */
  title: string;
  /** Visible page heading (the page's only <h1>). */
  h1: string;
  /** Meta description, 120–160 characters so it isn't cut off in results. */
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
    title: "Brake Parts — Pads, Rotors & Calipers",
    h1: "Brake parts",
    description: "OEM and aftermarket brake pads, rotors, calipers, drums, hoses and ABS sensors. Fitment is checked against your VIN or brake package before we quote.",
  },
  Suspension: {
    title: "Suspension & Steering Parts",
    h1: "Suspension & steering parts",
    description: "Shocks, struts, control arms, ball joints, tie rod ends, sway bar links and wheel bearings, matched to your vehicle and drivetrain and quoted individually.",
  },
  Engine: {
    title: "Engine Parts — Timing, Gaskets & Mounts",
    h1: "Engine parts",
    description: "Timing components, gaskets and seals, belts, pumps and engine mounts from OEM and aftermarket brands, matched to your engine code and VIN before we quote.",
  },
  Cooling: {
    title: "Cooling System Parts — Radiators & Fans",
    h1: "Cooling system parts",
    description: "Radiators, thermostats, cooling fans, hoses and coolant from OEM and aftermarket brands, checked for your engine, transmission and options before we quote.",
  },
  Electrical: {
    title: "Alternators, Starters & Electrical Parts",
    h1: "Electrical parts",
    description: "Alternators, starters, batteries, sensors, switches, modules and wiring. Connectors, ratings and fitment are confirmed for your vehicle before we quote.",
  },
  "Fuel System": {
    title: "Fuel System Parts — Pumps & Injectors",
    h1: "Fuel system parts",
    description: "Fuel pumps, injectors, filters, tanks and throttle bodies from OEM and aftermarket brands, matched to your engine and fuel system and quoted individually.",
  },
  Ignition: {
    title: "Spark Plugs & Ignition Parts",
    h1: "Spark plugs & ignition parts",
    description: "Spark plugs, glow plugs, ignition components, sensors and wiring from OEM and aftermarket brands, checked against your engine code and quoted individually.",
  },
  Exhaust: {
    title: "Exhaust Parts — Mufflers, Pipes & Manifolds",
    h1: "Exhaust parts",
    description: "Catalytic converters, mufflers, exhaust pipes, manifolds, gaskets and sensors, matched to your vehicle and its emissions details and quoted individually.",
  },
  Lighting: {
    title: "Automotive Lighting Parts",
    h1: "Automotive lighting parts",
    description: "Automotive lighting, lighting modules and switches from OEM and aftermarket brands, checked for your vehicle, trim and options and quoted individually.",
  },
  "Body Parts": {
    title: "Auto Body Parts — Panels, Bumpers & Mirrors",
    h1: "Auto body parts",
    description: "Body panels, bumper components, mirrors, door hardware, hood parts and wiper blades, matched to your vehicle, trim and options and quoted individually.",
  },
  "Tires & Wheels": {
    title: "Tire & Wheel Parts — Wheels, TPMS & Hardware",
    h1: "Tire & wheel parts",
    description: "Tires, wheels, TPMS sensors and wheel hardware. Size, bolt pattern and fitment are checked for your vehicle before RockAutoTec quotes each part.",
  },
  Performance: {
    title: "Performance Parts — Engine, Intake & Exhaust",
    h1: "Performance parts",
    description: "Engine, intake and exhaust, suspension, brake and drivetrain performance parts. Compatibility with your vehicle is checked before each part is quoted.",
  },
  "Towing & Hauling": {
    title: "Towing & Hauling Parts — Hitches & Wiring",
    h1: "Towing & hauling parts",
    description: "Hitches, towing wiring, towing mirrors and bed accessories for trucks and SUVs, matched to your vehicle and quoted individually by RockAutoTec.",
  },
  "Climate Control": {
    title: "Car A/C & Heating Parts",
    h1: "A/C & heating parts",
    description: "A/C components, blower motors, heater parts, climate controls and cabin filters, matched to your vehicle and climate system and quoted individually.",
  },
  Drivetrain: {
    title: "Drivetrain Parts — CV Axles & Differentials",
    h1: "Drivetrain parts",
    description: "CV axles, differential parts, drive shafts, transfer case parts and drivetrain fluids, checked against your drivetrain and axle details before we quote.",
  },
  "Filters & Maintenance": {
    title: "Filters & Maintenance Parts",
    h1: "Filters & maintenance parts",
    description: "Oil, air, cabin, fuel and transmission filters plus engine oil and fluids, matched to your engine and service specification and quoted individually.",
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
