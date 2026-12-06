/**
 * Buying and fitment guides (/guides and /guides/[slug]). See docs/seo/content-plan.md.
 *
 * Content rules (enforced in part by tests/guides.test.mts):
 * - General, checkable automotive knowledge. Legal and regulatory statements cite their official
 *   source in `sources` (FTC, eCFR) and are worded as general information, not legal advice.
 * - No prices, stock, delivery times, guarantees, part numbers, mileage intervals, ratings or
 *   product rankings. RockAutoTec is described only as it works: a sourcing service that confirms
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
  /** <title> (the site template appends "| RockAutoTec"); at most 47 characters. */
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
    related: ["parts-by-vin", "brake-job-parts-checklist"],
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
    related: ["oem-vs-aftermarket-parts", "parts-by-vin"],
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
    title: "Won't Start? Battery, Alternator or Starter",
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
    related: ["engine-overheating-parts-to-check", "parts-by-vin"],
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
