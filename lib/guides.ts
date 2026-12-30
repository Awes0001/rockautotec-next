/**
 * Buying and fitment guides (/guides and /guides/[slug]). See docs/seo/content-plan.md.
 *
 * Content rules (enforced in part by tests/guides.test.mts):
 * - General, checkable automotive knowledge. Legal and regulatory statements cite their official
 *   source in `sources` (FTC, eCFR) and are worded as general information, not legal advice.
 * - No prices, stock, delivery times, guarantees, part numbers, mileage intervals, ratings or
 *   product rankings. Elite Enterprizes is described only as it works: a sourcing service that confirms
 *   fitment, price and availability in an individual quote.
 * - Every sentence is written for its own guide; nothing is copied from category or part-type pages.
 * - `reviewStatus` is internal. Never claim on the page that a mechanic has reviewed a guide until
 *   it says "mechanic-reviewed".
 *
 * Pure module (no "@/" imports) so the unit tests can load it directly.
 */

export interface GuideSection {
  heading: string;
  paragraphs: string[];
  /** Optional bulleted list shown after the paragraphs. */
  bullets?: string[];
}

export interface Guide {
  /** Permanent URL segment: /guides/<slug>. */
  slug: string;
  /** <title> (the site template appends "| Elite Enterprizes"); at most 47 characters. */
  title: string;
  /** Meta description, 120–160 characters. */
  description: string;
  h1: string;
  /** One or two sentences under the H1. */
  lede: string;
  /** ISO date shown on the page and used in the Article markup. */
  published: string;
  updated: string;
  sections: GuideSection[];
  /** What to include in a quote request for the parts this guide covers. */
  quoteDetails: string[];
  /** Pages on this site that the guide points to. */
  links: { label: string; href: string }[];
  /** Official sources for legal or regulatory statements. */
  sources?: { label: string; href: string }[];
  /** Slugs of related guides. */
  related: string[];
  reviewStatus: "pending-mechanic-review" | "mechanic-reviewed";
}

export const GUIDES: Guide[] = [
  {
    slug: "oem-vs-aftermarket-parts",
    title: "OEM vs Aftermarket Parts: How to Choose",
    description:
      "What OEM, OE-supplier, aftermarket and remanufactured auto parts are, when each makes sense, and what US warranty law says about using non-OEM parts.",
    h1: "OEM vs aftermarket parts: how to choose",
    lede:
      "The same repair can often be done with a dealer-branded part, a part from the factory's own supplier, an independent brand or a remanufactured unit. Here is what each term means and how to decide.",
    published: "2026-12-04",
    updated: "2026-12-04",
    sections: [
      {
        heading: "What the terms mean",
        paragraphs: [
          "Parts sellers use these labels loosely, so it helps to know what each one usually describes before you compare quotes.",
        ],
        bullets: [
          "OEM (original equipment manufacturer): a part sold in the vehicle maker's own packaging, normally through its dealer network. It is the part the manufacturer specifies for service.",
          "OE supplier or OES: a part made by a company that supplies the vehicle maker, sold under that supplier's own brand. It is often built to the same design, but the supplier is free to change materials or specifications, so it is not automatically identical.",
          "Aftermarket: a part designed by an independent company to fit and work in place of the original. Quality ranges from economy lines to heavy-duty and performance parts that exceed the original specification.",
          "Remanufactured: a used unit, called a core, that has been taken apart, cleaned, fitted with new wear components and tested. Alternators, starters, brake calipers and steering racks are commonly sold this way.",
        ],
      },
      {
        heading: "When an OEM part is the better choice",
        paragraphs: [
          "OEM parts make the most sense when an exact match matters more than cost. Electronic modules, sensors tied to driver-assistance systems, and parts that hold cameras or radar units often need to match the original closely, and some must be programmed or calibrated after fitting.",
          "Collision repairs are another case. Insurance policies differ on whether they pay for OEM or non-OEM crash parts, so check your policy or ask your insurer before choosing. If the vehicle is leased, read the lease agreement, because some leases set conditions for repairs before the vehicle is returned.",
        ],
      },
      {
        heading: "When aftermarket parts make sense",
        paragraphs: [
          "For wear items on vehicles that are out of their factory warranty, such as brake pads, rotors, filters, shocks and wheel bearings, reputable aftermarket brands are widely used by independent repair shops and fleets.",
          "Aftermarket lines also offer choices the factory doesn't, for example brake pads with a different friction compound, heavier-duty parts for towing, or parts for older vehicles whose OEM part has been discontinued. Pick a brand you or your mechanic trust, and match the specification of the original part.",
          "For collision parts such as bumper covers, lamps and body panels, some aftermarket parts are certified by independent programs such as CAPA, which tests fit and materials against the original part. Certification is worth asking about for visible body parts.",
        ],
      },
      {
        heading: "Will a non-OEM part void my warranty?",
        paragraphs: [
          "According to the Federal Trade Commission, your new-vehicle warranty stays in effect when you use aftermarket or recycled parts, and under the federal Magnuson-Moss Warranty Act a manufacturer or dealer can't deny coverage simply because you used them. The FTC also says you don't have to use the dealer for routine maintenance or repairs to keep the warranty.",
          "There is an important limit. If a defective or incorrectly installed part damages a covered part, the manufacturer or dealer can deny coverage for that damage, but it must show that the part caused it. Keep receipts and records of the parts used and who fitted them. This is general information, not legal advice; the FTC's consumer page explains the rules in more detail.",
        ],
      },
      {
        heading: "How to compare options in a quote",
        paragraphs: [
          "Comparing two parts by price alone can mislead you. Check that both are for the same position on the vehicle, include the same pieces (for example a strut with or without its spring and mount), and come with comparable warranty terms from their maker.",
          "When you send a quote request, say whether you want an OEM part, an aftermarket part or both options. A specialist confirms which options our suppliers can provide for your vehicle and lists each one separately, so you can compare them before deciding.",
        ],
      },
    ],
    quoteDetails: [
      "VIN, or year, make, model and engine",
      "The part you need and which side or axle",
      "OEM, aftermarket or both options",
      "Any brand you prefer or want to avoid",
    ],
    links: [
      { label: "Warranty policy", href: "/warranty" },
      { label: "How we confirm fitment", href: "/fitment" },
      { label: "All parts categories", href: "/parts" },
    ],
    sources: [
      {
        label: "FTC: Auto Warranties and Auto Service Contracts",
        href: "https://consumer.ftc.gov/articles/auto-warranties-and-auto-service-contracts",
      },
    ],
    related: ["parts-by-vin", "brake-job-parts-checklist", "new-used-remanufactured-auto-parts"],
    reviewStatus: "pending-mechanic-review",
  },
  {
    slug: "parts-by-vin",
    title: "Finding Car Parts by VIN Number",
    description:
      "How a 17-character VIN identifies your vehicle, where to find it, what it can and can't tell a parts specialist, and when photos or part numbers are needed.",
    h1: "Finding car parts by VIN",
    lede:
      "Your Vehicle Identification Number is the most reliable starting point for ordering parts. This guide explains what the 17 characters mean and where the VIN stops being enough.",
    published: "2026-12-04",
    updated: "2026-12-04",
    sections: [
      {
        heading: "What a VIN is",
        paragraphs: [
          "Most road vehicles manufactured for sale in the US from the 1981 model year onward use a 17-character VIN under federal rules (49 CFR Part 565). The format is intended to identify an individual vehicle, and the letters I, O and Q are not used so they cannot be confused with 1 and 0.",
        ],
      },
      {
        heading: "How the 17 characters break down",
        paragraphs: ["The VIN is split into sections that each describe something different about the vehicle."],
        bullets: [
          "Characters 1–3: the world manufacturer identifier, which shows who built the vehicle and where.",
          "Characters 4–8: the vehicle descriptor. Manufacturers use these to encode details such as model line, body style, restraint system and engine type. On many US vehicles the 8th character identifies the engine.",
          "Character 9: a check digit calculated from the other characters, which catches typing mistakes.",
          "Character 10: the model year.",
          "Character 11: the assembly plant.",
          "Characters 12–17: the production sequence number of that individual vehicle.",
        ],
      },
      {
        heading: "Where to find your VIN",
        paragraphs: [
          "You don't need to crawl under the vehicle. The VIN appears in several easy places, and any one of them is enough.",
        ],
        bullets: [
          "On a plate at the lower corner of the windshield on the driver's side, readable from outside the vehicle",
          "On the label on the driver's door jamb, which also shows the month and year the vehicle was built",
          "On the registration card, the title and most insurance cards",
        ],
      },
      {
        heading: "What a VIN can't always tell us",
        paragraphs: [
          "A VIN identifies the vehicle precisely, but parts catalogs don't always record every factory option against it. Brake packages, axle ratios, suspension options, trim-specific lamps and changes made partway through a production year can all mean two vehicles with similar VINs need different parts.",
          "When that happens, a specialist may ask for the build date from the door-jamb label, a photo of the old part, a size or number cast or stamped on it, or the tag on a differential. These extra details are what turn a likely match into a confirmed one.",
        ],
      },
      {
        heading: "Sending your VIN with a quote request",
        paragraphs: [
          "Type the VIN exactly as it appears, or send a clear photo of the windshield plate or door-jamb label. Add the part you need, which side or axle, and any symptoms or a repair shop's diagnosis.",
          "If you are buying parts for several vehicles, such as a fleet or a shop's workload, list one VIN per vehicle so each part is checked against the right one.",
        ],
      },
    ],
    quoteDetails: [
      "The full 17-character VIN, or a photo of it",
      "The part you need and its position on the vehicle",
      "The build month and year from the door-jamb label, for parts that changed mid-year",
      "Any number or size on the old part",
    ],
    links: [
      { label: "How we confirm fitment", href: "/fitment" },
      { label: "Fleet and repair-shop sourcing", href: "/fleet" },
      { label: "Shop parts by vehicle make", href: "/parts" },
    ],
    sources: [
      { label: "eCFR: 49 CFR Part 565, Vehicle Identification Number requirements", href: "https://www.ecfr.gov/current/title-49/subtitle-B/chapter-V/part-565" },
    ],
    related: ["oem-vs-aftermarket-parts", "car-wont-start-battery-alternator-starter"],
    reviewStatus: "pending-mechanic-review",
  },
  {
    slug: "brake-job-parts-checklist",
    title: "Brake Job Parts Checklist",
    description:
      "Which parts a front or rear brake job can need, from pads, rotors and hardware to calipers, hoses, fluid and wear sensors, and the symptoms that point to each.",
    h1: "Brake job parts checklist",
    lede:
      "A brake job is rarely just pads. This checklist covers the parts that are usually replaced together and the signs that something more is needed.",
    published: "2026-12-04",
    updated: "2026-12-04",
    sections: [
      {
        heading: "The core parts for each axle",
        paragraphs: [
          "Brakes are serviced one axle at a time, with both sides done together so the vehicle stops evenly. Front and rear brakes almost always use different parts, so plan each axle separately.",
        ],
        bullets: [
          "Pads: one set covers both wheels on an axle.",
          "Rotors: check them against the minimum thickness stamped on each rotor. Many shops now replace rotors with the pads instead of resurfacing them, especially on thinner modern rotors.",
          "Hardware kit: new abutment clips, shims and slide-pin boots help the new pads move freely and stay quiet.",
          "Brake fluid: needed if the hydraulic system is opened; also check the owner's manual for the recommended fluid replacement schedule.",
        ],
      },
      {
        heading: "Parts that are easy to forget",
        paragraphs: [
          "Many European vehicles use electronic pad wear sensors, which are usually replaced whenever the pads are. Vehicles with an electronic parking brake need the rear calipers put into service mode with a scan tool or the vehicle's own procedure before the pistons can be pushed back.",
          "Some vehicles with rear disc brakes have a small drum-style parking brake inside the rotor hat, with its own shoes. If the parking brake is weak, include those shoes in the request.",
          "Look at the flexible brake hoses while the wheels are off. A hose that is cracked, swollen or bulges when the pedal is pressed should be replaced. Clean the caliper slide pins and lubricate them with a grease made for brake parts and safe on rubber boots; a seized pin is a common reason one pad wears out early.",
        ],
      },
      {
        heading: "Signs you need more than pads",
        paragraphs: [
          "Grinding usually means the pad material is gone and metal is touching the rotor, so the rotors will need replacing too. A pulsing pedal or steering wheel under braking points to rotors with uneven thickness.",
          "If the vehicle pulls to one side, one wheel is hotter than the others after a drive, or a pad is worn much more than its partner, a caliper or brake hose may be sticking. A soft or sinking pedal is a hydraulic problem, such as a leak, air in the lines or a failing master cylinder, and new pads won't fix it.",
        ],
      },
      {
        heading: "Safety first",
        paragraphs: [
          "Brakes are the most safety-critical system on the vehicle. Use parts made for your exact brake package, tighten fasteners to the manufacturer's torque values, bed in new pads as the pad maker instructs, and have the work done or checked by a qualified mechanic if you are unsure.",
        ],
      },
    ],
    quoteDetails: [
      "VIN, or year, make, model and trim",
      "Front, rear or both axles",
      "Pads only, or pads with rotors, hardware and fluid",
      "Whether the vehicle has an electronic parking brake or pad wear sensors",
    ],
    links: [
      { label: "Brake parts", href: "/category/brakes" },
      { label: "Brake pads", href: "/category/brakes/brake-pads" },
      { label: "Brake rotors", href: "/category/brakes/brake-rotors" },
      { label: "Brake calipers", href: "/category/brakes/brake-calipers" },
    ],
    related: ["oem-vs-aftermarket-parts", "parts-by-vin", "ceramic-vs-semi-metallic-brake-pads"],
    reviewStatus: "pending-mechanic-review",
  },
  {
    slug: "engine-overheating-parts-to-check",
    title: "Engine Overheating: Which Parts to Check",
    description:
      "Why an engine overheats and which cooling parts to check: coolant leaks, thermostat, fan or fan clutch, water pump, radiator and cap, and head gasket signs.",
    h1: "Engine overheating: which parts to check",
    lede:
      "Overheating has a handful of common causes, and the symptoms often point to which one. Diagnose first, then buy the part that fixes it.",
    published: "2026-12-04",
    updated: "2026-12-04",
    sections: [
      {
        heading: "First, stay safe",
        paragraphs: [
          "If the temperature gauge climbs into the red or a warning light comes on, pull over and switch the engine off when it is safe to do so. Driving an overheating engine can warp the cylinder head or damage the head gasket.",
          "Don't open the radiator cap or the pressurized coolant tank until the engine has cooled down. Coolant in a hot system is under pressure and can spray out and burn you.",
        ],
      },
      {
        heading: "Match the symptom to the likely cause",
        paragraphs: ["How and when the engine overheats narrows down the cause."],
        bullets: [
          "Coolant level keeps dropping, with drips or a sweet smell: a leak from a hose, the radiator, the water pump or the heater core.",
          "Overheats in traffic or at idle but is fine at highway speed: not enough airflow, usually an electric fan that isn't switching on or a slipping fan clutch.",
          "The engine temperature rises quickly while the upper radiator hose remains cool: a thermostat stuck closed is one possibility, but low coolant or trapped air can cause similar symptoms. Do not touch a hot hose to check it.",
          "Overheats at all speeds with a full system: a weak water pump, a radiator clogged inside or blocked outside, or a radiator cap that no longer holds pressure.",
          "Overheating just after a coolant change: an air pocket in the system that needs bleeding.",
          "Coolant loss with no visible leak, white exhaust smoke with a sweet smell, or bubbles in the coolant tank: possible head gasket failure, which a shop can confirm with a pressure or combustion-gas test.",
        ],
      },
      {
        heading: "Parts that are often replaced together",
        paragraphs: [
          "A thermostat is usually fitted with a new gasket or seal, and often with fresh coolant of the type the manufacturer specifies. When a water pump is driven by the timing belt, many shops replace the pump and the belt in the same job, because the labor overlaps.",
          "Old, swollen or soft hoses are worth replacing when the system is drained for another repair. If the radiator is replaced on a vehicle with an automatic transmission, check whether the transmission cooler lines run through it.",
          "Use the coolant type in the owner's manual or on the coolant tank. Different coolant chemistries are not always compatible, and some manufacturers require a specific type. Mixing types or topping up with plain water for long periods can reduce protection against corrosion and against freezing in winter.",
        ],
      },
      {
        heading: "What to tell us",
        paragraphs: [
          "Describe when the overheating happens, any warning lights or trouble codes, and what a mechanic has already found. That lets a specialist quote the parts for the actual fault, instead of a guess.",
        ],
      },
    ],
    quoteDetails: [
      "VIN, or year, make, model and engine",
      "When it overheats (idle, highway, after a repair) and any trouble codes",
      "Automatic or manual transmission, and towing package if fitted",
      "What a mechanic has already checked or found",
    ],
    links: [
      { label: "Cooling system parts", href: "/category/cooling" },
      { label: "Radiators and caps", href: "/category/cooling/radiators" },
      { label: "Engine thermostats", href: "/category/cooling/thermostats" },
      { label: "Engine parts", href: "/category/engine" },
    ],
    related: ["car-wont-start-battery-alternator-starter", "parts-by-vin"],
    reviewStatus: "pending-mechanic-review",
  },
  {
    slug: "car-wont-start-battery-alternator-starter",
    title: "No Start: Battery, Alternator or Starter",
    description:
      "How to tell if a no-start is the battery, alternator or starter: what clicking, slow cranking and warning lights mean, and checks to do before buying parts.",
    h1: "Car won't start: battery, alternator or starter?",
    lede:
      "A dead battery, a failing alternator and a bad starter can all leave you stuck, but each one gives different clues. Here is how to tell them apart before you buy a part.",
    published: "2026-12-04",
    updated: "2026-12-04",
    sections: [
      {
        heading: "Listen when you turn the key",
        paragraphs: ["The sound the vehicle makes, or doesn't make, is the first clue."],
        bullets: [
          "Rapid clicking and dim dash lights: the battery may be too weak to turn the starter, or the battery terminals or cables may have a poor connection.",
          "A single loud click and no cranking, with bright dash lights: often the starter or its solenoid, or a poor connection at the starter.",
          "Slow, labored cranking: a weak battery, corroded or loose cables, or a starter drawing too much current.",
          "No sound at all: a fully dead battery, a blown fuse, a faulty ignition switch, or a transmission range switch that doesn't detect Park or Neutral.",
          "Normal cranking but the engine won't run: usually not the battery or starter. Look at fuel delivery, ignition, a crankshaft sensor or the anti-theft system, especially if the security light is flashing.",
        ],
      },
      {
        heading: "Simple checks with a multimeter",
        paragraphs: [
          "With the engine off and the vehicle rested for several hours, a fully charged 12-volt lead-acid battery often reads around 12.6 volts at room temperature. A lower reading may indicate partial discharge, but voltage alone does not show how much power the battery can still deliver; a load or conductance test is a better check, and many repair shops can do one.",
          "With the engine running, the charging system usually measures above the battery's rested engine-off voltage. Many newer vehicles vary charging voltage deliberately, so compare the reading with the vehicle maker's test procedure before condemning the alternator.",
        ],
      },
      {
        heading: "Alternator or battery?",
        paragraphs: [
          "A battery warning light while driving, headlights that dim at idle, or a battery that goes flat again soon after a jump start all point toward the charging system. A battery that is several years old and struggles on a cold morning may have lost capacity, but test the battery and its connections before replacing it.",
          "If a new battery keeps going flat while the vehicle is parked, something may be drawing current with everything switched off, such as a module that stays awake or a light left on. That is a diagnosis for a shop, and replacing the alternator won't fix it.",
        ],
      },
      {
        heading: "Before you order",
        paragraphs: [
          "Use the battery type specified for the vehicle; many start-stop systems call for an AGM or EFB battery. Some newer vehicles also require a replacement battery to be registered with a scan tool so the charging system recognizes it. Alternators are matched by amperage, pulley and connector, and starters by engine and transmission, so send the vehicle details and any numbers from the old unit.",
        ],
      },
    ],
    quoteDetails: [
      "VIN, or year, make, model and engine",
      "What happens when you turn the key, and any warning lights",
      "Battery group size from the label, and whether the vehicle has start-stop",
      "Alternator amperage or any number on the old unit, if visible",
    ],
    links: [
      { label: "Electrical parts", href: "/category/electrical" },
      { label: "Alternators", href: "/category/electrical/alternators" },
      { label: "Starter motors", href: "/category/electrical/starters" },
      { label: "Spark plugs and ignition parts", href: "/category/ignition" },
    ],
    related: ["engine-overheating-parts-to-check", "fuel-pump-failure-symptoms", "parts-by-vin", "starter-solenoid-vs-starter-relay"],
    reviewStatus: "pending-mechanic-review",
  },
  {
    slug: "wheel-bearing-noise",
    title: "Wheel Bearing Noise: Causes and Checks",
    description:
      "What a bad wheel bearing sounds like, how to tell it from tire or CV joint noise, checks on a lifted wheel and the hub details that decide the right part.",
    h1: "Wheel bearing noise: what it sounds like and how to check",
    lede:
      "A worn wheel bearing usually announces itself with a hum or growl that gets louder as the vehicle speeds up. Other parts can make a similar sound, so it pays to narrow it down before ordering a hub.",
    published: "2026-12-06",
    updated: "2026-12-06",
    sections: [
      {
        heading: "Typical sounds and symptoms",
        paragraphs: [
          "Bearing noise follows road speed, not engine speed. If the sound rises and falls with how fast the vehicle is moving, but stays the same when you rev the engine in Park, a wheel-end part is a likely suspect.",
        ],
        bullets: [
          "A steady hum or drone, similar to aggressive tire tread, that builds with speed.",
          "A growl or grinding that gets louder or quieter as you steer gently left and right on a straight road.",
          "A wobble or looseness felt through the steering wheel, especially on uneven pavement.",
          "An ABS or traction-control warning light, because many hub assemblies carry the wheel-speed sensor or its tone ring.",
          "Uneven wear on one tire, which can be both a symptom of a loose bearing and a cause of misleading noise.",
        ],
      },
      {
        heading: "Which side is it?",
        paragraphs: [
          "Weaving gently on an empty, safe road shifts the vehicle's weight from one side to the other. A bearing that is louder while you steer to the left is often on the right side, because turning left loads the right-hand wheels, and the reverse is also true. Treat this as a hint rather than proof, since sound travels through the body and can be hard to place from the driver's seat.",
          "Front-wheel-drive vehicles can also make a clicking noise when turning sharply. That pattern usually points to a worn outer CV joint rather than a bearing, and the two are worth separating before buying parts.",
        ],
      },
      {
        heading: "Checks with the wheel off the ground",
        paragraphs: [
          "With the vehicle safely supported on jack stands, grip the tire at the top and bottom and try to rock it. Noticeable play can come from the bearing, but a worn ball joint can feel similar, so watch where the movement is happening. Then spin the wheel by hand and listen and feel for roughness; on a driven axle this is easier with the transmission in Neutral.",
          "Before blaming the bearing, look at the tires. Cupped or scalloped tread, often caused by worn shocks or struts, can produce a loud hum that is easily mistaken for a failed bearing.",
        ],
      },
      {
        heading: "Hub assembly or pressed bearing?",
        paragraphs: [
          "Many modern vehicles use a bolt-on hub assembly that includes the bearing, the wheel studs and often the ABS sensor. Others use a bearing that is pressed into the steering knuckle, which needs a hydraulic press or a special tool to change. Older vehicles and many trailers still use tapered roller bearings that can be cleaned, greased and adjusted.",
          "Axle nuts on many vehicles are designed to be used once and must be tightened to the maker's specification. Wheel bearings are safety-related parts, so if you're unsure about the procedure, have the job done or checked by a qualified mechanic.",
        ],
      },
    ],
    quoteDetails: [
      "VIN, or year, make, model, engine and drive type (2WD, 4WD or AWD)",
      "Which wheel: front or rear, left or right",
      "Whether the vehicle has ABS, and the number of wheel studs",
      "Any number stamped on the old hub or bearing, if visible",
    ],
    links: [
      { label: "Wheel bearings and hub assemblies", href: "/category/suspension/wheel-bearings" },
      { label: "Ball joints", href: "/category/suspension/ball-joints" },
      { label: "Suspension and steering parts", href: "/category/suspension" },
      { label: "Drivetrain and CV axle parts", href: "/category/drivetrain" },
    ],
    related: ["shocks-vs-struts", "sticking-brake-caliper", "wheel-bearing-grease-repacking"],
    reviewStatus: "pending-mechanic-review",
  },
  {
    slug: "shocks-vs-struts",
    title: "Shocks vs Struts: What's the Difference?",
    description:
      "Shocks vs struts explained: how each one works, how to tell which your vehicle has, signs they are worn and what to know before ordering a strut assembly.",
    h1: "Shocks vs struts: what's the difference?",
    lede:
      "Both control how the vehicle bounces, but only a strut also holds up part of the vehicle's weight and helps locate the wheel. That difference changes the parts you need and the work involved.",
    published: "2026-12-06",
    updated: "2026-12-06",
    sections: [
      {
        heading: "How each part works",
        paragraphs: [
          "A shock absorber is a damper. It slows down the movement of the spring so the body doesn't keep bouncing after a bump. The spring and the control arms carry the weight and hold the wheel in place, so a shock can be unbolted without the vehicle sagging.",
          "A strut combines the damper with a structural role. In the common MacPherson design, the strut body is bolted to the steering knuckle and its top mount carries the coil spring, so it supports the vehicle and sets part of the wheel's geometry. On the front axle it also acts as the upper steering pivot.",
        ],
      },
      {
        heading: "Which one does your vehicle have?",
        paragraphs: [
          "Many cars and crossovers have struts at the front and either struts or shocks at the rear. Pickups and body-on-frame SUVs often use shocks at every corner, with the spring mounted separately. A quick look behind the wheel helps: if the coil spring wraps around the damper and the assembly bolts to the knuckle, it is a strut.",
          "Air suspension and electronically adjustable dampers are separate parts again. They have wiring, air lines or both, and an ordinary shock or strut will not replace them without a conversion kit.",
        ],
      },
      {
        heading: "Signs of worn shocks or struts",
        paragraphs: ["Dampers wear gradually, so drivers often get used to the change. These are common clues."],
        bullets: [
          "The body keeps bouncing after a dip or speed bump.",
          "The nose dives hard under braking or the rear squats when accelerating.",
          "The vehicle leans more in corners or wanders in crosswinds.",
          "Oil is running down the outside of the damper body, beyond a light film.",
          "Cupped or patchy tire wear, often heard as a rhythmic hum.",
          "A clunk over bumps, which may come from a worn strut mount or a broken mounting bushing instead.",
        ],
      },
      {
        heading: "Bare strut or complete assembly?",
        paragraphs: [
          "A bare strut needs the old coil spring moved across, and that means compressing the spring. A compressed spring stores a dangerous amount of energy, so use the correct spring compressor or let a shop do it. A complete or loaded strut assembly arrives with a new spring, mount and bearing already fitted, which makes the job simpler and replaces the other worn parts at the same time.",
          "Shocks and struts are normally replaced in pairs on the same axle so both sides behave alike. Replacing struts can change the alignment, so plan for a wheel alignment afterward; replacing shocks alone usually does not affect it.",
        ],
      },
    ],
    quoteDetails: [
      "VIN, or year, make, model, trim and drive type",
      "Front, rear or both axles, and whether you want bare parts or complete assemblies",
      "Any lift, lowering kit, towing package or air suspension",
      "The part number printed on the old damper, if readable",
    ],
    links: [
      { label: "Shock absorbers", href: "/category/suspension/shocks" },
      { label: "Struts and strut assemblies", href: "/category/suspension/struts" },
      { label: "Control arms", href: "/category/suspension/control-arms" },
      { label: "Suspension and steering parts", href: "/category/suspension" },
    ],
    related: ["wheel-bearing-noise", "oem-vs-aftermarket-parts"],
    reviewStatus: "pending-mechanic-review",
  },
  {
    slug: "sticking-brake-caliper",
    title: "Sticking Brake Caliper: Signs and Causes",
    description:
      "How to spot a sticking brake caliper, the usual causes from seized slide pins to a collapsed hose, and which parts to replace so the brake releases again.",
    h1: "Sticking brake caliper: signs, causes and which parts to replace",
    lede:
      "When a caliper doesn't release, the pads keep rubbing on the rotor. The brake overheats, the vehicle pulls, and pads and rotors wear out early, so it's worth finding the real cause.",
    published: "2026-12-06",
    updated: "2026-12-06",
    sections: [
      {
        heading: "Signs that a caliper is dragging",
        paragraphs: ["One or more of these, usually on a single wheel, suggests a brake that isn't letting go."],
        bullets: [
          "The vehicle pulls to one side while driving or when the brakes are applied.",
          "A hot, acrid smell after a drive, sometimes with smoke from one wheel.",
          "One wheel is far hotter than the others after a short trip. Don't touch it; hold your hand near it or use an infrared thermometer.",
          "Much more brake dust on one wheel than the other side.",
          "The vehicle feels as if it is coasting against resistance, and fuel economy drops.",
          "One pad on the caliper is worn much thinner than its partner.",
        ],
      },
      {
        heading: "Common causes",
        paragraphs: [
          "Most floating calipers slide on two guide pins. If the grease dries out or a torn rubber boot lets water in, the pins corrode and the caliper can no longer center itself. The inner pad then wears much faster than the outer one, which is a strong clue.",
          "The piston itself can seize when its seal or dust boot fails and rust builds up on the bore. In that case the caliper may hold the pads against the rotor even after you lift your foot off the pedal.",
          "A brake hose can break down inside while looking fine from the outside. A loose inner layer can act like a one-way valve, letting fluid reach the caliper but slowing its return. On rear calipers with an integrated parking brake, a seized parking brake mechanism or cable can cause the same drag.",
        ],
      },
      {
        heading: "What to replace",
        paragraphs: [
          "If only the slide pins are sticking, cleaning them and relubricating with a high-temperature grease meant for brake guide pins, plus new boots and hardware, may be enough. If the piston is seized or the caliper body is badly corroded, replace the caliper.",
          "Calipers are side-specific. A loaded caliper comes with pads already fitted, while an unloaded one is the bare caliper, and many replacements are remanufactured units with a core charge. Pads and rotors that have overheated may be glazed or warped, so inspect them at the same time, and replace a suspect hose rather than reusing it.",
          "Opening the hydraulic system means the brakes must be bled with fresh fluid of the grade shown on the master cylinder cap. Brakes are safety-critical, so if you're unsure about any step, have a qualified mechanic do or check the work.",
        ],
      },
    ],
    quoteDetails: [
      "VIN, or year, make, model and trim",
      "Which corner: front or rear, left or right",
      "Whether you want a loaded or unloaded caliper, and pads, rotors or a hose with it",
      "Rear calipers: manual or electronic parking brake",
    ],
    links: [
      { label: "Brake calipers", href: "/category/brakes/brake-calipers" },
      { label: "Brake pads", href: "/category/brakes/brake-pads" },
      { label: "Brake rotors", href: "/category/brakes/brake-rotors" },
      { label: "Brake parts", href: "/category/brakes" },
    ],
    related: ["brake-job-parts-checklist", "wheel-bearing-noise"],
    reviewStatus: "pending-mechanic-review",
  },
  {
    slug: "fuel-pump-failure-symptoms",
    title: "Fuel Pump Failure Symptoms and Causes",
    description:
      "Symptoms of a failing fuel pump, how to rule out the relay, fuse and pump control module first, and what to know before ordering a pump or full module.",
    h1: "Fuel pump symptoms: is it the pump, relay or module?",
    lede:
      "A weak or dead fuel pump can cause anything from a no-start to stalling at highway speed. Several cheaper parts can produce the same symptoms, so check them before buying a pump.",
    published: "2026-12-06",
    updated: "2026-12-06",
    sections: [
      {
        heading: "Common symptoms",
        paragraphs: ["Fuel delivery problems tend to show up when the engine needs the most fuel, or right at start-up."],
        bullets: [
          "The engine cranks normally but will not start, or starts only after several tries.",
          "Sputtering, hesitation or loss of power under load, such as climbing a hill or merging.",
          "Stalling that clears up after the vehicle cools down.",
          "A loud whine from the fuel tank area.",
          "Long cranking after the vehicle has been parked, which can also come from a leaking check valve or injector.",
          "Trouble codes for low fuel pressure or a lean mixture, such as P0087 or P0171, although these also have other causes.",
        ],
      },
      {
        heading: "Rule out the simple things first",
        paragraphs: [
          "On many vehicles you can hear the pump run for a moment when the ignition is switched on without starting the engine. If there is no sound, check the fuel pump fuse and relay before anything else; swapping the relay with an identical one from another circuit is a common quick test.",
          "Some vehicles, including many older Fords, have an inertia switch that cuts the pump after a jolt, and it can be reset by hand. Many newer vehicles run the pump through a separate fuel pump driver or control module, often mounted under the vehicle where corrosion attacks the connector. A failed module stops the pump just as surely as a failed pump.",
          "The reliable test is a fuel pressure reading compared with the maker's specification. On vehicles with a serviceable inline fuel filter, a clogged filter can cause low pressure too.",
        ],
      },
      {
        heading: "Pump only or complete module?",
        paragraphs: [
          "Most modern pumps live inside the tank as part of a module assembly that also holds the fuel level sender, float, strainer and sometimes the pressure regulator. A complete module costs more but replaces all of those parts at once, while a pump-only kit has to be fitted into the old housing.",
          "Direct-injection engines have a second, high-pressure pump mounted on the engine. It is a different part with its own symptoms and codes, so make sure the diagnosis points to the in-tank pump before you order.",
          "Working on the fuel system involves flammable vapor. Relieve fuel pressure first, work in a ventilated area away from sparks, and leave the job to a qualified mechanic if you aren't equipped for it.",
        ],
      },
    ],
    quoteDetails: [
      "VIN, or year, make, model, engine and fuel tank size if more than one was offered",
      "Pump only or complete module assembly",
      "Any trouble codes and fuel pressure readings",
      "Whether the relay, fuse and pump control module have been checked",
    ],
    links: [
      { label: "Fuel system parts", href: "/category/fuel-system" },
      { label: "Electrical parts and relays", href: "/category/electrical" },
      { label: "Filters and maintenance parts", href: "/category/filters-maintenance" },
      { label: "Find your VIN and engine code", href: "/fitment" },
    ],
    related: ["car-wont-start-battery-alternator-starter", "engine-code-from-vin"],
    reviewStatus: "pending-mechanic-review",
  },
  {
    slug: "engine-code-from-vin",
    title: "Find Your Engine Code From the VIN",
    description:
      "Where the engine code sits in a US VIN, how to decode it with NHTSA's free decoder, and where to find the engine code when the VIN doesn't show it.",
    h1: "How to find your engine code from the VIN",
    lede:
      "Many parts, from water pumps to gaskets and sensors, change with the engine. The engine code tells a parts specialist exactly which engine the vehicle was built with, and the VIN is usually the fastest way to find it.",
    published: "2026-12-06",
    updated: "2026-12-06",
    sections: [
      {
        heading: "Why the engine code matters",
        paragraphs: [
          "The same model is often sold with two or three engines in a single year, and some engines of the same size differ in internal parts, emissions equipment or fuel injection. Displacement alone, such as 3.5L, can match more than one engine family, so the code removes the guesswork.",
          "Getting it wrong is an expensive mistake. A timing kit, gasket set or sensor for the wrong engine may look almost identical in a photo and only show the difference when it is halfway installed, after the old part has already been removed.",
        ],
      },
      {
        heading: "Where the engine code is in a US VIN",
        paragraphs: [
          "Every vehicle built for the US market since the 1981 model year has a 17-character VIN. The first three characters identify the manufacturer, characters four through eight describe the vehicle, the ninth is a check digit and the tenth is the model year.",
          "Many manufacturers selling in North America, including Ford, GM and Stellantis brands, use the eighth character for the engine. For example, two otherwise identical pickups may differ only in that character because one has the V6 and the other the V8. Other makers spread engine information across several characters or don't include a readable engine code at all.",
        ],
        bullets: [
          "Characters 1 to 3: manufacturer and country (world manufacturer identifier).",
          "Characters 4 to 8: model, body, restraint system and, for many makers, the engine.",
          "Character 9: check digit used to catch typing errors.",
          "Character 10: model year. Character 11: assembly plant. Characters 12 to 17: serial number.",
        ],
      },
      {
        heading: "Decoding it for free",
        paragraphs: [
          "The National Highway Traffic Safety Administration offers a free online VIN decoder that reads the information manufacturers submit, often including displacement, cylinder count and fuel type. Enter the full VIN from the dashboard plate or the driver's door jamb rather than from memory, because one wrong character changes the result.",
        ],
      },
      {
        heading: "When the VIN doesn't show it",
        paragraphs: [
          "Look under the hood for the emissions control information label, which names the engine family and displacement. Many European vehicles also carry a vehicle data sticker, often in the trunk, spare wheel well or service booklet, that lists the engine code separately.",
          "The code is frequently stamped or printed on the engine block or a sticker on the valve cover too, though it can be hard to reach. If you can't find it, send us the VIN and a photo of the underhood label, and we will confirm the engine before quoting parts.",
        ],
      },
    ],
    quoteDetails: [
      "The full 17-character VIN",
      "A photo of the underhood emissions label, if the VIN is unclear",
      "Displacement and fuel type as shown on the registration or label",
      "The parts you need and any number on the old part",
    ],
    links: [
      { label: "Find your VIN and engine code", href: "/fitment" },
      { label: "Engine parts", href: "/category/engine" },
      { label: "Ignition parts", href: "/category/ignition" },
      { label: "Browse all parts categories", href: "/parts" },
    ],
    sources: [{ label: "NHTSA VIN Decoder", href: "https://vpic.nhtsa.dot.gov/decoder/" }],
    related: ["parts-by-vin", "fuel-pump-failure-symptoms"],
    reviewStatus: "pending-mechanic-review",
  },  {
    slug: "cv-axle-clicking-noise",
    title: "CV Axle Clicking Noise: What to Replace",
    description:
      "What a clicking CV joint sounds like, how a torn boot leads to failure, how to check the axle, and whether to replace the boot, the joint or the whole CV axle.",
    h1: "CV axle clicking: signs, checks and what to replace",
    lede:
      "Front-wheel-drive and all-wheel-drive vehicles send power to the wheels through CV axles. A rhythmic click in tight turns is the classic sign of a worn outer joint, and a torn rubber boot is usually where the trouble starts.",
    published: "2026-12-06",
    updated: "2026-12-06",
    sections: [
      {
        heading: "What the noises mean",
        paragraphs: ["Each CV axle has an outer joint near the wheel and an inner joint near the transmission or differential. They fail in different ways."],
        bullets: [
          "Clicking or popping that speeds up as you turn sharply while accelerating, such as in a parking lot, usually points to a worn outer joint.",
          "A clunk when shifting into Drive or Reverse, or when getting on and off the throttle, can come from a worn inner joint, though worn engine or transmission mounts cause similar knocks.",
          "Vibration that builds with acceleration and fades when coasting is often an inner joint problem.",
          "Grease sprayed around the inside of the wheel, on the suspension or on the brake parts means a boot has split.",
        ],
      },
      {
        heading: "Why the boot matters",
        paragraphs: [
          "The rubber or plastic boot keeps grease in and road grit and water out. Once it tears, the grease is flung out and dirt gets into the joint, which then wears quickly. Catching a torn boot early is the cheapest moment to act.",
          "Look at both boots on each axle with the wheels turned to full lock, using a flashlight. Cracks often hide in the folds of the boot, and a boot clamp that has slipped can leak just as badly as a split.",
        ],
      },
      {
        heading: "Boot kit, joint or complete axle?",
        paragraphs: [
          "If the boot has only just torn and the joint is quiet, a boot kit with fresh grease and clamps can save the joint, though fitting one means removing the axle and cleaning the joint thoroughly. Split boot designs avoid removing the joint but are generally considered a short-term fix.",
          "When the joint already clicks or knocks, the usual repair is a complete new or remanufactured CV axle. Fitting a whole axle is often quicker than rebuilding one joint, and both joints and boots are replaced at the same time.",
          "Axles differ by side, and the left and right axles on many front-wheel-drive cars are different lengths. Transmission type, all-wheel drive and ABS tone rings also change the part, so the VIN matters.",
        ],
      },
      {
        heading: "During the repair",
        paragraphs: [
          "Many axle nuts are meant to be used once and tightened to a specific torque with the vehicle's weight on the wheels. Some transmissions lose fluid when the axle comes out, so check the level afterward. The axle holds the wheel to the drivetrain, so if you're unsure about any step, ask a qualified mechanic.",
        ],
      },
    ],
    quoteDetails: [
      "VIN, or year, make, model, engine and transmission",
      "Which side, front or rear, and whether the vehicle is FWD, AWD or 4WD",
      "Whether you need a complete axle, a boot kit or an axle seal",
      "A photo of the damaged boot or any number on the old axle",
    ],
    links: [
      { label: "Drivetrain and CV axle parts", href: "/category/drivetrain" },
      { label: "Wheel bearings and hub assemblies", href: "/category/suspension/wheel-bearings" },
      { label: "Suspension and steering parts", href: "/category/suspension" },
      { label: "Find your VIN and drivetrain details", href: "/fitment" },
    ],
    related: ["wheel-bearing-noise", "control-arm-bushings"],
    reviewStatus: "pending-mechanic-review",
  },
  {
    slug: "control-arm-bushings",
    title: "Control Arm Bushings: Symptoms and Fixes",
    description:
      "Signs of worn control arm bushings and ball joints, how to check them, and whether to replace the bushing alone or the complete control arm assembly.",
    h1: "Control arm bushings: symptoms, checks and repair options",
    lede:
      "Control arms connect the wheel hub to the vehicle's frame, and rubber bushings let them pivot quietly. When those bushings crack or separate, you hear clunks and feel looseness long before anything breaks.",
    published: "2026-12-06",
    updated: "2026-12-06",
    sections: [
      {
        heading: "Common symptoms",
        paragraphs: ["Worn bushings rarely fail suddenly. Look for a pattern of these signs."],
        bullets: [
          "A clunk or knock over bumps, potholes or driveway ramps.",
          "Steering that feels vague or wanders on the highway.",
          "The vehicle shifts or pulls when braking hard.",
          "Uneven wear on the inner or outer edge of the front tires.",
          "Visible cracks, tears or rubber that has pulled away from the metal sleeve.",
        ],
      },
      {
        heading: "Why bushings wear out",
        paragraphs: [
          "Rubber bushings flex every time the suspension moves, and the rubber slowly hardens with heat, age and exposure to oil or road salt. Oil leaking from an engine or power steering system onto a bushing softens the rubber and speeds up the damage.",
          "Driving on rough roads, carrying heavy loads and fitting larger wheels and tires all add stress. On many vehicles the rear lower bushing of the front control arm takes the most force during braking, so it is often the first one to crack.",
        ],
      },
      {
        heading: "How to check them",
        paragraphs: [
          "With the vehicle safely supported, look at each bushing where the arm meets the frame. A pry bar placed gently between the arm and its mount shows whether the arm moves more than the rubber should allow. A helper rocking the steering wheel while you watch can reveal movement too.",
          "Check the ball joint at the outer end of the arm at the same time. Many control arms come with the ball joint already fitted, and a worn joint is a safety issue because it holds the knuckle to the arm.",
        ],
      },
      {
        heading: "Bushing only or complete arm?",
        paragraphs: [
          "Pressing out old bushings and pressing in new ones needs a press or special tools and can take longer than swapping the arm. A complete control arm assembly usually arrives with new bushings and often a new ball joint installed, which suits most daily drivers.",
          "Replacement bushings are still useful on vehicles where complete arms are hard to find or expensive, and on older and classic vehicles. Polyurethane bushings feel firmer but transmit more road noise, while rubber matches the original ride.",
        ],
      },
      {
        heading: "Fitting tips",
        paragraphs: [
          "Rubber bushings are generally tightened with the suspension at normal ride height, not hanging, so they are not twisted when the vehicle sits on its wheels. A wheel alignment afterward is almost always needed. Suspension parts affect steering and braking, so leave the job to a qualified mechanic if you're unsure.",
        ],
      },
    ],
    quoteDetails: [
      "VIN, or year, make, model and drive type",
      "Upper or lower arm, front or rear, left or right",
      "Complete arm, arm with ball joint, or bushings only",
      "Any lift kit or aftermarket suspension fitted",
    ],
    links: [
      { label: "Control arms", href: "/category/suspension/control-arms" },
      { label: "Ball joints", href: "/category/suspension/ball-joints" },
      { label: "Suspension and steering parts", href: "/category/suspension" },
      { label: "Struts and strut assemblies", href: "/category/suspension/struts" },
    ],
    related: ["shocks-vs-struts", "cv-axle-clicking-noise"],
    reviewStatus: "pending-mechanic-review",
  },
  {
    slug: "headlight-assembly-replacement",
    title: "Headlight Assembly Replacement Guide",
    description:
      "When to replace a headlight assembly instead of a bulb, how halogen, HID and LED versions differ, what makes one legal for US roads, and what to send us.",
    h1: "Headlight assembly replacement: what to know before you order",
    lede:
      "A cracked lens, water inside the housing or a broken mounting tab usually means the whole headlight assembly needs replacing. Getting the right one depends on details that are easy to miss in a photo.",
    published: "2026-12-06",
    updated: "2026-12-06",
    sections: [
      {
        heading: "Bulb or whole assembly?",
        paragraphs: [
          "If the light simply stopped working, try a new bulb and check the fuse and connector first. A complete assembly is the answer when the lens is cracked or badly yellowed beyond restoring, the housing is full of condensation that won't clear, the mounting tabs are broken, or the reflector inside has burned or flaked.",
          "On many LED headlights the light source is built into the unit and cannot be changed separately, so a failed LED section can mean a new assembly.",
        ],
      },
      {
        heading: "Halogen, HID or LED?",
        paragraphs: [
          "Vehicles of the same model and year can be built with different headlight technologies depending on trim and packages. Each version has its own housing, wiring and sometimes a control module, and they are not swapped by simply changing the bulb.",
        ],
        bullets: [
          "Halogen: a replaceable bulb with a size code printed on its base.",
          "HID or xenon: a gas-discharge bulb with a ballast that runs at high voltage. Disconnect power before touching it.",
          "LED: often a sealed unit with its own driver module.",
          "Adaptive or auto-leveling lights have motors and sensors, so the replacement must match.",
        ],
      },
      {
        heading: "Fitting a new assembly",
        paragraphs: [
          "On many cars the front bumper cover has to be loosened or removed to reach the headlight bolts, so allow more time than the photo suggests. Transfer any parts that don't come with the new unit, such as bulbs, rubber seals or the leveling motor, and check the listing to see what is included.",
          "Before closing everything up, switch on the low beams, high beams and turn signals to confirm each one works, and make sure the connector is clipped fully home so water can't get in.",
        ],
      },
      {
        heading: "Legal for US roads",
        paragraphs: [
          "Look for the DOT marking on the lens of any replacement assembly, which shows the maker certifies it for US road use. Some styled aftermarket lamps are sold for off-road or show use only, and they may not pass a state vehicle inspection.",
          "After fitting a new assembly, aim the headlights using the adjusters on the housing. A badly aimed light can blind oncoming drivers or leave you with too little light on the road.",
        ],
      },
      {
        heading: "OEM, OE-quality or economy?",
        paragraphs: [
          "Factory assemblies give the closest match in fit, color and beam pattern. Certified aftermarket assemblies, often labeled CAPA certified for collision parts, are tested for fit and appearance against the original. Economy units cost less but can vary more in fit and lens durability, so replace both sides at once if matching appearance matters to you.",
        ],
      },
    ],
    quoteDetails: [
      "VIN, or year, make, model and trim",
      "Driver side, passenger side or both",
      "Halogen, HID or LED, and whether the lights turn with the steering",
      "A photo of the front of the vehicle and of the damaged headlight",
    ],
    links: [
      { label: "Lighting parts", href: "/category/lighting" },
      { label: "Auto body parts", href: "/category/body-parts" },
      { label: "Electrical parts", href: "/category/electrical" },
      { label: "OEM vs aftermarket parts", href: "/guides/oem-vs-aftermarket-parts" },
    ],
    related: ["oem-vs-aftermarket-parts", "parts-by-vin"],
    reviewStatus: "pending-mechanic-review",
  },  {
    slug: "discontinued-brand-parts",
    title: "Parts for Discontinued Car Brands",
    description:
      "How to find parts for Pontiac, Oldsmobile, Saturn, Mercury, Plymouth and other discontinued brands, using sister models, VINs and the original part numbers.",
    h1: "Finding parts for discontinued car brands",
    lede:
      "Plenty of Pontiacs, Mercurys and Saturns are still on US roads even though the brands are gone. Most of them were built alongside models from brands that still exist, and that link is usually the key to finding parts.",
    published: "2026-12-06",
    updated: "2026-12-06",
    sections: [
      {
        heading: "Why parts are still out there",
        paragraphs: [
          "When an automaker closes a brand, the vehicles it sold were usually engineered with other models in the same company. Engines, transmissions, brakes and suspension parts were often shared, so many mechanical parts continued to be made for the sister models. Body panels, trim, badges and lighting are the harder pieces, because they were unique to the closed brand.",
        ],
      },
      {
        heading: "Common sister-model pairs",
        paragraphs: ["These examples show how the parts search can start from a related model. Each pair shares a platform and many mechanical parts, not every part, so the VIN still decides."],
        bullets: [
          "Mercury Grand Marquis and Ford Crown Victoria.",
          "Mercury Mariner and Ford Escape.",
          "Plymouth Neon and Dodge Neon.",
          "Pontiac Vibe and Toyota Matrix, which were built in the same California plant.",
          "Pontiac G6 and Chevrolet Malibu, built on a related GM platform.",
          "Saturn Outlook, GMC Acadia, Buick Enclave and Chevrolet Traverse.",
        ],
      },
      {
        heading: "Easier and harder parts to find",
        paragraphs: [
          "Wear parts such as brake pads, rotors, filters, belts, spark plugs, shocks and wheel bearings are usually the easiest, because aftermarket brands list them by the original application and the sister models keep demand alive. Engine and transmission internals are often shared too.",
          "Brand-specific parts are harder: grilles, headlights, tail lights, interior trim, emblems and some electronic modules. Modules may also need programming to the vehicle, which a dealer for the sister brand or an independent shop with the right tools can sometimes do.",
        ],
      },
      {
        heading: "When the brands ended",
        paragraphs: [
          "Knowing roughly when a brand stopped helps set expectations. Plymouth ended in the early 2000s and Oldsmobile shortly after. General Motors wound down Pontiac, Saturn and Hummer around 2010, and Ford ended Mercury around the same time. The newer the vehicle, the more likely its mechanical parts are still in regular production.",
        ],
      },
      {
        heading: "How to search for the right part",
        paragraphs: [
          "Start with the full VIN. It still decodes to the original model, engine and plant, and parts catalogs use it the same way they do for current brands. Next, look for numbers on the old part itself: GM, Ford and Chrysler part numbers often carried over to the sister model and can be cross-referenced to aftermarket brands.",
          "For body and trim pieces, used parts from a recycler are often the only option, while new reproduction panels exist for some popular older models. A clear photo of the part and where it mounts helps a parts specialist tell the versions apart.",
        ],
      },
    ],
    quoteDetails: [
      "The full 17-character VIN",
      "Engine size and transmission type",
      "Any part number stamped or printed on the old part",
      "Photos of the part and where it fits on the vehicle",
    ],
    links: [
      { label: "Find your VIN and engine code", href: "/fitment" },
      { label: "Browse all parts categories", href: "/parts" },
      { label: "Auto body parts", href: "/category/body-parts" },
      { label: "OEM vs aftermarket parts", href: "/guides/oem-vs-aftermarket-parts" },
    ],
    related: ["classic-car-parts-nos-reproduction", "parts-by-vin"],
    reviewStatus: "pending-mechanic-review",
  },
  {
    slug: "classic-car-parts-nos-reproduction",
    title: "Classic Car Parts: NOS vs Reproduction",
    description:
      "What NOS, reproduction, rebuilt and used classic car parts are, the trade-offs of each, and what details help when sourcing parts for a restoration or repair.",
    h1: "Classic car parts: NOS, reproduction, rebuilt or used?",
    lede:
      "Parts for older vehicles come from four main sources, and each one suits a different kind of project. Knowing the terms helps you compare quotes and decide what matters most for your car.",
    published: "2026-12-06",
    updated: "2026-12-06",
    sections: [
      {
        heading: "The four kinds of parts",
        paragraphs: ["Sellers of vintage parts use these labels constantly, and they mean different things for fit, finish and value."],
        bullets: [
          "NOS (new old stock): original parts made years ago, never installed, often still in the period packaging. They give the most authentic result but can be scarce, and rubber or gaskets may have aged on the shelf.",
          "Reproduction: newly made parts copied from the original design. Quality ranges from excellent licensed reproductions to rough copies, so fit and materials vary by maker.",
          "Rebuilt or remanufactured: an original unit, such as a carburetor, brake booster or generator, restored with new wear parts. A core charge often applies.",
          "Used or salvage: original parts removed from another vehicle. Good for trim and body pieces that are no longer made, but condition varies widely.",
        ],
      },
      {
        heading: "Which suits your project?",
        paragraphs: [
          "For a concours or show restoration, original or NOS parts with correct markings usually matter most. For a car that is driven regularly, quality reproduction or modern aftermarket parts often make more sense for wear items such as brakes, suspension bushings and seals, because newer materials can last longer.",
          "Safety parts deserve extra care on any older vehicle. Brake hoses, wheel cylinders, master cylinders and tires age even when unused, so long-stored NOS rubber parts may not be the safest choice for a car you drive.",
        ],
      },
      {
        heading: "Upgrades that keep originality",
        paragraphs: [
          "Many owners fit modern parts that look period-correct but improve safety or reliability, such as dual-circuit brake master cylinders, electronic ignition hidden inside an original distributor cap, or radial tires in a classic sidewall style. Keeping the original parts in storage lets the car be returned to factory condition later.",
          "If the car is insured on an agreed-value or collector policy, or judged at shows, check whether such changes affect its value or class before you buy.",
        ],
      },
      {
        heading: "Identifying the right part",
        paragraphs: [
          "Vehicles built before the 1981 model year use shorter serial numbers that differ by manufacturer, so the 17-character VIN rules don't apply. Body tags, cowl tags or trim tags on many older cars record the body style, paint, trim and build date, and engine and axle codes are often stamped on the parts themselves.",
          "Mid-year production changes were common, so the build date can matter as much as the model year. Photos of the old part, its markings and any tags on the car make it much easier to find an exact match.",
        ],
      },
    ],
    quoteDetails: [
      "Year, make, model, body style and engine",
      "The serial number and any body or cowl tag details",
      "Whether you want NOS, reproduction, rebuilt or used, if you have a preference",
      "Photos of the part, its markings and where it mounts",
    ],
    links: [
      { label: "Find your VIN and vehicle details", href: "/fitment" },
      { label: "Browse all parts categories", href: "/parts" },
      { label: "Engine parts", href: "/category/engine" },
      { label: "Brake parts", href: "/category/brakes" },
    ],
    related: ["discontinued-brand-parts", "oem-vs-aftermarket-parts"],
    reviewStatus: "pending-mechanic-review",
  },
  {
    slug: "catalytic-converter-replacement",
    title: "Catalytic Converter Replacement Guide",
    description:
      "How to tell if a catalytic converter has really failed, OEM vs aftermarket options, federal and California rules, and what details a replacement quote needs.",
    h1: "Catalytic converter replacement: what to know first",
    lede:
      "A converter is one of the few exhaust parts where the right choice depends on emissions paperwork as much as on fit. This guide covers diagnosis, the main replacement options and the rules that decide which one you can use.",
    published: "2026-12-06",
    updated: "2026-12-06",
    sections: [
      {
        heading: "What the converter does",
        paragraphs: [
          "A catalytic converter uses a ceramic or metal honeycomb coated with precious metals to turn carbon monoxide, unburned fuel and nitrogen oxides into less harmful gases. Most gasoline vehicles built for the US market have at least one, and many V6 and V8 engines have one for each bank of cylinders, sometimes built into the exhaust manifold.",
          "Oxygen sensors before and after the converter let the engine computer judge how well it is working. When the downstream sensor signal starts to look like the upstream one, the computer concludes the converter is no longer storing and releasing oxygen as it should.",
        ],
      },
      {
        heading: "Signs it may have failed, and what to rule out",
        paragraphs: [
          "Common signs are a check engine light with an efficiency code, a rattle from loose substrate inside the shell, a rotten-egg smell, sluggish acceleration from a clogged core, or a failed emissions inspection.",
          "Before ordering, have a shop confirm the diagnosis. A lazy or failed oxygen sensor, an exhaust leak ahead of the downstream sensor, or an engine running rich can all mimic a dead converter. If the old unit melted or clogged, find out why: repeated misfires, oil consumption and coolant entering the combustion chamber are typical causes, and they will damage a new converter just as quickly.",
        ],
      },
      {
        heading: "OEM, direct-fit aftermarket or universal",
        paragraphs: ["Replacement converters come in three broad forms, and each suits a different situation."],
        bullets: [
          "OEM: the vehicle maker's own part, matched to the original emissions certification. It is the straightforward choice while the factory emissions warranty still applies and is often the only option for some late-model vehicles.",
          "Direct-fit aftermarket: built to bolt in where the original was, with the same flanges, sensor ports and hangers. It must be made for the specific vehicle and emissions certification, not just the engine size.",
          "Universal: a converter body that an exhaust shop welds into the existing pipe. It suits older vehicles where a direct-fit unit isn't made, but it must still be approved for that vehicle where state rules require it.",
        ],
      },
      {
        heading: "Federal and California rules",
        paragraphs: [
          "The federal Clean Air Act prohibits removing or disabling emissions controls, and the EPA's tampering enforcement policy names catalysts among the exhaust controls covered. Replacing a converter with a straight pipe or test pipe on a road vehicle is therefore not a legal option anywhere in the US.",
          "California has stricter rules. According to the California Air Resources Board, a new aftermarket converter must have an Executive Order exemption that lists the specific vehicles it can be installed on, and used converters cannot legally be sold or installed in the state. CARB's lookup uses the make, model, model year, engine size and the test group or engine family shown on the emissions label. Several other states follow California's standards, so check the rules where the vehicle is registered. This is general information, not legal advice.",
        ],
      },
      {
        heading: "Theft replacements",
        paragraphs: [
          "If the converter was stolen, the cut pipe on each side usually needs repair as well, and oxygen sensors are often damaged or missing. Photos of the underside show which sections are gone, and a police report number is useful for an insurance claim. Ask the shop about a shield or cage if the vehicle is a common theft target.",
        ],
      },
    ],
    quoteDetails: [
      "The full VIN",
      "The state where the vehicle is registered",
      "A photo of the emissions label under the hood, showing the engine family or test group",
      "Which converter you need (front, rear, left or right bank) and whether oxygen sensors are needed too",
    ],
    links: [
      { label: "Exhaust parts", href: "/category/exhaust" },
      { label: "Find your VIN and emissions details", href: "/fitment" },
      { label: "Engine parts", href: "/category/engine" },
      { label: "OEM vs aftermarket parts", href: "/guides/oem-vs-aftermarket-parts" },
    ],
    sources: [
      { label: "CARB: Aftermarket Catalytic Converters", href: "https://ww2.arb.ca.gov/aftermarket-catalytic-converters" },
      {
        label: "EPA Enforcement Policy on Vehicle and Engine Tampering (2020)",
        href: "https://www.epa.gov/sites/default/files/2020-12/documents/epatamperingpolicy-enforcementpolicyonvehicleandenginetampering.pdf",
      },
    ],
    related: ["oem-vs-aftermarket-parts", "engine-code-from-vin"],
    reviewStatus: "pending-mechanic-review",
  },
  {
    slug: "timing-belt-chain-kit",
    title: "Timing Belt & Chain Kits: What's Inside",
    description:
      "What comes in a timing belt kit or timing chain kit, why tensioners, guides and water pumps are often replaced together, and how to match the kit to the engine.",
    h1: "Timing belt and chain kits: what's in the box and why",
    lede:
      "A timing job takes a lot of labor to reach a few inexpensive parts, so most shops replace everything that wears in the same area at once. Kits exist to make that easy, but their contents vary more than the names suggest.",
    published: "2026-12-06",
    updated: "2026-12-06",
    sections: [
      {
        heading: "Belt or chain: how to tell which you have",
        paragraphs: [
          "The timing drive keeps the crankshaft and camshafts turning in step so the valves open at the right moment. A belt is made of reinforced rubber and runs dry behind a plastic cover; a chain is metal, runs in engine oil and sits behind a sealed metal cover bolted to the block.",
          "The owner's manual or the maintenance schedule normally says whether the engine has a belt, because belts have a listed replacement interval. If the manual doesn't mention one, the engine most likely uses a chain. The engine code from the VIN settles it for a parts catalog.",
        ],
      },
      {
        heading: "Interference and non-interference engines",
        paragraphs: [
          "On an interference engine, the valves and pistons share space at different moments of the cycle. If the belt or chain breaks or jumps a tooth, the parts can collide, bending valves and sometimes damaging pistons. On a non-interference engine, a broken belt usually just stops the engine without internal damage.",
          "Many modern engines are interference designs. That is why replacing a belt on schedule matters, and why a rattling chain at cold start deserves attention rather than waiting for it to get worse.",
        ],
      },
      {
        heading: "What a timing belt kit usually contains",
        paragraphs: ["Kit contents differ by brand and engine. A typical belt kit includes some or all of these:"],
        bullets: [
          "The timing belt itself, matched to the tooth count and width of the engine.",
          "A tensioner, either a spring-loaded mechanical one or a hydraulic tensioner with a separate pulley.",
          "One or more idler pulleys that guide the belt around the drive.",
          "In a kit sold with a water pump, the pump and its gasket, for engines where the belt drives the pump.",
          "Sometimes the camshaft and crankshaft front seals, which are easy to reach once the belt is off.",
        ],
      },
      {
        heading: "What a timing chain kit usually contains",
        paragraphs: [
          "Chain kits normally include the chain or chains, the tensioner, the plastic or metal guides, and the sprockets on the crankshaft and camshafts. Some add the timing cover gasket and front seal; others leave them out, so check before assuming. Engines with variable valve timing may also need cam phasers, which are often sold separately.",
          "Chains wear by stretching slightly as the pins and links wear. Common signs are a rattle at start-up, timing correlation codes between the crankshaft and camshaft sensors, and a check engine light with rough running. Low or old oil speeds up wear, so the oil service history is worth knowing before the job.",
        ],
      },
      {
        heading: "Matching the kit to the engine",
        paragraphs: [
          "The same model can be built with several engines in one year, and even one engine can change part-way through production. Use the full VIN and the engine code, and note whether the vehicle has the original engine. Shops often prefer a kit from one maker so every part is designed to work together.",
        ],
      },
    ],
    quoteDetails: [
      "The full VIN and the engine code",
      "Whether you need a belt or chain kit, and with or without water pump",
      "Whether seals, cover gaskets or cam phasers should be included",
      "Any brand your shop prefers",
    ],
    links: [
      { label: "Engine parts", href: "/category/engine" },
      { label: "Cooling system parts", href: "/category/cooling" },
      { label: "Find your VIN and engine code", href: "/fitment" },
    ],
    related: ["engine-code-from-vin", "engine-overheating-parts-to-check"],
    reviewStatus: "pending-mechanic-review",
  },
  {
    slug: "fleet-parts-by-vin",
    title: "Ordering Fleet Parts by VIN",
    description:
      "How fleet managers and shops can keep a VIN list, standardize parts across a mixed fleet and send parts requests that are quick to match and easy to audit.",
    h1: "Ordering fleet parts by VIN: a practical guide",
    lede:
      "A fleet of similar-looking vans or pickups can hide several engines, axle ratios and brake packages. Keeping each unit's VIN and build details on file turns parts ordering from guesswork into a quick lookup.",
    published: "2026-12-06",
    updated: "2026-12-06",
    sections: [
      {
        heading: "Why the same model isn't always the same truck",
        paragraphs: [
          "Fleet vehicles are often bought in batches across several model years, from different dealers, with different option packages. Two vans with matching paint and badges can have different engines, wheelbases, roof heights, payload ratings or brake sizes, and a mid-year production change can split a single model year in two.",
          "Upfitted vehicles add another layer. Service bodies, ladder racks, plows and liftgates can change the springs, alternators or wiring a truck uses, and the upfitter's parts are not listed in the vehicle maker's catalog.",
        ],
      },
      {
        heading: "Build a unit list once",
        paragraphs: ["A simple spreadsheet with one row per vehicle saves time on every order. Useful columns include:"],
        bullets: [
          "Fleet unit number and the full 17-character VIN.",
          "Year, make, model, body style, engine and transmission.",
          "Gross vehicle weight rating and axle ratio, from the door-jamb label and the build sheet.",
          "Upfitter name and equipment, such as a service body, plow or liftgate.",
          "Notes on parts already replaced and the brand used, so the next order can match it.",
        ],
      },
      {
        heading: "Standardize where it makes sense",
        paragraphs: [
          "Choosing one brand and grade for common wear items, such as brake pads, filters and wiper blades, makes stock on the shelf easier to manage and gives drivers consistent braking feel across the fleet. Keep the choice tied to the duty cycle: delivery vans that stop constantly and highway units that rarely brake may justify different friction compounds.",
          "Standardizing doesn't mean assuming interchangeability. Confirm each part against each VIN, especially for brakes, steering and suspension, where a close match is not good enough.",
        ],
      },
      {
        heading: "Sending a request that is easy to match",
        paragraphs: [
          "Group requests by unit, not by part. A line that reads unit number, VIN, part, position and quantity can be checked quickly and leaves a clear record for the maintenance file. Include your purchase order or work order reference so invoices can be matched to the repair later.",
          "When the old part is already off the vehicle, photos of it and any numbers stamped on it help resolve versions the VIN alone can't separate. Elite Enterprizes checks each line against the VIN and returns an itemized quote listing fitment, price and availability for every part before anything is ordered.",
        ],
      },
      {
        heading: "Recalls and records",
        paragraphs: [
          "Check open safety recalls for each VIN on the NHTSA recall lookup or through the maker's fleet portal, because recall repairs are done by franchised dealers at no charge to the owner. Keeping receipts with the VIN and part details also helps with any warranty claim on the part itself.",
        ],
      },
    ],
    quoteDetails: [
      "Unit number and full VIN for each vehicle",
      "Part, position (front or rear, left or right) and quantity per unit",
      "Upfit equipment that affects the part, if any",
      "Your purchase order or work order reference",
    ],
    links: [
      { label: "Fleet and commercial sourcing", href: "/fleet" },
      { label: "Filters and maintenance parts", href: "/category/filters-maintenance" },
      { label: "How we confirm fitment", href: "/fitment" },
      { label: "Finding car parts by VIN", href: "/guides/parts-by-vin" },
    ],
    sources: [{ label: "NHTSA: Check for safety recalls", href: "https://www.nhtsa.gov/recalls" }],
    related: ["parts-by-vin", "brake-job-parts-checklist"],
    reviewStatus: "pending-mechanic-review",
  },
  {
    slug: "oem-vs-aftermarket-spark-plugs",
    title: "OEM vs Aftermarket Spark Plugs",
    description:
      "How dealer and aftermarket spark plugs compare, which specifications must match the engine, and why a plug change can bring on a misfire or a hard start.",
    h1: "OEM vs aftermarket spark plugs: what has to match",
    lede:
      "A spark plug looks like a simple part, yet the wrong one can cause misfires, poor fuel economy or, in rare cases, engine damage. Whether you buy a dealer box or an independent brand matters less than matching the plug the engine was designed around.",
    published: "2026-12-08",
    updated: "2026-12-08",
    sections: [
      {
        heading: "Who actually makes the plug",
        paragraphs: [
          "Vehicle makers don't usually manufacture their own spark plugs. The plug in a dealer-branded box is generally built by one of the large ignition manufacturers to the vehicle maker's specification, and the same manufacturer often sells a closely related plug under its own name.",
          "That means the useful question is not OEM or aftermarket, but whether the replacement has the same design and specification as the original. A plug from the original supplier in the matching type is usually the closest substitute. A plug from another maker can work well too, provided every specification lines up.",
        ],
      },
      {
        heading: "The specifications that must match",
        paragraphs: ["Before comparing brands, check that the replacement agrees with the original on each of these points:"],
        bullets: [
          "Thread diameter and reach, so the firing tip sits at the right depth in the combustion chamber.",
          "Seat type: a flat seat with a crush gasket or a tapered seat with no gasket. The two are not interchangeable.",
          "Hex size, which decides the socket and sometimes whether the plug clears the well in the cylinder head.",
          "Heat range, meaning how quickly the tip sheds heat. Brands use different numbering, and on some scales a higher number means a colder plug while on others it means a hotter one, so compare through a cross-reference rather than by the number alone.",
          "Electrode material and design, such as copper core, single platinum, double platinum or iridium.",
          "The gap the engine maker specifies.",
        ],
      },
      {
        heading: "Why electrode material matters",
        paragraphs: [
          "Precious-metal electrodes erode slowly, which is why engines built with iridium or platinum plugs have long service intervals. Fitting a copper-core plug in their place will run, but it wears much sooner and the original interval no longer applies.",
          "Some engines use a waste-spark system, where one coil fires two cylinders at once and half the plugs fire with reversed polarity. These engines are often specified with double-platinum or iridium plugs because both electrodes wear. A plug with precious metal on only the center electrode can wear unevenly in that setup.",
        ],
      },
      {
        heading: "Misfires or hard starts after a plug change",
        paragraphs: [
          "When an engine runs worse right after new plugs, the usual suspects are the gap, a cracked insulator, a coil boot that was torn on removal, or a plug type the engine doesn't like. Turbocharged and direct-injection engines tend to be the most sensitive to heat range and gap.",
          "Many fine-wire plugs come pre-gapped. Check the gap with a wire gauge, and don't pry against the thin center electrode, which can break. Tighten to the torque the plug maker lists, and follow its advice on thread compound, since some makers recommend against anti-seize on plated threads because it changes the effective torque.",
          "A few engines are known for plugs that seize in aluminum heads or break during removal. On those, look up the vehicle maker's service information before starting, and let the engine cool fully first.",
        ],
      },
      {
        heading: "Coils, boots and wires at the same time",
        paragraphs: [
          "Coil boots harden with heat and can crack or stick to the old plug. If a boot tears, replace it rather than reusing it, because a damaged boot lets the spark track to the cylinder head. On older engines with plug wires, check the wires for cracks or burn marks before reconnecting them.",
        ],
      },
    ],
    quoteDetails: [
      "The full VIN, which identifies the engine",
      "The plug type or number printed on one of the old plugs, if you have one",
      "Whether you also need coils, coil boots or plug wires",
      "Any misfire code, for example one that names a single cylinder",
    ],
    links: [
      { label: "Spark plugs and ignition parts", href: "/category/ignition" },
      { label: "Find your VIN and engine code", href: "/fitment" },
      { label: "Engine parts", href: "/category/engine" },
    ],
    related: ["oem-vs-aftermarket-parts", "engine-code-from-vin"],
    reviewStatus: "pending-mechanic-review",
  },
  {
    slug: "squealing-serpentine-belt-tensioner",
    title: "Squealing Belt: Belt or Tensioner?",
    description:
      "How to tell whether a squealing or chirping alternator belt needs a new belt, tensioner, idler or alternator pulley, and what to check before ordering parts.",
    h1: "Squealing alternator belt: belt, tensioner or pulley?",
    lede:
      "Most cars and trucks drive the alternator with a single ribbed belt, often called the serpentine or accessory belt. When it squeals, chirps or rumbles, the belt itself is only one possible cause, and fitting a new belt on a worn tensioner often brings the noise straight back.",
    published: "2026-12-08",
    updated: "2026-12-08",
    sections: [
      {
        heading: "What the belt drives",
        paragraphs: [
          "Depending on the engine, the same belt can turn the alternator, the A/C compressor, a hydraulic power steering pump and the water pump. Older engines often use two or three separate V-belts instead, each with its own adjuster.",
          "If the belt breaks, the battery stops charging and hydraulic steering loses its assist. On engines where the belt also drives the water pump, the engine can overheat quickly, so stop driving once the temperature gauge starts to climb.",
        ],
      },
      {
        heading: "Match the noise to the likely cause",
        paragraphs: ["The kind of noise, and when it happens, narrows down the part:"],
        bullets: [
          "A loud squeal at cold start, with the steering at full lock or when the A/C engages usually means the belt is slipping. A worn belt, a weak tensioner or fluid on the belt are the common reasons.",
          "A short, repeated chirp at idle often points to a pulley that is slightly out of line with the others.",
          "A steady rumble, growl or grinding that changes with engine speed is more likely a worn bearing in the tensioner, an idler pulley or the alternator.",
          "A rattle or vibration that comes and goes near idle can come from a failing one-way clutch pulley on the alternator, which many newer engines use to smooth out the belt drive.",
        ],
      },
      {
        heading: "Checks before you order",
        paragraphs: [
          "With the engine off and the key removed, look at the ribbed side of the belt. Cracks across the ribs, missing chunks, a shiny glazed surface or fraying edges all mean replacement. Modern belts made from EPDM rubber often wear without cracking, so a belt wear gauge that sits in the grooves gives a better answer than the eye.",
          "Look for oil, coolant or power steering fluid on the belt and pulleys. Contamination makes a new belt slip too, so the leak has to be fixed first. Belt dressing sprays may quiet the noise for a while, but they hide the cause and can attract dirt.",
          "With the belt removed, spin each idler and the tensioner pulley by hand. A good pulley turns smoothly and quietly; roughness, a gritty feel or side-to-side play means the bearing is worn. Many tensioners have marks that show whether the arm is within its working range, and an arm that bounces hard with the engine running suggests a weak damper.",
        ],
      },
      {
        heading: "Doing the job",
        paragraphs: [
          "Photograph the belt routing, or find the diagram on the label under the hood, before taking anything off. Some engines use a stretch-fit belt with no tensioner, which needs a special installation tool, so check the service information first. Keep hands, tools and loose clothing clear of the belt whenever the engine is running.",
          "Because the tensioner spring and the belt wear together, many shops replace the belt, tensioner and idlers in one visit. That avoids paying for the same labor twice if an old pulley fails soon after.",
        ],
      },
    ],
    quoteDetails: [
      "The full VIN, or year, make, model and engine",
      "Whether the vehicle has A/C and hydraulic or electric power steering",
      "The length and rib count printed on the old belt, if still legible",
      "Which parts you want: belt only, or belt with tensioner, idlers or alternator pulley",
    ],
    links: [
      { label: "Engine parts", href: "/category/engine" },
      { label: "Filters and maintenance parts", href: "/category/filters-maintenance" },
      { label: "Alternators", href: "/category/electrical/alternators" },
    ],
    related: ["car-wont-start-battery-alternator-starter", "engine-overheating-parts-to-check"],
    reviewStatus: "pending-mechanic-review",
  },
  {
    slug: "oem-part-number-lookup",
    title: "OEM Part Number Lookup and Supersessions",
    description:
      "Where to find an OEM part number, what casting and supplier numbers are, and what to do when a number is superseded or no longer available from the maker.",
    h1: "OEM part number lookup: finding, reading and replacing numbers",
    lede:
      "A factory part number is the most exact way to describe a part, but only when it is the right number. Old parts carry several kinds of markings, and the maker's catalog keeps changing numbers over the years, so a lookup is worth doing carefully.",
    published: "2026-12-08",
    updated: "2026-12-30",
    sections: [
      {
        heading: "Part numbers, casting numbers and supplier numbers",
        paragraphs: [
          "A single old part can carry three or four different numbers, and only one of them is the service part number the vehicle maker sells it under. Knowing which is which avoids most lookup mistakes.",
        ],
        bullets: [
          "Service part number: the number the vehicle maker uses to sell the part through its dealers. It may be on a label or tag, but it is often not printed on the part at all.",
          "Casting or forging number: cast into metal parts such as housings, brackets and manifolds. It identifies the raw casting, which can be machined into several different finished parts.",
          "Supplier number: the code the company that built the part uses internally. It can help identify an OE-supplier version but may not match anything in the vehicle maker's catalog.",
          "Date and plant codes: show when and where the part was made, not what it is.",
        ],
      },
      {
        heading: "Looking a number up by VIN",
        paragraphs: [
          "Dealer parts counters and the vehicle makers' online parts catalogs look parts up by VIN and show exploded diagrams with a callout for each component. The VIN filters out most of the options that don't apply, though some catalogs still list two or three candidates split by production date, trim or factory option code.",
          "When a diagram offers several numbers for the same position, the deciding detail is often printed on the vehicle itself: the build date on the door-jamb label, the option codes on a glovebox or trunk sticker, or the transmission and axle codes. Left and right on US catalogs refer to the driver's side and the passenger's side as you sit in the vehicle.",
        ],
      },
      {
        heading: "When a number has been superseded",
        paragraphs: [
          "Makers replace part numbers over time, after a design update, a change of supplier or a combination of several older versions into one. The old number then points to a new one, and a lookup on the old number should return the current replacement.",
          "Not every supersession is a straight swap. Sometimes the new part needs a different bracket, connector or bolt, and the maker sells it as a kit or lists extra parts with it. Some updated parts fit older vehicles but not the reverse. Read any notes attached to the supersession before ordering.",
        ],
      },
      {
        heading: "Electronic modules need more than a number",
        paragraphs: [
          "Control modules often carry a hardware number and a separate software or calibration number. Two modules with the same hardware number can still need different software, and many must be programmed to the vehicle, and sometimes to its immobilizer, after fitting. Photograph every label on the old module before it leaves the vehicle.",
        ],
      },
      {
        heading: "When the maker no longer supplies the part",
        paragraphs: [
          "Dealer systems mark discontinued parts as no longer available. The usual routes from there are an aftermarket part listed against the original number, a remanufactured unit built from a returned core, unused old stock, or a tested used part. Which route is sensible depends on whether the part affects safety and how hard it is to verify.",
          "Elite Enterprizes checks the number you send against the VIN and returns a quote that states the fitment, price and availability of each option it finds before anything is ordered.",
        ],
      },
    ],
    quoteDetails: [
      "The full VIN",
      "Every number on the old part, with a photo of each label or stamping",
      "Which side or position the part fits, as seen from the driver's seat",
      "Whether an aftermarket, remanufactured or used alternative is acceptable",
    ],
    links: [
      { label: "Search by OEM part number", href: "/part-number" },
      { label: "Auto body parts", href: "/category/body-parts" },
      { label: "How we confirm fitment", href: "/fitment" },
      { label: "Finding car parts by VIN", href: "/guides/parts-by-vin" },
    ],
    related: ["parts-by-vin", "discontinued-brand-parts"],
    reviewStatus: "pending-mechanic-review",
  },
  {
    slug: "oem-vs-aftermarket-oil-air-filters",
    title: "OEM Filters vs Aftermarket Alternatives",
    description:
      "How OEM filters compare with aftermarket alternatives for oil, engine air and cabin air, how to cross-reference a filter number, and what must match.",
    h1: "OEM filters vs aftermarket alternatives: what to compare",
    lede:
      "Filters are the parts bought most often, so the dealer-or-aftermarket question comes up at every service. The brand on the box matters less than whether the filter has the same fit, valves and seal as the one the engine was designed for.",
    published: "2026-12-15",
    updated: "2026-12-30",
    sections: [
      {
        heading: "Who makes a dealer filter",
        paragraphs: [
          "Vehicle makers rarely build their own filters. A dealer-branded oil or air filter is normally produced by a filter manufacturer to the vehicle maker's specification, and that manufacturer may sell similar filters under its own brand.",
          "Aftermarket filters range from basic economy lines to premium versions with synthetic media and stronger housings. Comparing them only by price or by the look of the can tells you very little, so compare the specification instead.",
        ],
      },
      {
        heading: "What an OEM alternative filter is",
        paragraphs: [
          "An OEM alternative is a filter from another brand made to replace the vehicle maker's own. The box or the brand's catalog lists the original numbers it is meant to replace, and that list is called a cross-reference.",
          "A cross-reference is a starting point and not proof of fit. One listing can cover several engines, and catalogs do contain mistakes. Look up the filter by vehicle as well, and only trust it when both routes lead to the same number. Then compare the old and new filters side by side before fitting.",
        ],
      },
      {
        heading: "Cabin air filters",
        paragraphs: [
          "The cabin filter cleans the air coming through the vents, so it affects comfort and airflow and has no effect on the engine. Alternatives come in two main types: a plain particle filter, and one with a layer of activated carbon that also reduces smells.",
          "Size and thickness matter most. A filter that is too thin leaves a gap for dust, and one that is too thick can be crushed in its slot. Follow the airflow arrow printed on the frame when you fit it.",
        ],
      },
      {
        heading: "What an oil filter has to match",
        paragraphs: ["A replacement oil filter should agree with the original on each of these points:"],
        bullets: [
          "Type: a spin-on canister, or a cartridge element that sits inside a housing on the engine. A cartridge comes with new O-rings for the housing cap, and those rings must be fitted.",
          "Thread size and gasket diameter for spin-on filters, so the filter seals squarely against the mounting base.",
          "The anti-drain-back valve, which keeps oil in the filter while the engine is off. It matters most when the filter is mounted sideways or upside down, where a weak valve can leave the engine briefly short of oil pressure at start-up.",
          "The bypass or relief valve setting, which lets oil flow around the element when it is clogged, or when cold, thick oil can't pass through it quickly enough. Engines are designed around a particular opening pressure, so it should not be guessed.",
          "Overall length and diameter, so the filter clears nearby parts such as the exhaust, the subframe or a skid plate.",
        ],
      },
      {
        heading: "Filter media and service intervals",
        paragraphs: [
          "Oil filter media is usually cellulose, a cellulose and synthetic blend, or fully synthetic fibre. Synthetic media generally holds more dirt and keeps flowing longer, which is why it is common in filters sold for extended oil change intervals.",
          "Makers test filtration efficiency in different ways and at different particle sizes, so a percentage printed by one brand is not always comparable with another brand's figure. What matters in practice is that the filter is rated for the oil change interval you actually follow, as set out in the owner's manual.",
        ],
      },
      {
        heading: "Engine air filters: the seal is what counts",
        paragraphs: [
          "An engine air filter only works if its rubber or foam edge seals all the way around the air box. A filter that is slightly undersized or warped lets unfiltered air slip past the element, and on engines with a mass air flow sensor that dirt can also foul the sensor and upset the fuelling.",
          "Reusable oiled cotton filters are an aftermarket option for some engines. If one is used, follow its maker's cleaning instructions closely, because too much filter oil can be drawn into the intake and coat the air flow sensor. Replace any paper filter that is torn, soaked or heavily clogged, and check it more often when the vehicle is driven on dusty or unpaved roads.",
        ],
      },
      {
        heading: "Fitting mistakes that cause leaks",
        paragraphs: [
          "The most common oil leak after a service is a double gasket: the old filter's seal stays stuck to the engine and the new filter is screwed on over it. Always check that the old gasket came off, wipe the base clean and put a film of fresh oil on the new seal.",
          "Spin-on filters are normally tightened by hand to the amount printed on the filter. Cartridge housing caps, which are often plastic, have their own torque value and can crack if forced. Start the engine, check for leaks around the filter and recheck the oil level once it has settled.",
          "Choosing a non-dealer filter does not by itself void a new-vehicle warranty, according to the FTC; keep receipts that show which filter and oil were used. Our guide to OEM and aftermarket parts covers the warranty rules in more detail.",
        ],
      },
    ],
    quoteDetails: [
      "The full VIN, or year, make, model and engine",
      "Spin-on or cartridge oil filter, if you know",
      "Which filters you need: oil, engine air, cabin or all three",
      "For fleets: the unit numbers and VINs, with the quantity for each vehicle",
    ],
    links: [
      { label: "Filters and maintenance parts", href: "/category/filters-maintenance" },
      { label: "Engine parts", href: "/category/engine" },
      { label: "Parts sourcing for repair shops and fleets", href: "/fleet" },
    ],
    sources: [
      {
        label: "FTC: Auto Warranties and Auto Service Contracts",
        href: "https://consumer.ftc.gov/articles/auto-warranties-and-auto-service-contracts",
      },
    ],
    related: ["oem-vs-aftermarket-parts", "oem-vs-aftermarket-spark-plugs"],
    reviewStatus: "pending-mechanic-review",
  },
  {
    slug: "remanufactured-vs-new-alternator-starter",
    title: "Remanufactured vs New Alternators",
    description:
      "What separates a new, remanufactured and rebuilt alternator or starter, how core charges work, and which details must match before you order a replacement.",
    h1: "Remanufactured vs new alternators and starters",
    lede:
      "Alternators and starters are among the parts most often sold as remanufactured units. Knowing what that label means, how it differs from new or rebuilt, and how the core return works makes it easier to compare options for the same vehicle.",
    published: "2026-12-15",
    updated: "2026-12-15",
    sections: [
      {
        heading: "New, remanufactured and rebuilt",
        paragraphs: ["Sellers use these words differently, so ask what each one means for the unit you are offered:"],
        bullets: [
          "New: every component is newly made. New aftermarket units are common for popular vehicles, but for older or low-volume models a new unit may not be made at all.",
          "Remanufactured: a returned unit is stripped down, cleaned and inspected, its wear parts are replaced with new ones, and the finished unit is tested before sale. Bearings and brushes are typical wear parts, and on alternators the voltage regulator and rectifier are often renewed as well.",
          "Rebuilt: sometimes used as another word for remanufactured, and sometimes meaning that only the failed component was repaired. A local rebuilder can also rebuild your own original unit, which matters on classic and collector vehicles where the original date-coded part is worth keeping.",
        ],
      },
      {
        heading: "How a core charge works",
        paragraphs: [
          "Remanufacturing depends on a supply of used units, so remanufactured alternators and starters are usually sold with a core charge. It is a deposit added to the price and refunded when your old unit is returned in a condition that can be remanufactured.",
          "Cores are commonly refused when the housing is cracked or broken, when parts are missing, or when the returned unit is a different type from the one bought. Keep the old unit in one piece, put it in the box the replacement came in, and keep the paperwork. The terms for each part, including whether a core charge applies, are set out in the quote.",
        ],
      },
      {
        heading: "Details that must match on an alternator",
        paragraphs: [
          "Two alternators that look alike can still be wrong for each other. The output rating in amps varies with the vehicle's electrical package, and the pulley may be a solid pulley or a one-way clutch pulley that smooths the belt drive.",
          "The position of the electrical connector relative to the mounting ears, often called clocking, must match, as must the plug itself. Many newer engines control the alternator through the engine computer or a data line instead of a simple warning-light wire, and vehicles with start-stop often use a different alternator from the same model without it.",
        ],
      },
      {
        heading: "Details that must match on a starter",
        paragraphs: [
          "Starters differ with the engine, the transmission and sometimes the drivetrain. A manual and an automatic version of the same engine may use different starters, and the number of teeth on the drive gear has to suit the flywheel or flexplate ring gear.",
          "Mounting bolt layout, the direction the solenoid terminals face, and whether the motor is a direct-drive or gear-reduction design all affect fit. Start-stop vehicles use heavier-duty starters built for far more starts, so a standard unit is not a suitable substitute.",
        ],
      },
      {
        heading: "Test before you replace",
        paragraphs: [
          "Many alternators and starters are replaced when the real fault is a weak battery, a loose or corroded cable, or a bad ground strap. Have the battery load-tested and the charging voltage and cable voltage drop checked first.",
          "When fitting the replacement, disconnect the battery negative cable before touching the main terminal, clean the ground and cable connections, and tighten the terminal nut to specification. On alternators, check the belt and tensioner too, since a slipping belt can make a new unit look faulty.",
        ],
      },
    ],
    quoteDetails: [
      "The full VIN, which identifies the engine and often the transmission",
      "The tag, label or number on the old alternator or starter, with a photo",
      "Whether the vehicle has start-stop, and its alternator amperage if known",
      "New, remanufactured or both options, and whether you need your own unit rebuilt",
    ],
    links: [
      { label: "Alternators", href: "/category/electrical/alternators" },
      { label: "Starter motors", href: "/category/electrical/starters" },
      { label: "Returns of electrical parts", href: "/returns" },
    ],
    related: ["car-wont-start-battery-alternator-starter", "squealing-serpentine-belt-tensioner"],
    reviewStatus: "pending-mechanic-review",
  },
  {
    slug: "tpms-sensor-replacement",
    title: "TPMS Light and Sensor Replacement",
    description:
      "What a steady or flashing tire pressure light means, how direct and indirect TPMS differ, and what a new sensor needs: frequency, programming and relearn.",
    h1: "TPMS light and tire pressure sensor replacement",
    lede:
      "A tire pressure warning light can mean a tire is low, or that the monitoring system itself has a fault. Work out which one it is first, because a replacement sensor only helps in the second case.",
    published: "2026-12-15",
    updated: "2026-12-15",
    sections: [
      {
        heading: "Steady light or flashing light",
        paragraphs: [
          "On most vehicles a steady warning light means that at least one tire is below its set pressure. Check all the tires with a gauge while they are cold and inflate them to the pressure on the door-jamb placard, not the maximum printed on the sidewall. Air pressure drops as the temperature falls, which is why the light often appears on the first cold mornings of the season.",
          "A light that flashes for a short time after the vehicle starts and then stays lit usually signals a system fault instead. Typical causes are a sensor with a flat battery, a damaged sensor, a sensor the vehicle has not learned, or a wheel with no sensor at all. The owner's manual explains how your vehicle shows each condition.",
        ],
      },
      {
        heading: "Direct and indirect systems",
        paragraphs: [
          "A direct system reads pressure from a sensor inside each wheel, usually built onto the back of the valve stem, and sends it to the vehicle by radio. An indirect system has no wheel sensors and instead compares wheel speeds through the ABS, because an underinflated tire turns slightly faster than the others.",
          "Indirect systems need no sensors, but they must be reset or recalibrated after the tires are inflated, rotated or replaced, following the procedure in the owner's manual. The rest of this guide applies to direct systems.",
        ],
      },
      {
        heading: "Why sensors fail",
        paragraphs: [
          "Most direct sensors have a battery sealed inside the housing that cannot be replaced, so the whole sensor is changed when it runs down. Sensors fitted at the factory are the same age, so when one fails the others are often not far behind, and some owners replace the full set at once.",
          "Sensors are also broken during tire changes, corroded at the valve stem, or clogged by aerosol tire sealant. If a sealant has been used, tell the tire shop before the tire is removed.",
        ],
      },
      {
        heading: "Choosing a replacement sensor",
        paragraphs: [
          "Sensors transmit on a set radio frequency, commonly 315 MHz or 433 MHz, and use a protocol specific to the vehicle maker. A replacement must use the same frequency and protocol as the original.",
          "There are two main routes. An original-equipment sensor is built for the vehicle's system. Programmable aftermarket sensors cover many vehicles and are set up with a TPMS tool before fitting, either with a new identity or as a clone that copies the identity of the old sensor.",
          "Valve stems come in two common styles: snap-in rubber stems and clamp-in metal stems held by a nut. Replace the grommet, seal, nut and valve core whenever a sensor is serviced, and use the core and cap meant for that stem, because a mismatched metal core or cap can corrode and seize in an aluminum stem.",
        ],
      },
      {
        heading: "Relearning the sensors",
        paragraphs: [
          "After a new sensor is fitted, or after the tires are rotated on some vehicles, the system has to learn the sensor identities and sometimes their positions. Depending on the vehicle, this happens automatically after a short drive, through a sequence of steps on the vehicle itself with a TPMS activation tool, or through the diagnostic port with a scan tool.",
          "Winter wheel sets need their own sensors, or the warning stays on for the whole season. Some vehicles also monitor a full-size spare, so include it when counting the sensors you need.",
        ],
      },
    ],
    quoteDetails: [
      "The full VIN, or year, make, model and trim",
      "How many sensors you need, including any for a spare or a second set of wheels",
      "Whether the valve stems are rubber snap-in or metal clamp-in",
      "Whether you prefer original-equipment or programmable aftermarket sensors",
    ],
    links: [
      { label: "Tires and wheels", href: "/category/tires-wheels" },
      { label: "How we confirm fitment", href: "/fitment" },
      { label: "Brakes and ABS parts", href: "/category/brakes" },
    ],
    related: ["wheel-bearing-noise", "parts-by-vin"],
    reviewStatus: "pending-mechanic-review",
  },
  {
    slug: "thermostat-housing-leak",
    title: "Thermostat Housing Leak Signs and Parts",
    description:
      "How to spot a leaking thermostat housing, why plastic housings crack, which seals and sensors to renew with it, and what to send for an accurate quote.",
    h1: "Thermostat housing leaks: signs, causes and parts",
    lede:
      "A small coolant leak at the thermostat housing is easy to miss until the level drops or the engine starts running hot. Finding the exact source first tells you whether you need a new seal, a new housing or something else entirely.",
    published: "2026-12-22",
    updated: "2026-12-22",
    sections: [
      {
        heading: "What the thermostat housing does",
        paragraphs: [
          "The housing holds the thermostat at the point where coolant leaves or returns to the engine. Depending on the design, it bolts to the cylinder head, the engine block or the intake manifold, and on many engines the upper radiator hose connects straight to it. The outlet part is sometimes sold as a water outlet or water neck.",
          "On a lot of engines the housing does more than hold the thermostat. It can carry the coolant temperature sensor, a heater or bypass hose connection, or a bleed screw for releasing trapped air, so a single housing may have several joints that can leak.",
        ],
      },
      {
        heading: "Signs of a leaking housing",
        paragraphs: ["A housing leak rarely leaves a large puddle. More often it shows up as one or more of these:"],
        bullets: [
          "Dried coolant crust around the housing joint or hose neck, in the color of the coolant used in the engine.",
          "A sweet smell from the engine bay after a drive, or a wisp of steam where coolant drips onto hot metal.",
          "The level in the coolant reservoir falling between checks with nothing visible on the ground, because small leaks evaporate on a hot engine.",
          "A low-coolant warning, a heater that blows cool air at idle, or a temperature gauge that climbs higher than usual.",
        ],
      },
      {
        heading: "Confirm where the coolant is coming from",
        paragraphs: [
          "Coolant runs downhill and spreads along the engine, so wetness under the housing may really come from a hose above it, the water pump, an intake gasket or a heater pipe. Look for the highest point that is wet, and clean the area so a fresh trace is easy to see.",
          "A cooling system pressure tester is the most reliable check. It pressurizes the cold system through the cap opening so the leak appears without the engine running. Fluorescent dye added to the coolant and an ultraviolet lamp help with slow leaks that only seep when the engine is hot.",
        ],
      },
      {
        heading: "Why housings start to leak",
        paragraphs: [
          "Many modern housings are molded plastic. Repeated heating and cooling makes the plastic brittle over the years, and it can warp at the sealing face or crack near a bolt hole or hose neck. A warped plastic housing will not seal properly with a new gasket alone, so the housing itself has to be replaced.",
          "Metal housings, usually aluminum, are more likely to leak because the gasket or O-ring has hardened, or because corrosion has pitted the sealing surface. Old or incorrect coolant speeds up that corrosion. Overtightened bolts are another common cause, since they can crack a plastic housing or distort a thin metal flange.",
        ],
      },
      {
        heading: "Replacing the housing",
        paragraphs: [
          "Some engines use a housing with the thermostat built in, sold as one assembly. Others take a separate thermostat that sits under the housing. When the two are separate and the thermostat is old, many technicians fit a new one at the same time, since the coolant is already drained and the housing is off.",
          "Never reuse the old gasket or O-ring. Clean the mating surface on the engine carefully, without gouging soft aluminum or pushing debris into the coolant passages. Depending on the design, the joint is sealed with a molded gasket, an O-ring or a sealant the maker specifies, and the bolts have a set torque that the service information gives.",
          "Look at the upper radiator hose and its clamp while you are there. If the temperature sensor is in the housing, check its connector and seal, because brittle connectors often break during removal. Refill with the coolant type the vehicle maker specifies and remove trapped air using the procedure for your engine.",
          "Work only on a cold engine. A cooling system that is still hot is under pressure, and opening it can release scalding coolant.",
        ],
      },
    ],
    quoteDetails: [
      "VIN, or year, make, model and engine",
      "Photos of the old housing showing its hose connections and any sensor port",
      "Whether your engine uses a separate thermostat or one built into the housing",
      "Any number cast or printed on the housing",
    ],
    links: [
      { label: "Engine thermostats", href: "/category/cooling/thermostats" },
      { label: "Cooling system parts", href: "/category/cooling" },
      { label: "Radiators and caps", href: "/category/cooling/radiators" },
      { label: "Guide: engine overheating, which parts to check", href: "/guides/engine-overheating-parts-to-check" },
    ],
    related: ["engine-overheating-parts-to-check", "radiator-fluid-coolant-types"],
    reviewStatus: "pending-mechanic-review",
  },
  {
    slug: "radiator-fluid-coolant-types",
    title: "Radiator Fluid and Coolant Types",
    description:
      "What radiator fluid is, how IAT, OAT and hybrid coolants differ, why color is not a reliable guide, and when a top-up, drain-and-fill or flush makes sense.",
    h1: "Radiator fluid: coolant types, mixing and flushing",
    lede:
      "Radiator fluid is the everyday name for engine coolant. Choosing the right one is less about color and more about the chemistry your vehicle maker specifies, and how you change it matters as much as what you buy.",
    published: "2026-12-22",
    updated: "2026-12-22",
    sections: [
      {
        heading: "Radiator fluid, coolant and antifreeze",
        paragraphs: [
          "Antifreeze is the concentrated liquid, usually based on ethylene glycol, though propylene glycol versions are also sold. Coolant normally means antifreeze already mixed with water. The mixture lowers the freezing point, raises the boiling point, and carries corrosion inhibitors that protect the radiator, the engine's metal passages and the water pump seal.",
          "Those inhibitors are what separate one coolant from another. They are used up over time, which is why coolant has a service life even when the level never drops.",
        ],
      },
      {
        heading: "The main coolant chemistries",
        paragraphs: ["Coolants are grouped by the inhibitor package they use. The names below appear on bottles and in service information:"],
        bullets: [
          "IAT (inorganic additive technology): the traditional formula with silicates and phosphates, found in many older vehicles. Its inhibitors wear out sooner than those in newer types.",
          "OAT (organic acid technology): uses organic acids for longer-lasting protection. General Motors' Dex-Cool is a well-known OAT coolant.",
          "HOAT (hybrid organic acid technology): combines organic acids with a smaller amount of silicate or phosphate.",
          "Regional variations: phosphate-enhanced hybrids are common on Asian vehicles and silicate-enhanced organic coolants on European ones, and some makers require their own formula.",
        ],
      },
      {
        heading: "Why color is not a reliable guide",
        paragraphs: [
          "Coolant dye is chosen by each maker and brand, not set by any common standard. Two orange coolants can have different chemistries, and the same chemistry can be sold in green, pink, blue or yellow. Over time old coolant also discolors.",
          "Go by the specification instead. The owner's manual names it, and many vehicles print it on the reservoir or the cap. Coolants labeled as universal or suitable for all makes should list the maker specifications they meet, so check that yours is among them.",
        ],
      },
      {
        heading: "Mixing, concentrate and premix",
        paragraphs: [
          "Mixing different chemistries can shorten inhibitor life, and some combinations can form sludge that blocks small passages. If plain water or a different coolant was added in an emergency, correct the mixture or replace the coolant soon afterward.",
          "Concentrate has to be diluted before use, most often half and half, and distilled water is preferred because minerals in tap water can leave scale. Premixed coolant is ready to pour. Undiluted antifreeze is not stronger protection: it carries heat away less effectively and can freeze at a higher temperature than a proper mix.",
        ],
      },
      {
        heading: "Top-up, drain-and-fill or flush",
        paragraphs: [
          "Check the level with the engine cold, against the marks on the reservoir. A small top-up now and then is normal, but a level that keeps dropping points to a leak or an internal problem that needs finding.",
          "A drain-and-fill empties the radiator, and sometimes the engine block through its drain plugs, then refills with new coolant. It replaces only part of the coolant, because some stays in the block and heater core. A flush circulates clean water or a cleaning product through the system first, which is the usual approach when changing to a different chemistry or when the old coolant is dirty.",
          "Coolant that looks rusty, has an oily film or has turned milky points to corrosion or a gasket problem, and a technician should check the system before new coolant goes in. Test strips or a refractometer show the freeze protection and condition of coolant that still looks clean.",
          "After refilling, air pockets have to be purged. Some engines have bleed screws, others need a funnel kit or a vacuum fill tool, and the service information gives the steps for yours.",
        ],
      },
      {
        heading: "Safe handling and disposal",
        paragraphs: [
          "Glycol coolant tastes sweet, which makes spills dangerous to children, dogs and cats. Keep containers closed and out of reach, wipe up drips straight away, and never pour used coolant down a drain or onto the ground. Your local hazardous-waste program can tell you where to take it for recycling.",
        ],
      },
    ],
    quoteDetails: [
      "VIN, or year, make, model and engine",
      "The coolant specification from the owner's manual, reservoir or cap, if you have it",
      "Concentrate or premixed, and roughly how much you need",
      "Any hoses, cap or thermostat you plan to replace at the same time",
    ],
    links: [
      { label: "Cooling system parts", href: "/category/cooling" },
      { label: "Radiators and caps", href: "/category/cooling/radiators" },
      { label: "Engine thermostats", href: "/category/cooling/thermostats" },
      { label: "Guide: thermostat housing leaks", href: "/guides/thermostat-housing-leak" },
    ],
    related: ["engine-overheating-parts-to-check", "thermostat-housing-leak"],
    reviewStatus: "pending-mechanic-review",
  },
  {
    slug: "read-oem-parts-diagram",
    title: "How to Read an OEM Parts Diagram",
    description:
      "How to read an exploded OEM parts diagram for Ford, Chevy, Ram, Jeep and other makes: callouts, footnotes, production splits, quantities and assemblies.",
    h1: "How to read an OEM parts diagram",
    lede:
      "Factory parts diagrams look complicated, but they follow the same logic across almost every make. Once you know how the drawing, the callouts and the notes fit together, you can describe the exact part you need.",
    published: "2026-12-22",
    updated: "2026-12-22",
    sections: [
      {
        heading: "What a parts diagram shows",
        paragraphs: [
          "A parts diagram is an exploded drawing: the pieces of an assembly are drawn pulled apart in the order they fit together, with a reference number beside each one. Next to the drawing is a parts list that turns each reference number into a description, a part number, a quantity and notes.",
          "Diagrams are grouped by system, such as engine, brakes, suspension, body or electrical, and then by smaller areas like a front door or a rear axle. Whether you are looking at an F-150 front suspension, a Silverado door or a Wrangler bumper, the drawing works the same way.",
        ],
      },
      {
        heading: "Callouts are not part numbers",
        paragraphs: [
          "The small number pointing at each piece is a callout, also called a reference or key number. It only identifies the position in that drawing. One callout can lead to several part numbers in the list, one for each engine, trim or production period that shares the drawing.",
          "Read the quantity column carefully. Depending on the catalog, a quantity can mean per side, per assembly or per vehicle, and a part shown once in the drawing may be used in several places.",
        ],
      },
      {
        heading: "Reading the notes column",
        paragraphs: ["The notes are where the right line is decided. Abbreviations vary by maker, but these are common:"],
        bullets: [
          "LH and RH: left hand and right hand, judged from the driver's seat facing forward.",
          "w/ and w/o: with or without an option, such as a towing package, heated mirrors or a particular axle.",
          "From and to a date: a production change, so the build date on the door-jamb label decides which line applies.",
          "Engine codes, transmission codes and trim names that limit a line to certain versions.",
          "Notes such as included with, or not sold separately, which mean the piece only comes as part of a larger assembly.",
        ],
      },
      {
        heading: "Assemblies, kits and hardware",
        paragraphs: [
          "Some callouts are complete assemblies that contain several smaller callouts, for example a hub assembly that includes the bearing, or a mirror that includes its glass and motor. Buying the assembly is often simpler; buying the smaller part is only possible when the maker sells it separately.",
          "Bolts, nuts, clips and seals usually have their own callouts. Some fasteners are meant to be used once, such as certain stretch bolts and plastic retaining clips, so check whether the service information calls for new ones and add them to the request.",
        ],
      },
      {
        heading: "When the drawing doesn't match the vehicle",
        paragraphs: [
          "Drawings are often reused across several model years, so a picture can show an older or newer design than the one on your vehicle. Dealer-installed accessories, upfitter equipment and earlier repairs with aftermarket parts may not appear at all.",
          "When in doubt, compare the old part with the drawing in hand. Count the mounting points, note the connector shape and look for numbers or date codes, then use those details to choose between lines.",
        ],
      },
      {
        heading: "Turning a diagram into a quote request",
        paragraphs: [
          "The most useful request names the diagram section, the callout, the part number you read from the list, and any note that applied, together with the full VIN. A screenshot of the diagram with the callout circled removes most of the guesswork.",
          "Elite Enterprizes matches those details to your VIN and replies with an itemized quote that confirms fitment, price and availability for each part before anything is ordered.",
        ],
      },
    ],
    quoteDetails: [
      "The full 17-character VIN",
      "The diagram section and callout number, ideally with a screenshot",
      "The part numbers and notes you read from the parts list",
      "Photos of the old part and any numbers on it",
    ],
    links: [
      { label: "How we confirm fitment", href: "/fitment" },
      { label: "Guide: OEM part number lookup", href: "/guides/oem-part-number-lookup" },
      { label: "Guide: finding car parts by VIN", href: "/guides/parts-by-vin" },
      { label: "Auto body parts", href: "/category/body-parts" },
    ],
    related: ["oem-part-number-lookup", "parts-by-vin"],
    reviewStatus: "pending-mechanic-review",
  },
  {
    slug: "ceramic-vs-semi-metallic-brake-pads",
    title: "Ceramic vs Semi-Metallic Brake Pads",
    description:
      "Ceramic vs semi-metallic brake pads compared: noise, dust, heat, rotor wear and which type suits daily driving, towing or work trucks before you order.",
    h1: "Ceramic vs semi-metallic brake pads",
    lede:
      "Most replacement pads fall into two families. Neither is better in every way: each trades quiet, clean braking against heat tolerance and bite, so the right choice depends on how the vehicle is used.",
    published: "2026-12-25",
    updated: "2026-12-25",
    sections: [
      {
        heading: "What the two types are made of",
        paragraphs: [
          "Ceramic pads use a dense ceramic compound with fine copper-free or low-metal fibers bonded into it. The mix is designed to run quietly and leave a light, pale dust that doesn't stain wheels the way darker dust does.",
          "Semi-metallic pads contain a large share of steel fibers or other metals blended with fillers and friction modifiers. The metal content conducts heat away from the pad surface and gives a firm initial bite, which is why many trucks and heavier vehicles leave the factory with them.",
          "A third family, organic or non-asbestos organic pads, is softer still. It is mostly found on light, older or low-speed vehicles and is less common as an upgrade choice.",
        ],
      },
      {
        heading: "How they compare on the road",
        paragraphs: ["The differences show up in a few areas drivers notice every day."],
        bullets: [
          "Noise: ceramic compounds are usually quieter; semi-metallic pads can make more noise, especially when cold.",
          "Dust: ceramic dust is lighter in color and less noticeable; semi-metallic dust is darker and builds up faster on wheels.",
          "Heat: semi-metallic pads tolerate repeated hard stops, towing and long downhill grades better before fading.",
          "Cold bite: semi-metallic pads tend to grab firmly from cold; some ceramic compounds need a little warmth to reach full grip.",
          "Rotor wear: the harder metal fibers in semi-metallic pads generally wear rotors faster than ceramic compounds.",
        ],
      },
      {
        heading: "Which suits your vehicle",
        paragraphs: [
          "For a commuter car or crossover driven mostly in town and on the highway, ceramic pads are a common choice because they stay quiet and clean. For a pickup that tows, a van carrying heavy loads, a police or delivery vehicle, or anything driven hard in the mountains, semi-metallic pads usually cope better with the heat.",
          "The safest starting point is the pad type the vehicle was built with. Manufacturers match the friction material to the rotor size, caliper and vehicle weight. Moving away from it can change pedal feel and, on some vehicles, how the electronic stability system behaves under hard braking.",
          "Whatever the type, fit pads as an axle set, follow the bedding-in procedure in the pad instructions, and check that the new pads come with any wear sensor your vehicle uses. Mixing compounds side to side on the same axle is never a good idea.",
        ],
      },
      {
        heading: "Ordering the right pads",
        paragraphs: [
          "Pad shape depends on the caliper, and some models offer two or three brake packages in the same model year. When we quote pads, we confirm the brake package from your VIN and tell you which friction type each option uses, so you can choose with the trade-offs above in mind.",
        ],
      },
    ],
    quoteDetails: [
      "VIN, or year, make, model, trim and engine",
      "Front, rear or both axles",
      "How the vehicle is used: daily driving, towing, heavy loads or fleet work",
      "Whether you prefer ceramic or semi-metallic, if you already know",
    ],
    links: [
      { label: "Brake pads", href: "/category/brakes/brake-pads" },
      { label: "Brake rotors", href: "/category/brakes/brake-rotors" },
      { label: "Brake parts", href: "/category/brakes" },
    ],
    related: ["brake-job-parts-checklist", "drilled-slotted-vs-blank-rotors"],
    reviewStatus: "pending-mechanic-review",
  },
  {
    slug: "drilled-slotted-vs-blank-rotors",
    title: "Drilled vs Slotted vs Blank Rotors",
    description:
      "Drilled, slotted and blank brake rotors compared: what each design does, where cracks and pad wear come in, and which rotor makes sense for your vehicle.",
    h1: "Drilled vs slotted vs blank brake rotors",
    lede:
      "Holes and grooves make a rotor look like it came off a race car, but they change how the rotor behaves too. Here is what each design really does and when a plain rotor is the smarter buy.",
    published: "2026-12-25",
    updated: "2026-12-25",
    sections: [
      {
        heading: "Blank rotors",
        paragraphs: [
          "A blank rotor has a smooth, uninterrupted braking surface. It is what nearly every passenger vehicle and light truck uses from the factory. With no holes to weaken it and the full surface in contact with the pad, a blank rotor is strong, quiet and kind to pads.",
          "Vented blank rotors have cooling vanes between two braking faces and are standard on the front of most vehicles. Solid blank rotors are a single plate and are common on the rear of lighter cars.",
        ],
      },
      {
        heading: "Slotted rotors",
        paragraphs: [
          "Slots are shallow grooves machined across the braking face. As the rotor turns, they wipe away gas, dust and glazed material from the pad surface, which can keep the bite consistent during repeated hard stops.",
          "The trade-offs are more pad wear, a little more noise, and sometimes a faint hum or vibration at low speed. Slotted rotors suit towing, heavy loads and spirited driving more than a quiet daily commute.",
        ],
      },
      {
        heading: "Drilled rotors",
        paragraphs: [
          "Cross-drilled rotors have holes through the braking face. They were introduced when older pad materials released gas under heat, and the holes gave that gas somewhere to go. Modern pads release far less, so the practical benefit today is mostly lighter weight and appearance.",
          "Holes create stress points. Under repeated heavy heat, cheap or poorly made drilled rotors can develop small cracks that start at the hole edges. For a vehicle that tows or works hard, a slotted or blank rotor is generally the sturdier choice.",
          "Drilled-and-slotted rotors combine both features and carry both sets of trade-offs.",
        ],
      },
      {
        heading: "Coatings and pairing",
        paragraphs: [
          "Many replacement rotors have a protective coating on the hub, edge and cooling vanes to slow rust, which helps on roads that are salted in winter. Any coating on the braking face wears away during the first few stops.",
          "Replace rotors as an axle pair, and fit new pads with new rotors so the two surfaces bed in together.",
        ],
      },
      {
        heading: "Choosing a rotor",
        paragraphs: [
          "For most daily drivers, a quality blank rotor of the correct size is the right answer: it matches the factory design and the pads it was engineered with. Consider slotted rotors if the vehicle regularly tows or carries heavy loads. Treat drilled rotors mainly as an appearance choice and buy them from a reputable maker.",
          "Whatever the design, rotors must match your brake package exactly, including diameter, thickness, hat height and bolt pattern. Directional rotors also have a left and a right side. We confirm these details from your VIN before quoting, and the quote states which design each option uses.",
        ],
      },
    ],
    quoteDetails: [
      "VIN, or year, make, model, trim and engine",
      "Front, rear or both axles",
      "Preferred rotor design: blank, slotted or drilled",
      "The diameter or the number stamped on the old rotor, if readable",
    ],
    links: [
      { label: "Brake rotors", href: "/category/brakes/brake-rotors" },
      { label: "Brake pads", href: "/category/brakes/brake-pads" },
      { label: "Brake calipers", href: "/category/brakes/brake-calipers" },
    ],
    related: ["ceramic-vs-semi-metallic-brake-pads", "brake-job-parts-checklist"],
    reviewStatus: "pending-mechanic-review",
  },
  {
    slug: "new-used-remanufactured-auto-parts",
    title: "New, Used or Remanufactured Parts?",
    description:
      "New, used, rebuilt and remanufactured auto parts explained in plain language: what each label means, the risks, core charges and when each choice makes sense.",
    h1: "New, used or remanufactured auto parts?",
    lede:
      "The same part can be sold new, used, rebuilt or remanufactured. The labels sound similar but mean very different things for condition, risk and what you get if something goes wrong.",
    published: "2026-12-25",
    updated: "2026-12-25",
    sections: [
      {
        heading: "What each label means",
        paragraphs: ["Sellers don't always use these words the same way, so ask what was actually done to the part."],
        bullets: [
          "New: never installed. It can be an OEM part from the vehicle maker's supply chain or a new aftermarket part made by another company.",
          "Remanufactured: a used unit taken fully apart, cleaned, inspected, rebuilt with new wear parts and tested to a written specification before sale.",
          "Rebuilt: usually means only the failed or worn components were replaced. The scope of the work varies a lot between rebuilders.",
          "Used or recycled: removed from another vehicle, often a salvage vehicle, and sold as-is or after a basic check.",
        ],
      },
      {
        heading: "When remanufactured makes sense",
        paragraphs: [
          "Remanufacturing is common for alternators, starters, brake calipers, steering racks, power steering pumps, transmissions and some engine computers. These parts have a durable housing and internal wear parts that can be renewed, so a remanufactured unit is often a cost-effective alternative to a brand-new one.",
          "Remanufactured parts often carry a core charge. That deposit encourages you to return your old unit so it can be rebuilt in turn. Before you buy, check the amount, the return conditions and who pays for return shipping. We list these terms in the quote whenever a core charge applies.",
        ],
      },
      {
        heading: "The risks of used parts",
        paragraphs: [
          "A used part can be a sensible way to find a body panel in the right factory color or a hard-to-find trim piece. For wear and safety items it is a gamble: there is usually no reliable record of how long the part was in service, how it was removed or how it was stored.",
          "Avoid used brake hydraulics, steering joints, suspension ball joints, airbag parts and seat belts. For electronic modules, a used unit may need programming to your VIN before it works.",
        ],
      },
      {
        heading: "Making the choice",
        paragraphs: [
          "Weigh the age and value of the vehicle, how long you plan to keep it and what the warranty covers for each option. New parts suit safety systems and vehicles you'll keep for years. Remanufactured units are a strong value for rotating electrical and hydraulic assemblies. Used parts fit best for cosmetic and structural pieces that are easy to inspect.",
          "When Elite Enterprizes quotes a used or remanufactured part, it is named as such in the quote and on the invoice, and we send photos before you order it, so you can compare options before accepting anything.",
        ],
      },
    ],
    quoteDetails: [
      "VIN, or year, make, model, trim and engine",
      "The part you need and whether you prefer new or remanufactured",
      "A photo of the old part and any label or tag on it",
      "Whether you can return your old unit as a core",
    ],
    links: [
      { label: "Alternators", href: "/category/electrical/alternators" },
      { label: "Starter motors", href: "/category/electrical/starters" },
      { label: "Brake calipers", href: "/category/brakes/brake-calipers" },
      { label: "Warranty policy", href: "/warranty" },
    ],
    related: ["remanufactured-vs-new-alternator-starter", "oem-vs-aftermarket-parts"],
    reviewStatus: "pending-mechanic-review",
  },  {
    slug: "starter-solenoid-vs-starter-relay",
    title: "Starter Solenoid vs Starter Relay",
    description:
      "Starter solenoid or starter relay? What each one does, how a click or silence points to the failed part, simple voltage checks and what to send for a quote.",
    h1: "Starter solenoid vs starter relay: which one failed?",
    lede:
      "When you turn the key and the engine doesn't crank, the fault can sit in a small relay in the fuse box or in the solenoid bolted to the starter. They are different parts, and a few checks show which one to order.",
    published: "2026-12-29",
    updated: "2026-12-29",
    sections: [
      {
        heading: "Two switches in one circuit",
        paragraphs: [
          "A starter motor draws far too much current to pass through the ignition switch, so the circuit uses switches in stages. On many vehicles, turning the key or pressing the start button sends a small signal to a starter relay, the relay feeds current to the solenoid, and the solenoid connects the heavy battery cable to the motor. Some older designs skip the relay and let the ignition switch feed the solenoid directly.",
          "On many recent vehicles the engine computer or a body control module energizes the relay, and only after it has seen the transmission in Park or Neutral (or the clutch pedal pressed) and a recognized key. That is why a security fault or a faulty range switch can stop the starter without any part of the starter itself being bad.",
        ],
      },
      {
        heading: "What the solenoid does",
        paragraphs: [
          "On most modern starters the solenoid is the cylinder mounted on top of or beside the motor. When it is energized it does two jobs at once: it pushes the small drive gear forward to mesh with the ring gear on the flywheel or flexplate, and it closes a set of heavy contacts that send battery current to the motor windings.",
          "Those contacts burn and wear with use. A worn solenoid often gives a single heavy clunk from under the vehicle with no cranking, or works on the third or fourth try. Many older Ford vehicles, and some other makes, also used a separate relay mounted on the inner fender that owners commonly call the starter solenoid, so check where the part actually sits before ordering.",
        ],
      },
      {
        heading: "Reading the symptoms",
        paragraphs: ["The sound, or the silence, narrows the search before any tools come out."],
        bullets: [
          "No sound from the starter at all, with dash lights at normal brightness: look first at the starter fuse, the relay, the Park/Neutral or clutch switch and the security system.",
          "A faint click from the fuse box but nothing from the starter: the relay coil is working, but its contacts, the wire to the solenoid or the solenoid itself may still be at fault.",
          "One loud click from the starter and no crank: the solenoid is moving but its contacts or the motor may not be passing current. Check the battery and cable connections before blaming it.",
          "The starter keeps spinning or grinding after the engine has started: a sticking solenoid or relay. Switch the engine off and get it checked promptly, because a starter that stays engaged can overheat and damage itself or the ring gear.",
        ],
      },
      {
        heading: "Simple checks before buying",
        paragraphs: [
          "Confirm the battery is charged and the main cables are clean and tight, since a weak battery can mimic every symptom above. Then find the starter relay using the diagram in the owner's manual or on the fuse box lid. If another relay in the same box carries the identical number and pin layout, swapping the two for one test start is a quick way to rule the relay in or out.",
          "With a helper holding the key in the start position, a test light or multimeter on the small trigger terminal of the solenoid shows whether the signal is arriving. Voltage present with no crank points to the solenoid or the starter motor. No voltage points back toward the relay, fuse, switches or wiring. Keep hands, tools and clothing clear of belts and the starter, put the transmission in Park or Neutral with the parking brake set, and leave the job to a shop if you are not comfortable working near live battery cables.",
        ],
      },
      {
        heading: "Ordering the right part",
        paragraphs: [
          "Relays that look the same can be wired differently inside, and some include a diode or resistor to protect the electronics, so match the number printed on the relay housing rather than its shape. On some starters the solenoid is sold separately; on many current designs it comes only as part of the complete starter. Send the VIN and photos of the old relay or starter, and Elite Enterprizes confirms which one fits before you order anything.",
        ],
      },
    ],
    quoteDetails: [
      "VIN, or year, make, model, engine and transmission type",
      "Exactly what you hear when you turn the key",
      "A photo of the number printed on the relay or the label on the starter",
      "Whether the solenoid is mounted on the starter or on the fender",
    ],
    links: [
      { label: "Starter motors", href: "/category/electrical/starters" },
      { label: "Alternators", href: "/category/electrical/alternators" },
      { label: "Electrical parts and relays", href: "/category/electrical" },
    ],
    related: ["car-wont-start-battery-alternator-starter", "remanufactured-vs-new-alternator-starter"],
    reviewStatus: "pending-mechanic-review",
  },
  {
    slug: "radiator-hose-replacement",
    title: "Radiator Hose Leaks: Upper vs Lower Hose",
    description:
      "How to tell a failing upper or lower radiator hose, why hoses fail from the inside, molded vs flexible hoses, clamps and the details to send for the right hose.",
    h1: "Radiator hose leaks: upper vs lower hose",
    lede:
      "Radiator hoses are cheap compared with the engine they protect, yet a split hose can empty the cooling system quickly. Here is how to judge each hose and what to check before you order a replacement.",
    published: "2026-12-29",
    updated: "2026-12-29",
    sections: [
      {
        heading: "What each hose does",
        paragraphs: [
          "On a typical engine the upper radiator hose carries hot coolant from the thermostat outlet to the top or inlet tank of the radiator. The lower hose returns cooled coolant from the radiator outlet to the water pump. Some engines place the thermostat on the inlet side instead, so the routing varies, but the idea of a hot supply hose and a cooler return hose holds for most designs.",
          "The lower hose sits on the suction side of the water pump. To stop it being pulled flat at high engine speed, some lower hoses have a coiled wire spring molded or fitted inside. If the original had one, the replacement needs one too. Smaller heater hoses run to the heater core, and a short bypass hose on some engines lets coolant circulate while the thermostat is closed.",
        ],
      },
      {
        heading: "Signs a hose is failing",
        paragraphs: [
          "Check the hoses only when the engine is fully cold. The system runs under pressure when hot, and opening the cap or squeezing a hot hose can cause serious burns.",
        ],
        bullets: [
          "A hose that feels soft, spongy or swollen when squeezed, especially near its ends.",
          "Cracks on the outer cover, or rubber that has turned hard and brittle.",
          "Wetness, drips or dried coolant crust around a hose end or clamp.",
          "A lower hose that looks partly collapsed, or an upper hose that balloons when the engine is warm.",
          "A rubber surface that is shiny, sticky or swollen where oil or power steering fluid has leaked onto it.",
        ],
      },
      {
        heading: "Why hoses fail from the inside",
        paragraphs: [
          "Coolant hoses can break down from the inner layer outward. Heat, age and electrochemical reactions in the coolant attack the inner rubber, and the damage often starts near the connections, where the hose may still look sound from outside. Squeezing along the hose, and comparing the ends with the middle, finds weak spots that a quick look misses.",
          "Because hoses age together, a shop that finds one bad hose often replaces the upper and lower hoses as a pair, and considers the heater hoses if they are the same age.",
        ],
      },
      {
        heading: "Molded hoses, fittings and clamps",
        paragraphs: [
          "Most vehicles use molded hoses shaped for one engine and one radiator, so they clear belts, fans and exhaust parts without kinking. Universal flexible hoses with a corrugated body exist, but they can rub or restrict flow where a molded hose would sit cleanly, so they are best kept for temporary repairs.",
          "Many newer vehicles connect hoses to the radiator or engine with plastic quick-connect fittings sealed by O-rings, and on some the hose and fitting come as one assembly. Factory spring clamps keep their grip as the hose expands and cools; if you change to worm-drive clamps, recheck them after the first heat cycles. Fit new clamps when the old ones are rusted or weak.",
        ],
      },
      {
        heading: "After the new hose is on",
        paragraphs: [
          "Refill with the coolant type named in the owner's manual, then remove trapped air using the vehicle maker's bleeding procedure, which may involve a bleed screw or running the engine with the heater on. Recheck the level once the engine has cooled. A hose that failed because the engine overheated is a symptom, so find the cause as well.",
        ],
      },
    ],
    quoteDetails: [
      "VIN, or year, make, model and engine",
      "Which hose: upper, lower, heater or bypass",
      "Photos of both ends of the old hose, including any plastic fittings",
      "Whether you also want new clamps, a thermostat or coolant",
    ],
    links: [
      { label: "Cooling system parts", href: "/category/cooling" },
      { label: "Radiators", href: "/category/cooling/radiators" },
      { label: "Thermostats", href: "/category/cooling/thermostats" },
    ],
    related: ["engine-overheating-parts-to-check", "thermostat-housing-leak", "radiator-fluid-coolant-types"],
    reviewStatus: "pending-mechanic-review",
  },
  {
    slug: "wheel-bearing-grease-repacking",
    title: "Wheel Bearing Grease and Repacking Guide",
    description:
      "Which wheel bearings can be repacked, how to choose wheel bearing grease, the seals and small parts to replace, and ordering bearings for classics and trailers.",
    h1: "Wheel bearing grease and repacking tapered bearings",
    lede:
      "Older cars, many two-wheel-drive trucks and many trailers use tapered roller wheel bearings that are meant to be cleaned, greased and adjusted. Done right, the job keeps the hub cool and quiet; done wrong, it can wreck a spindle.",
    published: "2026-12-29",
    updated: "2026-12-29",
    sections: [
      {
        heading: "Which bearings can be repacked",
        paragraphs: [
          "Repacking applies to serviceable tapered roller bearings: an inner and an outer bearing in each hub, held on the spindle by an adjustable nut. This layout is common on the front wheels of older rear-wheel-drive cars and trucks, on many classic vehicles and on boat, utility and camper trailers.",
          "Sealed hub assemblies and pressed-in cartridge bearings, used on most modern cars, are filled with grease at the factory and sealed for life. They cannot be taken apart and regreased, and they are replaced as a unit when they wear.",
        ],
      },
      {
        heading: "Choosing wheel bearing grease",
        paragraphs: [
          "Look for grease labeled for wheel bearings with the NLGI GC-LB mark, which shows it meets the National Lubricating Grease Institute's performance classification for both wheel bearings and chassis parts. Consistency grade 2 is the usual choice. Vehicles with disc brakes run hotter at the wheel end, so pick a grease rated for high temperatures.",
          "Greases are made with different thickeners, and some of them are not compatible with each other. Mixed together, they can soften and run out of the bearing. The safe approach is to clean every trace of old grease from the bearings and hub before packing with the new product. Boat trailers that go into the water benefit from a grease with strong water resistance.",
        ],
      },
      {
        heading: "Inspect before you reuse",
        paragraphs: [
          "Wash each bearing in solvent, let it dry and examine the rollers and the race, also called the cup, that is pressed into the hub. Replace the bearing if you find any of these:",
        ],
        bullets: [
          "Pitting, flaking or rough patches on the rollers or the race.",
          "Blue or straw-colored marks, which show the bearing has overheated.",
          "A bent, cracked or loose roller cage.",
          "Roughness or catching when the cleaned and lightly oiled bearing is turned by hand.",
        ],
      },
      {
        heading: "Parts to replace every time",
        paragraphs: [
          "A bearing and its race wear as a matched pair, so a new bearing should always go in with a new race. The inner grease seal is damaged when it is driven out, so fit a new one at every repack. Use a new cotter pin too, and replace the nut retainer or locking tab if it is bent.",
          "Pack the new grease into the rollers by working it in from the wide end until it comes out of the other side, or use a bearing packer. On trailer spindles fitted with a grease fitting, follow the axle maker's instructions, because pumping in too much can push grease past the inner seal and onto the brakes.",
        ],
      },
      {
        heading: "Adjustment matters",
        paragraphs: [
          "Tapered bearings need the right preload. The common method is to snug the nut while spinning the hub to seat the rollers, back it off, then set it to the vehicle maker's specification before fitting the cotter pin. Too tight and the bearing overheats; too loose and the wheel wobbles and wears the races. Wheel bearings are safety parts, so use the service manual's procedure or have a qualified mechanic do the work.",
        ],
      },
      {
        heading: "Finding bearings for older vehicles",
        paragraphs: [
          "Tapered bearings carry a number stamped on the bearing cone and on the race, and the seal often has a size or number molded into it. For a classic car or a trailer with an unknown axle, those numbers are often the most reliable way to identify replacements. Send them with your vehicle or trailer details and Elite Enterprizes confirms the matching parts in your quote.",
        ],
      },
    ],
    quoteDetails: [
      "Year, make and model, or the VIN or serial number for older vehicles",
      "For a trailer, the axle maker and any tag on the axle",
      "The numbers stamped on the old bearing cones and races",
      "The size or number on the old grease seal, if readable",
    ],
    links: [
      { label: "Wheel bearings and hub assemblies", href: "/category/suspension/wheel-bearings" },
      { label: "Towing and hauling parts", href: "/category/towing-hauling" },
      { label: "Brake rotors", href: "/category/brakes/brake-rotors" },
    ],
    related: ["wheel-bearing-noise", "classic-car-parts-nos-reproduction", "discontinued-brand-parts"],
    reviewStatus: "pending-mechanic-review",
  },
];

export const GUIDES_BY_SLUG: Record<string, Guide> = Object.fromEntries(GUIDES.map((g) => [g.slug, g]));


/** Human-readable date, e.g. "December 4, 2026", without time-zone surprises. */
export function formatGuideDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  return `${months[m - 1]} ${d}, ${y}`;
}
