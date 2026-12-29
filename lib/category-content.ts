import type { Category } from "@/lib/catalog";

/**
 * Search titles, meta descriptions and on-page guide content for category pages.
 *
 * Rules for this file (see docs/seo/content-plan.md):
 * - General, verifiable automotive fitment knowledge only. No prices, stock, delivery times,
 *   OEM numbers, ratings or company history.
 * - Describe Elite Enterprizes only as it actually works: a sourcing service that confirms fitment,
 *   price and availability in an individual quote. No inventory or "in stock" claims.
 */

export interface CategorySeo {
  /** Natural search phrase used in the <title>, e.g. "Brake Parts". At most 45 characters, so the
   *  "| Elite Enterprizes" suffix still fits in Google's title width. */
  title: string;
  /** Visible page heading (the page's only <h1>). */
  h1: string;
  /** Meta description, 120–160 characters so it isn't cut off in results. */
  description: string;
}

/** One catalog part type in a category, explained in plain language. */
export interface CategoryCoverage {
  /** Exact part-type name from the templates in lib/catalog.ts (checked by tests/seo-content.test.mts). */
  partType: string;
  /** Label shown on the page; clearer than some catalog names (e.g. "Lighting" → "Assemblies and bulbs"). */
  label: string;
  text: string;
}

export interface CategoryGuide {
  heading: string;
  /** One sentence for the page header naming what the category actually covers. */
  summary?: string;
  intro: string[];
  /** Every catalog part type in the category, explained ("What's in this category"). */
  covers?: CategoryCoverage[];
  /** Buying considerations: compatibility, legal or safety points and common misdiagnoses. */
  considerations?: string[];
  /** Vehicle and part details that let a specialist identify the right part for this category. */
  quoteDetails: string[];
  /** Related categories (by name) to link to. */
  related: Category[];
  /** Other useful pages on this site: part-type landing pages and policy sections. */
  links?: { label: string; href: string }[];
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
    description: "Fuel pump modules, injectors, throttle bodies, tanks, filters and EVAP valves, matched to your engine and fuel injection type and quoted individually.",
  },
  Ignition: {
    title: "Spark Plugs, Ignition Coils & Sensors",
    h1: "Spark plugs & ignition parts",
    description: "Spark plugs, ignition coils, plug wires, crank and cam sensors, ignition switches and glow plugs, checked against your engine code and quoted individually.",
  },
  Exhaust: {
    title: "Exhaust Parts — Mufflers & Manifolds",
    h1: "Exhaust parts",
    description: "Catalytic converters, mufflers, pipes, manifolds, gaskets and clamps, matched to your engine, wheelbase and emissions label and quoted individually.",
  },
  Lighting: {
    title: "Headlights, Tail Lights & Lighting Parts",
    h1: "Headlights, tail lights & lighting parts",
    description: "Headlight, tail light and fog light assemblies, bulbs, headlight switches and DRL modules, matched to your trim and headlight type and quoted individually.",
  },
  "Body Parts": {
    title: "Auto Body Parts — Bumpers & Mirrors",
    h1: "Auto body parts",
    description: "Fenders, bumper covers, grilles, side mirrors, door handles, hood struts, wipers and floor liners, matched to your trim and options and quoted individually.",
  },
  "Tires & Wheels": {
    title: "Wheel Parts — Wheels, TPMS & Hardware",
    h1: "Tire & wheel parts",
    description: "Tires, alloy wheels, TPMS sensors, lug nuts, wheel locks and valve stems. Size, bolt pattern and sensor type are checked for your vehicle before we quote.",
  },
  Performance: {
    title: "Performance Parts — Intakes & Exhausts",
    h1: "Performance parts",
    description: "Cold air intakes, cat-back exhausts, performance brake pads, lowering springs, clutches and tuners, checked for your engine and transmission before we quote.",
  },
  "Towing & Hauling": {
    title: "Towing Parts — Hitches & Wiring",
    h1: "Towing & hauling parts",
    description: "Trailer hitches, ball mounts, trailer wiring, brake controllers, towing mirrors and tonneau covers for trucks and SUVs, matched to your vehicle and quoted.",
  },
  "Climate Control": {
    title: "Car A/C & Heating Parts",
    h1: "A/C & heating parts",
    description: "A/C compressors, condensers, evaporators, heater cores, blower motors and HVAC controls, matched to your refrigerant type and climate system before we quote.",
  },
  Drivetrain: {
    title: "Drivetrain Parts — CV Axles & Diffs",
    h1: "Drivetrain parts",
    description: "CV axles, differential parts, drive shafts, transfer case parts and drivetrain fluids, checked against your drivetrain and axle details before we quote.",
  },
  "Filters & Maintenance": {
    title: "Filters & Maintenance Parts",
    h1: "Filters & maintenance parts",
    description: "Oil, air, cabin, fuel and transmission filters, engine oil, belt tensioners and PCV valves, matched to your engine and service specification and quoted.",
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
    summary: "Brake pads and shoes, rotors and drums, calipers, brake hoses, brake fluid, ABS wheel-speed sensors and hardware kits.",
    covers: [
      { partType: "Brake Pads", label: "Brake pads", text: "Front and rear pad sets in ceramic, semi-metallic and other compounds. Pads are sold per axle, and the right set depends on the caliper the vehicle was built with." },
      { partType: "Brake Rotors", label: "Brake rotors", text: "Front and rear discs, sold individually. Every rotor has a minimum thickness stamped on it; once it is worn or machined below that figure it has to be replaced." },
      { partType: "Brake Calipers", label: "Brake calipers", text: "The hydraulic clamp that presses the pads against the rotor. Calipers are left- or right-side parts, and many replacements are remanufactured units." },
      { partType: "Brake Drums", label: "Brake drums", text: "Rear drums for vehicles with drum brakes. The maximum allowed inside diameter is cast or stamped on the drum." },
      { partType: "Brake Shoes", label: "Brake shoes", text: "The friction shoes that sit inside a drum brake, sold as an axle set. Drum brakes also use springs and adjusters, which often come in a separate kit." },
      { partType: "Brake Hoses", label: "Brake hoses", text: "The flexible rubber lines that connect the steel brake lines to each caliper or wheel cylinder. Cracked, swollen or leaking hoses should be replaced." },
      { partType: "Brake Fluid", label: "Brake fluid", text: "Glycol-based DOT 3, DOT 4 and DOT 5.1 fluids. Use the grade printed on the master cylinder cap; silicone-based DOT 5 must never be mixed with them." },
      { partType: "ABS Sensors", label: "ABS wheel-speed sensors", text: "Sensors that report each wheel's speed to the ABS and stability systems. A failed sensor usually turns on the ABS and traction-control lights." },
      { partType: "Brake Hardware", label: "Brake hardware kits", text: "Clips, shims, anti-rattle springs and slide-pin boots that keep new pads quiet and moving freely. Worn hardware is a common cause of uneven pad wear." },
    ],
    considerations: [
      "Brake fluid absorbs moisture over time, which lowers its boiling point. Any job that opens the hydraulic system, such as a caliper or hose replacement, needs the brakes bled afterward.",
      "A pulsing pedal usually points to rotors with uneven thickness, while grinding often means the pads are worn to the backing plate and may have damaged the rotor too. Describing the symptom helps us quote the right parts together.",
      "New pads and rotors need to be bedded in following the pad maker's instructions. Brakes are safety-critical, so if you're not sure about the repair, have it done or checked by a qualified mechanic.",
    ],
    links: [
      { label: "Brake pads", href: "/category/brakes/brake-pads" },
      { label: "Brake rotors", href: "/category/brakes/brake-rotors" },
      { label: "Brake calipers", href: "/category/brakes/brake-calipers" },
      { label: "Guide: brake job parts checklist", href: "/guides/brake-job-parts-checklist" },
      { label: "Guide: sticking brake caliper", href: "/guides/sticking-brake-caliper" },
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
    summary: "Shocks, struts and strut mounts, coil springs, control arms, ball joints, tie rod ends, sway bar links and wheel bearing hub assemblies.",
    covers: [
      { partType: "Shocks", label: "Shock absorbers", text: "Front and rear shocks for vehicles where the spring and damper are separate. Trucks and SUVs often use different shocks for 2WD, 4WD and off-road packages." },
      { partType: "Struts", label: "Strut assemblies", text: "Complete front strut assemblies with the spring and mount already fitted, or bare struts that reuse the old spring." },
      { partType: "Strut Mounts", label: "Strut mounts", text: "The top mount that holds a strut to the body. On the front axle it usually includes a bearing that lets the strut turn with the steering." },
      { partType: "Coil Springs", label: "Coil springs", text: "Front and rear coil springs, replaced in pairs. Spring rate and height vary with engine weight and options, so the same model can use several springs." },
      { partType: "Control Arms", label: "Control arms", text: "Upper and lower arms, often sold with new bushings and a ball joint already installed. They are left- or right-side parts." },
      { partType: "Ball Joints", label: "Ball joints", text: "The pivot between the control arm and the steering knuckle. Some are pressed in or bolted on; others only come as part of the control arm." },
      { partType: "Steering", label: "Tie rod ends", text: "Inner and outer tie rod ends that connect the steering rack to the wheels. Worn ends cause loose steering and uneven tire wear." },
      { partType: "Sway Bar", label: "Sway bar links", text: "The short links that connect the anti-roll bar to the suspension. Worn links commonly cause a clunk over bumps." },
      { partType: "Wheel Bearings", label: "Wheel bearing and hub assemblies", text: "Bolt-on hub units with the bearing sealed inside. Some vehicles use press-in bearings instead, and 4WD trucks may use a different hub on the front axle." },
    ],
    considerations: [
      "Coil springs on a strut are stored under high tension. Separating a spring from a strut needs a proper spring compressor; a complete strut assembly avoids that step.",
      "A clunk can come from sway bar links, ball joints, tie rod ends or mounts, so having the suspension inspected before buying avoids replacing the wrong part.",
      "Steering and suspension parts affect how the vehicle handles and brakes. Have the wheels aligned after replacing steering parts, control arms or struts.",
    ],
    links: [
      { label: "Shock absorbers", href: "/category/suspension/shocks" },
      { label: "Struts", href: "/category/suspension/struts" },
      { label: "Control arms", href: "/category/suspension/control-arms" },
      { label: "Ball joints", href: "/category/suspension/ball-joints" },
      { label: "Wheel bearings", href: "/category/suspension/wheel-bearings" },
      { label: "Guide: shocks vs struts", href: "/guides/shocks-vs-struts" },
      { label: "Guide: wheel bearing noise", href: "/guides/wheel-bearing-noise" },
      { label: "Guide: control arm bushings", href: "/guides/control-arm-bushings" },
      { label: "Guide: wheel bearing grease and repacking", href: "/guides/wheel-bearing-grease-repacking" },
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
    summary: "Timing belt and chain kits, gasket and seal sets, oil pumps, engine mounts, piston rings and bearings, and serpentine belts.",
    covers: [
      { partType: "Timing", label: "Timing belt and chain kits", text: "Belt kits with tensioners and idlers, some with a water pump, and chain kits with guides and tensioners. The kit has to match the engine code." },
      { partType: "Gaskets & Seals", label: "Gaskets and seals", text: "Head gasket sets, valve cover gasket sets and crankshaft seal kits. Fixing an oil or coolant leak often needs only the gasket for that joint." },
      { partType: "Pumps", label: "Oil pumps", text: "Engine oil pumps, usually replaced during a rebuild or a timing job when the pump is driven by the timing chain or belt." },
      { partType: "Engine Mounts", label: "Engine mounts", text: "Rubber, hydraulic and electronically controlled mounts. Engines usually sit on two or three mounts plus a transmission mount, each a different part." },
      { partType: "Engine Internals", label: "Piston rings and bearings", text: "Ring sets and main or rod bearing sets for engine rebuilds. Sizes depend on whether the block and crankshaft have been machined, so a machine shop's measurements are needed." },
      { partType: "Belts", label: "Serpentine belts", text: "The accessory drive belt that turns the alternator, A/C compressor and often the water pump. Length and rib count vary with the engine and the accessories fitted." },
    ],
    considerations: [
      "Timing belts have a replacement interval in the owner's manual. On an interference engine a broken belt can let the pistons hit the valves, which turns a maintenance job into a major repair.",
      "A low oil pressure warning is more often caused by low oil, a failed sending unit or worn bearings than by the oil pump itself, so test the pressure with a gauge before replacing the pump.",
      "After a head gasket failure, the cylinder head usually needs to be checked for flatness by a machine shop before the new gasket goes on.",
    ],
    links: [
      { label: "Find your VIN and engine code", href: "/fitment" },
      { label: "Engine thermostats", href: "/category/cooling/thermostats" },
      { label: "Guide: engine overheating, which parts to check", href: "/guides/engine-overheating-parts-to-check" },
      { label: "Guide: find your engine code from the VIN", href: "/guides/engine-code-from-vin" },
      { label: "Guide: timing belt and chain kits", href: "/guides/timing-belt-chain-kit" },
      { label: "Guide: squealing belt, belt or tensioner?", href: "/guides/squealing-serpentine-belt-tensioner" },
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
    summary: "Radiators and radiator caps, electric cooling fans and fan clutches, thermostats, coolant reservoirs, antifreeze and coolant hoses.",
    covers: [
      { partType: "Radiators", label: "Radiators and caps", text: "Radiators matched to the engine, transmission and towing package, and the pressure caps that hold the system at its specified pressure." },
      { partType: "Cooling Fans", label: "Cooling fans and fan clutches", text: "Electric fan assemblies with their shroud and motor, and the fan clutches used on engines with an engine-driven fan, common on rear-wheel-drive trucks." },
      { partType: "Thermostats", label: "Thermostats", text: "Thermostats with a new gasket or seal, made to open at the temperature the engine maker specifies." },
      { partType: "Coolant & Antifreeze", label: "Coolant and reservoirs", text: "Antifreeze and coolant, and the plastic overflow or expansion tanks that hold it. Check whether the coolant is concentrate, which must be diluted, or premixed." },
      { partType: "Hoses", label: "Coolant hoses", text: "Upper and lower radiator hoses and heater hose kits. Molded hoses are shaped for one engine, so the vehicle details matter." },
    ],
    considerations: [
      "Never open the radiator cap or the pressurized reservoir on a hot engine. Hot coolant under pressure can spray out and cause serious burns.",
      "Overheating can come from low coolant, a stuck thermostat, a failed fan or fan clutch, a weak water pump or a head gasket leak. A diagnosis first avoids buying parts that don't fix it.",
      "Antifreeze is poisonous to people and pets. Clean up spills and take used coolant to a recycling or hazardous-waste collection point.",
    ],
    links: [
      { label: "Radiators", href: "/category/cooling/radiators" },
      { label: "Thermostats", href: "/category/cooling/thermostats" },
      { label: "Guide: engine overheating, which parts to check", href: "/guides/engine-overheating-parts-to-check" },
      { label: "Guide: thermostat housing leaks", href: "/guides/thermostat-housing-leak" },
      { label: "Guide: radiator fluid and coolant types", href: "/guides/radiator-fluid-coolant-types" },
      { label: "Guide: radiator hose leaks, upper vs lower", href: "/guides/radiator-hose-replacement" },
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
    summary: "Alternators, starters, batteries, voltage regulators, engine sensors, control modules, window motors, switches and wiring harnesses.",
    covers: [
      { partType: "Alternators", label: "Alternators", text: "New and remanufactured alternators matched by amperage, pulley and connector." },
      { partType: "Starters", label: "Starter motors", text: "Starters matched to the engine and transmission. Many replacements are remanufactured." },
      { partType: "Batteries", label: "Batteries", text: "Batteries matched by group size, terminal position and cold-cranking amps. Start-stop vehicles usually need an AGM or EFB battery." },
      { partType: "Charging System", label: "Voltage regulators", text: "Separate voltage regulators for vehicles that use one. On most modern vehicles regulation is built into the alternator or controlled by the engine computer." },
      { partType: "Sensors", label: "Engine sensors", text: "Mass air flow and oxygen sensors. Oxygen sensors are identified by position: upstream or downstream of the catalytic converter, and bank 1 or bank 2 on V engines." },
      { partType: "Modules", label: "Control modules", text: "Modules such as ABS control units. Many must be programmed or coded to the vehicle after installation." },
      { partType: "Window Parts", label: "Window regulators and motors", text: "Power window regulators and motors, sold together or separately, for a specific door: front or rear, left or right." },
      { partType: "Switches", label: "Switches", text: "Power window and other control switches. Driver-side master switches differ from the single switches on the other doors." },
      { partType: "Wiring & Harnesses", label: "Wiring harnesses", text: "Engine and body wiring harnesses and repair pigtails, matched to the engine and options." },
    ],
    considerations: [
      "Test the battery and charging system before replacing an alternator or starter. A weak battery or a corroded cable can look like either part failing.",
      "Some vehicles, including many BMW, Audi, Volkswagen and Ford models, need a new battery registered with a scan tool so the charging system adjusts to it.",
      "Lead-acid batteries contain acid and lead. Take old batteries to a recycling point and never put them in household trash.",
    ],
    links: [
      { label: "Alternators", href: "/category/electrical/alternators" },
      { label: "Starter motors", href: "/category/electrical/starters" },
      { label: "Guide: battery, alternator or starter?", href: "/guides/car-wont-start-battery-alternator-starter" },
      { label: "Guide: remanufactured vs new alternators and starters", href: "/guides/remanufactured-vs-new-alternator-starter" },
      { label: "Guide: starter solenoid vs starter relay", href: "/guides/starter-solenoid-vs-starter-relay" },
      { label: "Returns of electrical parts", href: "/returns#exclusions" },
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
    summary: "CV axles and boot kits, differentials, transfer cases, drive shafts and U-joints, gear oil, 4WD hubs, axle bearings and seals.",
    covers: [
      { partType: "Axles", label: "CV axles and boots", text: "Complete CV axle shafts for front-wheel, all-wheel and many four-wheel-drive vehicles, and boot kits for a joint that is still in good condition." },
      { partType: "Differentials", label: "Differentials", text: "Complete differential assemblies, matched to the axle model and gear ratio." },
      { partType: "Transfer Case", label: "Transfer cases", text: "Transfer cases for 4WD and AWD vehicles. Part-time, full-time and electronically shifted units are different parts." },
      { partType: "Drive Shafts", label: "Drive shafts and U-joints", text: "Front and rear drive shafts and universal joint kits. Length and joint type change with the cab, wheelbase and transmission." },
      { partType: "Fluids", label: "Gear oil", text: "Differential and gear oil. Use the viscosity and specification in the owner's manual; some limited-slip differentials also need a friction modifier." },
      { partType: "Bearings", label: "Hubs, axle bearings and seals", text: "4WD front hub assemblies, rear axle bearing and seal kits, and transmission output shaft seals." },
    ],
    considerations: [
      "A clicking noise when turning usually comes from a worn outer CV joint. A torn boot caught early can sometimes be replaced on its own before the joint is damaged.",
      "On many AWD vehicles, tires of different diameters strain the center differential or transfer case. Check the owner's manual before replacing only one or two tires.",
      "Vibration that rises with speed can come from a drive shaft, U-joints or wheel balance. Diagnosing it first avoids replacing the wrong part.",
    ],
    links: [
      { label: "Find your VIN, axle and transmission details", href: "/fitment" },
      { label: "Wheel bearings", href: "/category/suspension/wheel-bearings" },
      { label: "Guide: wheel bearing noise", href: "/guides/wheel-bearing-noise" },
      { label: "Guide: CV axle clicking", href: "/guides/cv-axle-clicking-noise" },
    ],
    related: ["Suspension", "Engine", "Towing & Hauling"],
  },
  "Fuel System": {
    heading: "Getting the right fuel system parts",
    summary: "In-tank fuel pump modules, injectors, throttle bodies, fuel tanks, filters, fuel hose and EVAP purge valves.",
    intro: [
      "Fuel system parts are matched to the engine and its fuel delivery design, not just the model. A port-injected engine and a direct-injection (GDI) engine use completely different injectors, and direct-injection engines add a separate high-pressure pump driven by the engine. Flex-fuel (E85) versions of a model can also use different pumps, injectors or sensors.",
      "On trucks and SUVs, fuel tanks and in-tank pump modules often change with the tank capacity, the drive type and the cab or wheelbase, so one model can use two or three different modules in the same year.",
    ],
    covers: [
      { partType: "Fuel Pumps", label: "Fuel pump modules", text: "The in-tank assembly with the pump, strainer, level sender and often the pressure regulator. On many vehicles the pump is only offered as part of this module." },
      { partType: "Fuel Injectors", label: "Fuel injectors", text: "Injectors for port and direct-injection engines. New seals or O-rings go on with them, and some engines need injector codes programmed into the engine computer afterward." },
      { partType: "Filters", label: "Inline fuel filters", text: "For vehicles with a separate, serviceable filter in the fuel line under the vehicle or in the engine bay." },
      { partType: "Throttle Body", label: "Throttle bodies", text: "Electronic (drive-by-wire) and cable-operated throttle bodies. Electronic units usually need an idle or throttle relearn after fitting." },
      { partType: "Fuel System Components", label: "Regulators, senders and idle valves", text: "Fuel pressure regulators, fuel level sending units and idle air control valves. Which of these your vehicle has depends on its fuel system design and age." },
      { partType: "Fuel Tanks", label: "Fuel tanks", text: "Replacement tanks matched to the tank capacity, the filler neck position and the strap layout." },
      { partType: "Emission Components", label: "EVAP purge valves", text: "The evaporative emissions valve that lets the engine draw fuel vapor from the charcoal canister." },
      { partType: "Hoses", label: "Fuel hose", text: "Fuel-rated hose sold by length for low-pressure connections. High-pressure and quick-connect lines are usually vehicle-specific parts." },
    ],
    considerations: [
      "A dead fuel pump is not the only cause of a no-start: a failed relay, a blown fuse, a clogged strainer or a corroded connector can look the same, so a fuel pressure test before buying saves money.",
      "EVAP leak codes such as P0455 or P0456 are often traced to a worn gas cap, the purge valve or the canister vent valve. Include the code with your request.",
      "Fuel lines stay under pressure after the engine is switched off. Pressure has to be relieved before any line is opened, away from sparks and open flames.",
    ],
    quoteDetails: [
      "VIN (identifies the engine and fuel system)",
      "Engine size, and whether it is direct-injection or flex-fuel, if known",
      "Tank capacity, cab style and bed length for trucks",
      "Any trouble code from the check-engine light",
    ],
    related: ["Ignition", "Filters & Maintenance", "Exhaust"],
    links: [
      { label: "Find your VIN and engine code", href: "/fitment" },
      { label: "Guide: fuel pump symptoms", href: "/guides/fuel-pump-failure-symptoms" },
    ],
  },
  Ignition: {
    heading: "Getting the right ignition parts",
    summary: "Spark plugs, ignition coils, distributor parts, plug wires, crankshaft and camshaft sensors, ignition switches and diesel glow plugs.",
    intro: [
      "Engine makers specify spark plugs by thread size, reach, heat range, electrode material and gap. A plug that screws in but has the wrong heat range or reach can cause misfires or engine damage, so plugs are matched to the engine code rather than to the model alone.",
      "Ignition systems also differ by age. Older engines use a distributor with a cap, rotor and plug wires; later designs use coil packs with short wires; most current engines have one coil sitting on each plug. Diesel engines have no spark plugs at all and use glow plugs to help cold starts.",
    ],
    covers: [
      { partType: "Spark Plugs", label: "Spark plugs", text: "Copper, platinum and iridium plugs. The type the engine was designed for is the safe choice, and you need one per cylinder." },
      { partType: "Ignition Components", label: "Coils, distributor parts and modules", text: "Ignition coils, distributor caps and rotors, and ignition control modules, depending on the ignition design." },
      { partType: "Wiring & Harnesses", label: "Spark plug wires", text: "Wire sets for engines with a distributor or coil pack. Each wire is made to the length its cylinder needs." },
      { partType: "Switches", label: "Ignition switches", text: "The electrical switch behind the key cylinder. Push-button start vehicles use different parts, and on some vehicles the switch works with the immobilizer." },
      { partType: "Sensors", label: "Crankshaft and camshaft sensors", text: "They report crankshaft and camshaft position to the engine computer. V6 and V8 engines often have several camshaft sensors, so tell us which bank or position." },
      { partType: "Glow Plugs", label: "Glow plugs", text: "Pre-heating plugs for diesel engines, matched to the engine code." },
    ],
    considerations: [
      "A misfire code for one cylinder (P0301 to P0308) can come from the plug, the coil or an injector. Swapping that cylinder's coil with a neighboring one and rechecking the code shows whether the coil is at fault.",
      "Plugs are normally replaced as a complete set at the interval in your owner's manual. On engines where the intake has to come off to reach the rear plugs, replacing the coils or wires in the same job can save labor later.",
      "Switches and sensors are among the electrical parts that can't be returned for change of mind once their sealed packaging is opened.",
    ],
    quoteDetails: [
      "VIN (the 8th character usually identifies the engine on US vehicles)",
      "Engine size and number of cylinders",
      "For coils and sensors: which cylinder, bank or position",
      "Any trouble codes, for example P0301 or P0335",
    ],
    related: ["Engine", "Electrical", "Fuel System"],
    links: [
      { label: "Starters: when the engine won't crank", href: "/category/electrical/starters" },
      { label: "Guide: battery, alternator or starter?", href: "/guides/car-wont-start-battery-alternator-starter" },
      { label: "Guide: OEM vs aftermarket spark plugs", href: "/guides/oem-vs-aftermarket-spark-plugs" },
      { label: "Returns of electrical parts", href: "/returns#exclusions" },
    ],
  },
  Exhaust: {
    heading: "Getting the right exhaust parts",
    summary: "Mufflers, resonators, catalytic converters, exhaust manifolds, flex pipes, tail pipes, clamps, gaskets and exhaust tips.",
    intro: [
      "Exhaust parts are matched to the engine, the drive type and the wheelbase or bed length, because the pipe routing changes with each. A direct-fit part bolts to the original hangers and flanges; a universal part has to be cut, clamped or welded in and is normally fitted by an exhaust shop.",
      "Catalytic converters are where emissions details matter most. Federal (49-state) and California-certified versions of the same vehicle can use different converters. In California, an aftermarket converter must carry a CARB Executive Order (EO) number covering that vehicle; otherwise an OEM converter is needed. Other states, including New York, Colorado and Maine, have their own converter rules based on CARB standards, so tell us the state where the vehicle is registered.",
    ],
    covers: [
      { partType: "Mufflers", label: "Mufflers and resonators", text: "Direct-fit replacements are matched by inlet and outlet size, inlet position (center or offset) and overall length." },
      { partType: "Catalytic Converters", label: "Catalytic converters", text: "Direct-fit converters, matched to the engine and to the emissions certification shown on the label under the hood." },
      { partType: "Exhaust Manifolds", label: "Exhaust manifolds", text: "Cast manifolds that bolt to the cylinder head. A cracked manifold often makes a ticking noise that fades as the engine warms up." },
      { partType: "Exhaust Pipes", label: "Flex pipes and tail pipes", text: "Flex pipes absorb engine movement, especially on transverse-engine vehicles; tail pipes carry the exhaust out from behind the muffler." },
      { partType: "Exhaust Hardware", label: "Exhaust clamps", text: "Clamps for joining pipe sections. Rusted clamps and hangers are worth replacing whenever a section comes off." },
      { partType: "Gaskets & Seals", label: "Exhaust gaskets", text: "Manifold and flange gasket sets. A joint that has been taken apart needs a new gasket, and seized studs or bolts often need replacing too." },
      { partType: "Exhaust Tips", label: "Exhaust tips", text: "Bolt-on or clamp-on tips, matched to the outside diameter of the tail pipe." },
      { partType: "Sensors", label: "O2 sensor extension harnesses", text: "Used when a converter or pipe moves an oxygen sensor away from its connector. Oxygen sensors themselves are in our Electrical category." },
    ],
    considerations: [
      "A failed converter is usually a result, not a cause. Misfires, oil burning or a coolant leak can overheat or clog it, so fix the underlying problem first or the new converter can fail the same way.",
      "Codes P0420 and P0430 mean converter efficiency is below the threshold, but a faulty oxygen sensor or an exhaust leak can set the same codes.",
      "Removing a converter without a legal replacement is tampering under the federal Clean Air Act.",
    ],
    quoteDetails: [
      "VIN, or year, make, model, engine and drive type",
      "State of registration (for catalytic converters)",
      "The emissions label under the hood: federal, California or 50-state",
      "Which section: manifold, front pipe, converter, muffler or tail pipe",
      "Wheelbase, cab and bed length for trucks",
    ],
    related: ["Engine", "Fuel System", "Performance"],
    links: [
      { label: "Find your VIN and emissions details", href: "/fitment" },
      { label: "Guide: catalytic converter replacement", href: "/guides/catalytic-converter-replacement" },
    ],
  },
  Lighting: {
    heading: "Getting the right lighting parts",
    summary: "Headlight, tail light and fog light assemblies, replacement bulbs, headlight switches, daytime running light modules and headlight restoration kits.",
    intro: [
      "Lighting is one of the most trim-dependent categories. Within one model year a vehicle can leave the factory with halogen, HID (xenon) or LED headlights, with or without adaptive headlights that turn with the steering, and with different tail light designs on base and upper trims. Housings, connectors and control modules don't interchange between these versions.",
      "Assemblies are sold by side: on US vehicles the driver side is the left and the passenger side is the right, as you sit in the vehicle. Some tail lights are split between the body and the trunk lid or tailgate, so tell us which piece is damaged.",
    ],
    covers: [
      { partType: "Lighting", label: "Assemblies and bulbs", text: "Headlight, tail light and fog light assemblies, plus headlight, turn signal, brake light and interior bulbs. Bulb sizes (for example H11 or 9005) are listed in the owner's manual." },
      { partType: "Switches", label: "Headlight switches", text: "Stalk and dashboard headlight switches, including versions with automatic-headlight and fog light positions." },
      { partType: "Modules", label: "Daytime running light modules", text: "The control module for the daytime running lights on vehicles that use a separate unit." },
      { partType: "Detailing Products", label: "Headlight restoration kits", text: "For lenses that have turned yellow or hazy. When the lens is intact, restoring it can be an alternative to a new assembly." },
    ],
    considerations: [
      "Replacement lamps sold for US road use must meet the federal lighting standard FMVSS 108; compliant lamps carry a DOT marking. LED bulbs sold to replace halogen bulbs in a halogen headlight generally don't meet that standard, so the bulb type the housing was designed for is the safe choice.",
      "LED turn signal bulbs draw less current than standard bulbs, which can make the signals flash rapidly (hyper-flash) unless a compatible flasher or load resistor is fitted.",
      "Have the headlights aimed after a new assembly is installed so they light the road without dazzling oncoming drivers.",
    ],
    quoteDetails: [
      "VIN, or year, make, model and trim",
      "Headlight type: halogen, HID/xenon or LED, and whether it turns with the steering",
      "Driver side, passenger side or both",
      "A photo of the damaged lamp, or the bulb size printed on the old bulb's base",
    ],
    related: ["Electrical", "Body Parts"],
    links: [
      { label: "Returns of opened electrical parts", href: "/returns#exclusions" },
      { label: "Guide: headlight assembly replacement", href: "/guides/headlight-assembly-replacement" },
    ],
  },
  "Body Parts": {
    heading: "Getting the right body parts",
    summary: "Fenders, bumper covers, grilles, side mirrors, door handles, hood lift supports, manual window regulators, wiper blades, washer pumps and floor liners.",
    intro: [
      "Body parts are matched to the body style and trim as much as to the model. A bumper cover can have openings for parking sensors, fog lights, headlight washers or a tow hook that other trims don't have, and a side mirror can include heat, power folding, a turn signal, a blind-spot indicator or a camera. A part without those openings or functions won't fit or work on a vehicle that has them.",
      "Replacement panels and bumper covers, and many mirror caps and door handles, are usually supplied primed or unfinished and need painting to match. The paint code is printed on a label on the vehicle, often in the driver's door jamb, but on some vehicles under the hood or in the trunk.",
    ],
    covers: [
      { partType: "Mirrors", label: "Side mirrors", text: "Complete mirror assemblies by side, matched to the functions and the connector of the original." },
      { partType: "Door Hardware", label: "Door handles", text: "Exterior handles, including versions with a keyless-entry button or sensor, in paintable or textured finishes." },
      { partType: "Hood Parts", label: "Hood lift supports", text: "Gas struts that hold the hood open. They are rated for the weight of the hood and are normally replaced as a pair." },
      { partType: "Body Panels", label: "Fenders and grilles", text: "Front fenders and grille assemblies. Grilles often differ by trim and by whether a front camera or radar sensor sits behind them." },
      { partType: "Bumper Components", label: "Bumper covers", text: "Front bumper covers, matched to the trim's openings and sensor mounts." },
      { partType: "Window Parts", label: "Manual window regulators", text: "Crank-operated regulators. Power window regulator motors are in our Electrical category." },
      { partType: "Floor Liners & Mats", label: "Floor liners", text: "Front and rear liner sets, which depend on the cab or body style and on bench or bucket seats." },
      { partType: "Wiper Blades", label: "Wiper blades", text: "Driver and passenger blades are often different lengths, and the connector has to match the wiper arm (for example J-hook or pinch tab)." },
      { partType: "Pumps", label: "Washer pumps", text: "Windshield washer pumps. Some vehicles use one pump for the front and rear washers; others have two." },
    ],
    considerations: [
      "Large body panels such as fenders and bumper covers may ship by freight. Shipping is itemized in your quote before you accept it.",
      "A part that has been painted, cut or installed can't be returned for change of mind, so check it against the vehicle before sending it for paint.",
      "Cameras and radar sensors behind the grille or bumper may need recalibrating after body work; ask your body shop.",
      "For insurance or lease repairs, check whether OEM parts are required before choosing an aftermarket panel.",
    ],
    quoteDetails: [
      "VIN, or year, make, model, trim and body style",
      "Which side, and which functions the part has (heat, signal, camera, sensors)",
      "Photos of the damaged part and any part number on its back",
      "For floor liners: cab style and bench or bucket seats",
    ],
    related: ["Lighting", "Electrical"],
    links: [
      { label: "Freight shipping for large parts", href: "/shipping#costs" },
      { label: "Non-returnable parts", href: "/returns#exclusions" },
      { label: "Guide: OEM vs aftermarket parts", href: "/guides/oem-vs-aftermarket-parts" },
      { label: "Guide: OEM part number lookup", href: "/guides/oem-part-number-lookup" },
      { label: "Guide: how to read an OEM parts diagram", href: "/guides/read-oem-parts-diagram" },
    ],
  },
  "Tires & Wheels": {
    heading: "Getting the right tires and wheels",
    summary: "Tires, spare tire kits, alloy wheels, TPMS sensors, lug nuts, wheel locks, valve stems, hub caps and center caps.",
    intro: [
      "Tire size is printed on the sidewall, for example 265/70R17 115T: section width, aspect ratio, construction, rim diameter, load index and speed rating. The tire placard on the driver's door jamb gives the size and pressure the vehicle was built with, and replacement tires should match or exceed the original load index and speed rating.",
      "Wheels are matched by diameter and width, bolt pattern (for example 5x114.3), center bore and offset. Lug nuts must also match the wheel's seat type (conical, ball or flat), so nuts that suit the original wheels may not suit aftermarket ones.",
    ],
    covers: [
      { partType: "Tires", label: "Tires and spare kits", text: "All-season and performance tires, and spare tire kits for vehicles that came with an inflator kit instead of a spare." },
      { partType: "Wheels", label: "Alloy wheels", text: "Single replacement wheels, matched to the original size, offset and finish." },
      { partType: "Wheel Hardware", label: "Lug nuts and wheel locks", text: "Lug nut sets by thread size and seat type, and locking sets with their key." },
      { partType: "TPMS", label: "TPMS sensors", text: "Tire pressure sensors for direct systems, matched by radio frequency. Many need a relearn procedure after fitting." },
      { partType: "Wheel Accessories", label: "Valve stems and caps", text: "Valve stems, hub caps and center caps. Wheels with TPMS sensors use the sensor's own valve or a dedicated service kit." },
    ],
    considerations: [
      "Light vehicles built for the US market since September 1, 2007 (in practice most 2008 and newer models) have tire pressure monitoring. Direct systems have a sensor in each wheel; indirect systems use the ABS wheel speed sensors and have no wheel sensors.",
      "Many all-wheel-drive vehicles need all four tires closely matched in size and tread depth, so replacing a single tire may not be advisable. Check the owner's manual.",
      "The last four digits of the DOT code on the sidewall show the week and year the tire was made.",
      "Torque lug nuts to the vehicle maker's specification and check them again after a short drive.",
    ],
    quoteDetails: [
      "Tire size from the sidewall, or the year, make, model and trim",
      "Wheel size, bolt pattern and offset if you're replacing wheels",
      "Whether the vehicle has direct TPMS (a sensor in each wheel)",
      "How many tires or wheels you need",
    ],
    related: ["Suspension", "Brakes", "Performance"],
    links: [
      { label: "Wheel bearings: humming that changes with speed", href: "/category/suspension/wheel-bearings" },
      { label: "Brake rotors", href: "/category/brakes/brake-rotors" },
      { label: "Guide: TPMS light and sensor replacement", href: "/guides/tpms-sensor-replacement" },
    ],
  },
  Performance: {
    heading: "Getting the right performance parts",
    summary: "Cold air intakes, cat-back exhausts, performance brake pads, lowering springs, strut tower braces, short-throw shifters, clutch kits, tuners, pulleys and turbo upgrades.",
    intro: [
      "Performance parts are usually designed for specific engine and transmission combinations, and often for a narrow range of model years. A cat-back exhaust made for a crew cab short bed won't fit a long-bed truck, and short-throw shifters and performance clutches only apply to manual transmissions.",
      "Upgrades work as a system. Lowering springs should be paired with shocks or struts suited to the lower ride height, extra power adds load on the clutch and brakes, and an intake or exhaust change may need a tuner before the engine computer makes use of it.",
    ],
    covers: [
      { partType: "Intake & Exhaust", label: "Intakes and cat-back exhausts", text: "Cold air intakes, and cat-back systems that replace the exhaust from the catalytic converter back." },
      { partType: "Brakes", label: "Performance brake pads", text: "Pad compounds made for higher temperatures. Some are noisier or dustier than standard pads, or work best once warm." },
      { partType: "Drivetrain Performance", label: "Shifters and clutch kits", text: "Short-throw shifters and upgraded clutch kits. Tell us if the flywheel is dual-mass, as that changes the kit." },
      { partType: "Suspension Performance", label: "Lowering springs and braces", text: "Lowering spring kits and strut tower braces. Changing the ride height means the wheels need aligning afterward." },
      { partType: "Electronics", label: "Performance tuners", text: "Handheld or plug-in tuners that change the engine and transmission calibration." },
      { partType: "Engine Performance", label: "Pulleys and turbo upgrades", text: "Underdrive pulley kits and turbocharger upgrade kits for the engines they are designed for." },
    ],
    considerations: [
      "Parts that change the intake, exhaust or engine calibration can affect emissions. In California, an aftermarket part that can affect emissions needs a CARB Executive Order (EO) to be legal on vehicles driven on public roads; performance parts that don't affect emissions don't need one. Parts sold for competition use only can't be used on street vehicles, and federal law prohibits tampering with emissions controls nationwide.",
      "Under federal law, using aftermarket parts does not by itself void a vehicle warranty, but the manufacturer can deny coverage for damage a part causes.",
      "Tell us how the vehicle is used (daily driving, towing or track days) so the quote suits it.",
    ],
    quoteDetails: [
      "VIN, or year, make, model, engine and transmission",
      "Body style, or cab and bed length for trucks",
      "State of registration, and whether the vehicle is driven on public roads",
      "Other modifications already installed",
    ],
    related: ["Brakes", "Suspension", "Exhaust", "Engine"],
    links: [
      { label: "Brake pads", href: "/category/brakes/brake-pads" },
      { label: "Shocks", href: "/category/suspension/shocks" },
      { label: "Struts", href: "/category/suspension/struts" },
    ],
  },
  "Towing & Hauling": {
    heading: "Getting the right towing and hauling parts",
    summary: "Trailer hitches, ball mounts, weight distribution kits, trailer wiring, brake controllers, coupler locks, towing mirrors, cargo carriers, tonneau covers and bed liners.",
    intro: [
      "A towing setup is only as strong as its lowest-rated part. The vehicle's towing capacity in the owner's manual, the rating on the hitch label and the rating stamped on the ball mount and ball all set limits, and the loaded trailer has to stay within the lowest of them.",
      "Vehicles built with a factory tow package often have a receiver hitch, a 7-way trailer connector, extra transmission or engine cooling and a pre-wired plug for a brake controller. Without the package, the hitch and wiring are vehicle-specific add-ons, so tell us whether yours has one.",
    ],
    covers: [
      { partType: "Hitches", label: "Hitches, ball mounts and locks", text: "Class III receiver hitches, adjustable ball mounts, weight distribution kits and trailer coupler locks." },
      { partType: "Wiring & Harnesses", label: "Trailer wiring", text: "Vehicle-specific harnesses that connect to the tail light wiring and provide a 4-pin flat or 7-way connector." },
      { partType: "Towing Accessories", label: "Brake controllers and carriers", text: "Trailer brake controllers, which need a 7-way connection, and hitch-mount cargo carriers." },
      { partType: "Bed Accessories", label: "Tonneau covers and bed liners", text: "Roll-up tonneau covers and spray-on bed liner kits, matched to bed length." },
      { partType: "Mirrors", label: "Towing mirrors", text: "Extended mirrors for seeing past a wide trailer, matched to the power, heat and signal functions of the original mirrors." },
    ],
    considerations: [
      "For conventional trailers, tongue weight is commonly kept at about 10 to 15 percent of the loaded trailer weight; your owner's manual gives the limits for your vehicle.",
      "Trailer brake requirements depend on the state and the trailer's weight, so check the rules where you tow before pulling a heavier trailer.",
      "The same truck model comes with several bed lengths, measured inside the bed at the floor, and covers and liners are made for one length.",
    ],
    quoteDetails: [
      "VIN, or year, make, model, cab style and bed length",
      "Whether the vehicle has a factory tow package or hitch",
      "Trailer type and approximate loaded weight",
      "Connector needed: 4-pin flat or 7-way",
    ],
    related: ["Drivetrain", "Suspension", "Brakes", "Cooling"],
    links: [
      { label: "Shocks for loaded and towing use", href: "/category/suspension/shocks" },
      { label: "Brake pads", href: "/category/brakes/brake-pads" },
      { label: "Radiators and heavy-duty cooling", href: "/category/cooling/radiators" },
    ],
  },
  "Climate Control": {
    heading: "Getting the right A/C and heating parts",
    summary: "A/C compressors, compressor clutches, condensers, evaporators, receiver driers, recharge kits, heater cores, blower motors, HVAC control modules and cabin air filters.",
    intro: [
      "Climate control parts depend on the refrigerant, the system layout and the options fitted. Many newer vehicles use R-1234yf refrigerant instead of R-134a; the label under the hood shows which your vehicle uses, and the two are not interchangeable.",
      "Vehicles with rear A/C, such as many SUVs, minivans and full-size vans, have a second evaporator, heater core and blower. Automatic and dual-zone systems also use different controls and actuators from manual ones.",
    ],
    covers: [
      { partType: "AC Components", label: "A/C components", text: "Compressors, compressor clutches, condensers, evaporators, receiver driers and refrigerant recharge kits." },
      { partType: "Filters", label: "Cabin air filters", text: "The filter for air entering the cabin, behind the glove box or under the cowl on most vehicles." },
      { partType: "Heating Components", label: "Heater cores", text: "The small radiator behind the dashboard that warms the cabin with engine coolant." },
      { partType: "Blower Motors", label: "Blower motors", text: "The fan that pushes air through the vents, front or rear." },
      { partType: "Controls", label: "HVAC control modules", text: "The module or control panel that sets fan speed, temperature and airflow direction." },
    ],
    considerations: [
      "When a compressor is replaced, compressor makers commonly require a new receiver drier or accumulator and a flushed system, because debris from the old compressor can damage the new one.",
      "A blower that works only on some speeds usually points to the blower motor resistor or control module rather than the motor itself.",
      "No heat while the engine temperature reads normal can point to low coolant, a blocked heater core or a thermostat stuck open.",
      "In the US, A/C refrigerant has to be recovered before the system is opened and may not be vented; professional A/C service is done by technicians certified under EPA Section 609.",
    ],
    quoteDetails: [
      "VIN, or year, make, model and engine",
      "Refrigerant type from the under-hood label",
      "Manual, automatic or dual-zone controls, and whether there is rear A/C",
      "Symptoms: no cold air, no heat, noise, or a fan that only works on some speeds",
    ],
    related: ["Cooling", "Electrical", "Filters & Maintenance"],
    links: [
      { label: "Thermostats: no heat or slow warm-up", href: "/category/cooling/thermostats" },
      { label: "Radiators", href: "/category/cooling/radiators" },
    ],
  },
  "Filters & Maintenance": {
    heading: "Getting the right filters and maintenance parts",
    summary: "Oil, air, cabin, fuel and transmission filters, engine oil, drain plug washers, washer fluid, serpentine belt tensioners and PCV valves.",
    intro: [
      "Maintenance parts are matched to the engine and to the specifications in the owner's manual. Engine oil is specified by viscosity, such as 0W-20 or 5W-30, and by an approval, such as an API or ILSAC rating or a vehicle maker's own standard like GM dexos.",
      "Oil filters come as spin-on canisters or as cartridge elements that sit inside a housing, and the two are not interchangeable. Filter size and bypass valve settings also differ between engines, so filters are matched to the engine code.",
    ],
    covers: [
      { partType: "Oil Filters", label: "Oil filters", text: "Spin-on and cartridge oil filters." },
      { partType: "Engine Oil", label: "Engine oil", text: "Full synthetic oil in the viscosity and approval your engine calls for." },
      { partType: "Drain Hardware", label: "Drain plug washers", text: "Crush washers and gaskets for the oil drain plug. Most are single-use and are replaced at each oil change." },
      { partType: "Air Filters", label: "Engine air filters", text: "Panel and round filters for the engine's intake air box." },
      { partType: "Cabin Filters", label: "Cabin air filters", text: "Particle and activated-carbon versions. Not every vehicle has a cabin filter." },
      { partType: "Fuel Filters", label: "Fuel filters", text: "Serviceable inline filters. Many newer vehicles instead have a filter built into the in-tank pump module." },
      { partType: "Transmission Filters", label: "Transmission filter kits", text: "Filter and pan gasket kits for automatic transmissions with a serviceable filter." },
      { partType: "Fluids", label: "Washer fluid", text: "Windshield washer fluid, including winter blends rated for freezing temperatures." },
      { partType: "Belts", label: "Belt tensioners", text: "Automatic serpentine belt tensioners. A worn tensioner can make a new belt squeal or slip, so the two are often replaced together." },
      { partType: "Emission Components", label: "PCV valves", text: "The positive crankcase ventilation valve. A stuck valve can cause oil leaks, oil consumption or a rough idle." },
    ],
    considerations: [
      "Automatic transmission fluid is specific to the transmission. Some automatics have no dipstick and are filled and checked through a plug at a set temperature, which is usually a shop job.",
      "Opened fluids and gaskets can't be returned for change of mind, so confirm the oil specification and quantity before you order.",
      "Repair shops and fleets can send several VINs or unit numbers in one request, with the service items needed for each vehicle.",
    ],
    quoteDetails: [
      "VIN, or year, make, model and engine",
      "Oil viscosity and approval from the owner's manual, and the oil capacity",
      "Which filters you need, or the service you're doing",
      "For transmission filters: the transmission type or code",
    ],
    related: ["Engine", "Climate Control", "Fuel System"],
    links: [
      { label: "Parts sourcing for repair shops and fleets", href: "/fleet" },
      { label: "Guide: ordering fleet parts by VIN", href: "/guides/fleet-parts-by-vin" },
      { label: "Guide: OEM vs aftermarket oil and air filters", href: "/guides/oem-vs-aftermarket-oil-air-filters" },
    ],
  },
};
