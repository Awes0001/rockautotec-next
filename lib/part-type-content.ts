import type { Category } from "./catalog";

/**
 * The 12 indexable part-type landing pages (/category/[slug]/[type]). See docs/seo/indexing-strategy.md.
 *
 * Content rules (enforced in part by tests/seo-content.test.mts):
 * - General, checkable fitment and repair knowledge only. No part numbers, prices, stock, mileage
 *   figures, guarantees or claims about which manufacturer makes what.
 * - Every sentence is written for its own page; no brand-swapped or shared paragraphs.
 * - `confirmedBrands` lists only brands the owner has confirmed Elite Enterprizes sources for that part
 *   type. While it is empty, the page shows "Brand options are confirmed in your quote." and no
 *   brand listings.
 * - Slugs are permanent: ?type= views on category pages 308-redirect to them.
 * - All 12 pages are PENDING MECHANIC REVIEW (`reviewStatus`). Do not claim the content is
 *   technically verified anywhere until a reviewer has signed it off.
 *
 * Pure module (no "@/" imports) so the unit tests can load it directly.
 */

export interface PartTypeSection {
  heading: string;
  paragraphs: string[];
  /** Optional bulleted list shown after the paragraphs. */
  bullets?: string[];
}

export interface PartTypePage {
  /** URL segment under the category, e.g. "brake-pads". */
  slug: string;
  category: Category;
  /** Category URL segment (must equal CATEGORY_SLUGS[category] — checked by tests). */
  categorySlug: string;
  /** Exact catalog partType this page covers. */
  partType: string;
  /** <title> (the site template appends "| Elite Enterprizes"). */
  title: string;
  description: string;
  h1: string;
  /** Short line under the h1. */
  lede: string;
  sections: PartTypeSection[];
  /** Details that let a specialist identify the right part. */
  quoteDetails: string[];
  /** Plural noun used in links such as "See all brake pads". */
  linkLabel: string;
  /** Slugs of related landing pages (2–3). */
  related: string[];
  /** Owner-confirmed brands only. Empty until confirmed. */
  confirmedBrands: string[];
  /**
   * Technical review status of the copy. Internal only — never shown as a claim on the page.
   * Change to "mechanic-reviewed" only after someone with hands-on repair experience has checked it.
   */
  reviewStatus: "pending-mechanic-review" | "mechanic-reviewed";
}

export const PART_TYPE_PAGES: PartTypePage[] = [
  {
    slug: "brake-pads",
    category: "Brakes",
    categorySlug: "brakes",
    partType: "Brake Pads",
    title: "Brake Pads — Front & Rear Pad Sets",
    description:
      "Front and rear brake pads matched to your vehicle's brake package. Send your VIN and we confirm the right pads, price and availability in a quote.",
    h1: "Brake pads",
    lede: "Front and rear brake pad sets, matched to the brake package your vehicle was built with.",
    sections: [
      {
        heading: "Why the same model can need different pads",
        paragraphs: [
          "Pads are shaped to fit a specific caliper and bracket, and many models were built with more than one brake package in the same year. Heavy-duty, towing, performance and police packages often use larger calipers with different pad shapes, so the year, make and model alone are not always enough to identify the right set.",
          "Front and rear pads are almost never interchangeable. A pad set normally covers one axle — both wheels — so a full brake job on both axles needs two different sets.",
        ],
      },
      {
        heading: "Pad materials",
        paragraphs: [
          "Most replacement pads fall into three broad families. Ceramic formulations often create less visible dust and can be quieter, but results vary by pad and vehicle. Semi-metallic pads contain steel fibers and are commonly selected for vehicles that tow or carry heavy loads; they can be noisier and produce more dust. Non-asbestos organic (NAO) pads are generally softer and quieter, but may wear more quickly under heavy use. The material specified by the vehicle maker is a sensible starting point; tell us if you want a different type and why.",
        ],
      },
      {
        heading: "Wear sensors and hardware",
        paragraphs: [
          "Some vehicles, particularly many European models, use an electronic wear sensor that plugs into a wiring connector at the wheel. It is usually a separate part and is often replaced with the pads, because a worn sensor keeps the warning light on. Other pads have a small metal tab that squeals when the friction material is low.",
          "Clips, shims and slide pins wear too. Replacing that hardware with the pads helps the new pads sit and slide correctly and reduces noise. If your caliper slide pins are seized or a boot is torn, mention it — that can change what you need.",
        ],
      },
    ],
    quoteDetails: [
      "VIN — the most reliable way to identify the factory brake package",
      "Front, rear or both axles",
      "Whether your vehicle has an electronic pad wear sensor",
      "Any number printed on the backing plate of the old pads",
    ],
    linkLabel: "brake pads",
    related: ["brake-rotors", "brake-calipers"],
    confirmedBrands: ["Bosch", "Motorcraft", "ACDelco"],
    reviewStatus: "pending-mechanic-review",
  },
  {
    slug: "brake-rotors",
    category: "Brakes",
    categorySlug: "brakes",
    partType: "Brake Rotors",
    title: "Brake Rotors — Front & Rear Discs",
    description:
      "Front and rear brake rotors sized for your vehicle. Rotor diameter varies by trim and brake package, so we confirm fit from your VIN before quoting.",
    h1: "Brake rotors",
    lede: "Front and rear brake discs, sized for your vehicle's brake package.",
    sections: [
      {
        heading: "Size and design",
        paragraphs: [
          "A rotor has to match the caliper in diameter and thickness, and the hub in bolt pattern and center bore. Many models offer two or more rotor sizes in the same year depending on trim, engine or brake package, so measuring the old rotor or decoding the VIN avoids ordering the wrong one.",
          "Front rotors on most cars and light trucks are vented — two faces joined by internal vanes that move air and shed heat. Many rear rotors are solid. Some rear rotors also contain a small drum inside the hat for the parking brake shoes, which makes them a different part from a plain disc.",
        ],
      },
      {
        heading: "Replace or resurface?",
        paragraphs: [
          "Many rotors have a minimum thickness value cast or stamped on them. A rotor that is at or near that limit, cracked, heavily grooved or warped badly enough to cause pedal pulsation should be replaced rather than machined. Rotors are normally replaced in pairs on the same axle so both sides brake evenly, and new pads are usually fitted at the same time.",
        ],
      },
      {
        heading: "Front rotors vs rear rotors",
        paragraphs: [
          "The front brakes do most of the stopping, so front rotors are normally larger and thicker and wear sooner than the rears. The two are different parts, and a front rotor will not fit the rear axle of the same car.",
          "You don't have to replace all four at once. Choose the axle that is worn, and order both sides of it. If you are ordering front and rear rotors together, say so in one request and they will be quoted together.",
        ],
      },
      {
        heading: "Hub-mounted rotors",
        paragraphs: [
          "On some trucks and older vehicles the rotor and wheel hub are one assembly, or the rotor is pressed onto the hub. Replacing those rotors involves the wheel bearings and seals as well, so tell us if you know your vehicle uses that design. Most modern cars use a hat-style rotor that slides over the wheel studs.",
        ],
      },
    ],
    quoteDetails: [
      "VIN, or year, make, model and trim",
      "Front, rear or both axles",
      "Rotor diameter, if you can measure it",
      "Whether the rear brakes have a separate parking brake drum inside the rotor",
    ],
    linkLabel: "brake rotors",
    related: ["brake-pads", "brake-calipers", "wheel-bearings"],
    confirmedBrands: ["Bosch", "Motorcraft", "ACDelco"],
    reviewStatus: "pending-mechanic-review",
  },
  {
    slug: "brake-calipers",
    category: "Brakes",
    categorySlug: "brakes",
    partType: "Brake Calipers",
    title: "Front Brake Calipers — Left & Right",
    description:
      "Request front brake calipers for your vehicle. Caliper design, piston count and side vary by brake package, so Elite Enterprizes checks your VIN before quoting.",
    h1: "Front brake calipers",
    lede: "Front brake calipers for the left or right side, matched to your brake package.",
    sections: [
      {
        heading: "Left, right and caliper design",
        paragraphs: [
          "Most calipers are side-specific: the bleeder screw must point upward when fitted, so a left caliper and a right caliper are different parts. Always tell us which side, or whether you need both.",
          "Most everyday vehicles use a floating caliper with one or two pistons on the inboard side, sliding on guide pins. Performance and some heavy-duty vehicles use fixed calipers with pistons on both sides of the rotor. The two designs are not interchangeable, and the factory brake package decides which one your vehicle has.",
        ],
      },
      {
        heading: "Signs a caliper needs replacing",
        paragraphs: [
          "A caliper that sticks keeps the pad dragging on the rotor. Common signs are the vehicle pulling to one side, one wheel running much hotter than the others, a burning smell after driving, or pads that wear far faster on one side. A fluid leak at the piston boot or a torn boot also means the caliper needs attention.",
        ],
      },
      {
        heading: "Bare, semi-loaded or loaded",
        paragraphs: ["Front calipers are sold in three levels of completeness, so compare what is in the box and not only the price:"],
        bullets: [
          "Bare (unloaded): the caliper body with its piston and seals. You reuse your own bracket, slide pins and pads if they are in good condition.",
          "Semi-loaded: the caliper with a mounting bracket and hardware, but no pads. It suits vehicles where the old bracket is rusted or the slide pins are seized.",
          "Loaded: the caliper with bracket, hardware and pads already fitted. It saves time, but you don't choose the pad material, and both front wheels should end up with the same pads.",
        ],
      },
      {
        heading: "New or remanufactured",
        paragraphs: [
          "Many replacement front calipers are remanufactured: a used casting is cleaned and inspected, then fitted with new seals and, where needed, a new piston. New castings are available for many popular vehicles too. A remanufactured caliper can carry a core charge, which your quote shows as its own line.",
          "Whichever you choose, the piston size has to match the original. A caliper with a different piston diameter can bolt on and still change how hard that wheel brakes.",
        ],
      },
      {
        heading: "What to check at the same time",
        paragraphs: [
          "Look at the rubber brake hose on the same side. A hose that has collapsed inside can hold pressure and make a good caliper drag. Check the rotor for heat spots and the pads for uneven wear as well, because a caliper that has been sticking usually damages both.",
          "Once the new caliper is on, the brakes must be bled to remove air, and old fluid is best replaced. Your quote lists exactly what is included, so you know whether to add pads, a hose or hardware.",
        ],
      },
    ],
    quoteDetails: [
      "VIN, or year, make, model and trim",
      "Which side: front left, front right or both",
      "Whether you also need the bracket, pads or hardware",
      "Any casting number on the old caliper",
    ],
    linkLabel: "brake calipers",
    related: ["brake-pads", "brake-rotors"],
    confirmedBrands: [],
    reviewStatus: "pending-mechanic-review",
  },
  {
    slug: "shocks",
    category: "Suspension",
    categorySlug: "suspension",
    partType: "Shocks",
    title: "Shock Absorbers — Front & Rear Shocks",
    description:
      "Front and rear shock absorbers matched to your drive type, ride height and suspension package. We confirm fitment and quote each part individually.",
    h1: "Shock absorbers",
    lede: "Front and rear shocks matched to your drive type, ride height and suspension package.",
    sections: [
      {
        heading: "Shock or strut?",
        paragraphs: [
          "A shock absorber only damps movement — it controls how quickly the spring compresses and rebounds. A strut also carries the vehicle's weight and forms part of the steering and suspension geometry. Many vehicles use struts at the front and shocks at the rear, so check which one each corner of your vehicle has before ordering. A coil spring wrapped around the damper can indicate a strut assembly, but confirm the design against vehicle-specific service information before ordering.",
        ],
      },
      {
        heading: "What changes the part",
        paragraphs: [
          "Shock length and mounting depend on drive type (2WD or 4WD), cab and bed configuration on trucks, and any factory off-road, sport or heavy-duty package. A lift or lowering kit changes the length needed, so mention any modification.",
          "Vehicles with electronically adjustable or air suspension use shocks with electrical connectors or air fittings. Those are different parts from conventional shocks, and some owners convert to conventional parts — tell us which you want.",
        ],
      },
      {
        heading: "Replacing shocks",
        paragraphs: [
          "Shocks are normally replaced in pairs on the same axle so the vehicle handles evenly. Worn shock mounts and bushings can make similar noises, so it is worth checking them at the same time. Typical signs of worn shocks are excessive bouncing after bumps, nose-dive when braking, body roll in corners, fluid leaking from the body of the shock, and uneven, cupped tire wear.",
        ],
      },
    ],
    quoteDetails: [
      "VIN, or year, make, model, trim and drive type",
      "Front, rear or both",
      "Any lift or lowering kit",
      "Whether the vehicle has air or electronically adjustable suspension",
    ],
    linkLabel: "shock absorbers",
    related: ["struts", "control-arms"],
    confirmedBrands: ["Monroe"],
    reviewStatus: "pending-mechanic-review",
  },
  {
    slug: "struts",
    category: "Suspension",
    categorySlug: "suspension",
    partType: "Struts",
    title: "Struts — Front Strut Assemblies",
    description:
      "Front bare struts and complete strut assemblies. Fitment depends on drive type and suspension package, and we confirm both from your VIN before quoting.",
    h1: "Struts",
    lede: "Front struts — bare or complete assemblies — matched to your suspension.",
    sections: [
      {
        heading: "Bare strut or complete assembly",
        paragraphs: [
          "A bare strut is the damper unit on its own. Fitting one means compressing the coil spring and moving it, the top mount, bearing, boot and bump stop over from the old strut. A complete (often called loaded or quick) strut assembly arrives with those parts already fitted, so it bolts in without a spring compressor.",
          "Complete assemblies are usually quicker to install and replace the worn mount and spring at the same time. Bare struts suit cases where the spring and mount are in good condition. Tell us which you want, and ask us what is included; it is listed in your quote.",
        ],
      },
      {
        heading: "Safety and alignment",
        paragraphs: [
          "A compressed coil spring stores a great deal of energy. Separating a spring from a strut needs a proper spring compressor and should be done by someone experienced. Because the strut is part of the steering geometry, a wheel alignment is needed after replacing front struts.",
        ],
      },
      {
        heading: "What changes the part",
        paragraphs: [
          "Strut length, spring rate and mounting differ with drive type, engine weight and factory sport or heavy-duty packages, and they differ between the left and right side on some vehicles. Struts are normally replaced in pairs on the same axle.",
          "Worn struts show many of the same signs as worn shocks: bouncing after bumps, nose-dive under braking and uneven tire wear. A clunk or creak when turning the steering at low speed often comes from the upper strut mount or its bearing rather than the strut itself; a complete assembly replaces that mount as well.",
        ],
      },
    ],
    quoteDetails: [
      "VIN, or year, make, model, trim and drive type",
      "Bare strut or complete assembly",
      "Left, right or both",
      "Any lift, lowering or suspension modification",
    ],
    linkLabel: "struts",
    related: ["shocks", "control-arms", "ball-joints"],
    confirmedBrands: ["Monroe"],
    reviewStatus: "pending-mechanic-review",
  },
  {
    slug: "control-arms",
    category: "Suspension",
    categorySlug: "suspension",
    partType: "Control Arms",
    title: "Control Arms — Front Lower Control Arms",
    description:
      "Front lower control arms. Arms differ by side, drive type and whether the ball joint and bushings are included, so we confirm the right one before quoting.",
    h1: "Control arms",
    lede: "Front lower control arms, with or without ball joint and bushings.",
    sections: [
      {
        heading: "What a control arm does",
        paragraphs: [
          "The lower control arm links the steering knuckle to the vehicle's frame or subframe. Rubber bushings at the frame end let it pivot, and a ball joint at the outer end lets the wheel steer and move up and down. When the bushings tear or the ball joint wears, the arm can let the wheel shift under braking and cornering.",
        ],
      },
      {
        heading: "What is included",
        paragraphs: [
          "Many replacement arms come with new bushings and a ball joint already installed, which saves pressing them in separately. Others are sold as the bare arm. On some vehicles the ball joint is riveted or built into the arm and cannot be replaced on its own, so the whole arm is replaced when the joint wears.",
          "Arms are side-specific, and they can differ by drive type and by material — stamped steel, cast iron or aluminum — even within one model, so a VIN or a photo of the old arm helps.",
        ],
      },
      {
        heading: "Symptoms and after replacement",
        paragraphs: [
          "Clunking over bumps, steering wander, vibration under braking and uneven tire wear can all point to worn control arm bushings or ball joints. A wheel alignment check is typically recommended after a control arm is replaced. When inspecting, look for cracked or separated bushing rubber and a torn ball joint boot; a torn boot lets dirt and water in and speeds up wear.",
        ],
      },
    ],
    quoteDetails: [
      "VIN, or year, make, model and drive type",
      "Left, right or both",
      "Whether you want the arm with ball joint and bushings installed",
      "A photo of the old arm if the material or shape is unclear",
    ],
    linkLabel: "control arms",
    related: ["ball-joints", "struts", "shocks"],
    confirmedBrands: [],
    reviewStatus: "pending-mechanic-review",
  },
  {
    slug: "ball-joints",
    category: "Suspension",
    categorySlug: "suspension",
    partType: "Ball Joints",
    title: "Ball Joints — Front Upper Ball Joints",
    description:
      "Request front upper ball joints. Press-in or bolt-on design and position vary by vehicle and drive type, so Elite Enterprizes checks your VIN before quoting.",
    h1: "Ball joints",
    lede: "Front upper ball joints, matched to your suspension design.",
    sections: [
      {
        heading: "Upper, lower and how they are fitted",
        paragraphs: [
          "Vehicles with a double-wishbone front suspension have an upper and a lower ball joint on each side; vehicles with struts usually have only a lower one. The upper and lower joints are different parts, so check which position you need.",
          "Ball joints are fitted in three main ways: pressed into the control arm or knuckle (installed with a press tool), bolted or riveted to the arm, or built into the control arm so the arm and joint are replaced together. If your joint is built into the arm, see our control arm page instead.",
        ],
      },
      {
        heading: "Checking for wear",
        paragraphs: [
          "Worn ball joints often clunk over bumps or when turning, and can cause wandering steering and uneven tire wear. Some joints have a wear indicator that recedes into the housing as the joint wears. A worn ball joint is a safety concern, because a joint that separates can let the wheel fold under the vehicle — have it inspected promptly. Some joints are sealed for life; others have a grease fitting and should be greased at each service. Tell us which type your vehicle has if you know.",
        ],
      },
      {
        heading: "Drive type matters",
        paragraphs: [
          "On many trucks and SUVs the ball joints differ between 2WD and 4WD versions, and heavy-duty models may use larger joints. A wheel alignment is recommended after ball joints are replaced.",
        ],
      },
    ],
    quoteDetails: [
      "VIN, or year, make, model and drive type (2WD or 4WD)",
      "Upper or lower, left or right",
      "Whether the joint is pressed in, bolted on or built into the control arm",
      "Any number stamped on the old joint",
    ],
    linkLabel: "ball joints",
    related: ["control-arms", "struts", "wheel-bearings"],
    confirmedBrands: [],
    reviewStatus: "pending-mechanic-review",
  },
  {
    slug: "wheel-bearings",
    category: "Suspension",
    categorySlug: "suspension",
    partType: "Wheel Bearings",
    title: "Wheel Bearing & Hub Assemblies",
    description:
      "Request wheel bearing and hub assemblies. Hub design depends on axle position, drive type and ABS sensor, so we confirm the correct unit before quoting.",
    h1: "Wheel bearing & hub assemblies",
    lede: "Wheel bearing and hub assemblies for the front or rear axle.",
    sections: [
      {
        heading: "Hub assembly or press-in bearing",
        paragraphs: [
          "Many modern vehicles use a sealed hub assembly: the bearing, hub and wheel studs come as one unit that bolts to the steering knuckle. Others use a cartridge bearing that is pressed into the knuckle, with the hub pressed in afterwards, which needs a press or special tools. Older vehicles and some trucks use serviceable tapered roller bearings. Your vehicle's design decides which part you need.",
        ],
      },
      {
        heading: "What changes the part",
        paragraphs: [
          "Front and rear hubs are usually different, and on 4WD and AWD vehicles the driven hubs have a splined center for the axle shaft. Most vehicles with ABS have a wheel-speed sensor or tone ring built into or next to the hub. If the sensor is integrated, the hub must match it, and a damaged sensor wire can cause ABS or traction warnings after replacement.",
          "The number of wheel studs and the bolt pattern also vary between trims and model years.",
        ],
      },
      {
        heading: "Signs of a worn bearing",
        paragraphs: [
          "A worn wheel bearing typically makes a humming or growling noise that rises with speed and often changes when the vehicle turns. Play or roughness when the wheel is rocked, or an ABS warning light, can also point to a failing hub. When a new hub is fitted, the axle nut and mounting bolts must be tightened to the vehicle maker's torque specification; an over- or under-tightened axle nut is a common cause of early bearing failure.",
        ],
      },
    ],
    quoteDetails: [
      "VIN, or year, make, model and drive type",
      "Front or rear, left or right",
      "Whether the vehicle has ABS",
      "Number of wheel studs, if you can count them",
    ],
    linkLabel: "wheel bearings and hubs",
    related: ["ball-joints", "brake-rotors"],
    confirmedBrands: [],
    reviewStatus: "pending-mechanic-review",
  },
  {
    slug: "alternators",
    category: "Electrical",
    categorySlug: "electrical",
    partType: "Alternators",
    title: "Remanufactured Alternators by VIN",
    description:
      "Remanufactured alternators matched to your vehicle's amperage rating, pulley and connector. We confirm the correct unit from your VIN before quoting.",
    h1: "Remanufactured alternators",
    lede: "Remanufactured alternators matched to your engine and electrical package.",
    sections: [
      {
        heading: "Output, pulley and connector",
        paragraphs: [
          "Alternators are rated by maximum output in amps. The same model can be fitted with different alternators depending on engine, heavy-duty electrical or towing packages, extra equipment such as upgraded audio, or a start-stop system. Fitting a lower-rated unit than the vehicle was built with can leave the battery undercharged.",
          "Pulleys differ too. Many newer engines use an overrunning or decoupler pulley that smooths belt loads; it is not interchangeable with a solid pulley. The plug on the back of the alternator and its mounting points also vary.",
        ],
      },
      {
        heading: "What is a remanufactured alternator?",
        paragraphs: [
          "A remanufactured alternator is a used unit that has been taken apart, cleaned, and rebuilt with new wear parts — typically bearings and brushes, and often the voltage regulator — then tested. Many remanufactured alternators carry a refundable core charge. If one applies, your quote states the charge, the deadline for returning your old alternator, who pays to ship it back and the condition it must be in. The core charge is refunded only after the supplier accepts the returned unit.",
        ],
      },
      {
        heading: "Rebuilt, reman or new",
        paragraphs: [
          "Reman is simply short for remanufactured. Rebuilt is used more loosely: it can mean the same thing, or it can mean that only the failed piece was changed. If a seller offers a rebuilt alternator, ask which parts were replaced and whether it was tested under load.",
          "A new unit has no used parts and often no core charge, but it isn't made for every older vehicle. Tell us which you prefer, or ask for both, and we quote what our suppliers can provide for your VIN.",
        ],
      },
      {
        heading: "Before replacing",
        paragraphs: [
          "A battery warning light, dimming lights or a dead battery can come from the alternator — but also from a worn battery, a loose or corroded cable, or a slipping belt. Testing the charging system first avoids replacing a good alternator. Check the drive belt and tensioner at the same time: a glazed or cracked belt, or a weak tensioner, can make a good alternator squeal or undercharge. An alternator is designed to keep a healthy battery charged, not to recover a deeply discharged one, so charge or replace a flat battery as well.",
        ],
      },
    ],
    quoteDetails: [
      "VIN, or year, make, model and engine",
      "The amp rating on the old alternator's label, if readable",
      "Whether the vehicle has start-stop",
      "A photo of the pulley and connector if unsure",
    ],
    linkLabel: "alternators",
    related: ["starters", "thermostats"],
    confirmedBrands: [],
    reviewStatus: "pending-mechanic-review",
  },
  {
    slug: "starters",
    category: "Electrical",
    categorySlug: "electrical",
    partType: "Starters",
    title: "Remanufactured & Rebuilt Starter Motors",
    description:
      "Request remanufactured starter motors. Starters vary by engine, transmission and mounting — Elite Enterprizes confirms the right unit before quoting.",
    h1: "Starter motors",
    lede: "Remanufactured starter motors matched to your engine and transmission.",
    sections: [
      {
        heading: "Why the transmission matters",
        paragraphs: [
          "The starter's gear has to mesh with the ring gear on the flywheel (manual transmission) or flexplate (automatic). Automatic and manual versions of the same engine often use different starters, and the number of teeth, mounting bolt pattern and nose shape all vary. Engine size, model year and, on some vehicles, start-stop systems change the part as well.",
        ],
      },
      {
        heading: "Is it the starter?",
        paragraphs: [
          "A single click with no crank, a grinding noise, or a starter that keeps spinning after the engine fires can point to the starter or its solenoid. Slow cranking or rapid clicking is more often a weak battery or a poor cable connection. Checking battery voltage and the main cables first can save replacing a good starter.",
        ],
      },
      {
        heading: "Remanufactured starters",
        paragraphs: [
          "Remanufactured starters are rebuilt from used units with new wear parts such as brushes, bushings and solenoid contacts, then tested. A refundable core charge often applies to these starters. When it does, the quote sets out the charge, how long you have to send the old starter back, who covers return shipping and what condition it needs to be in. We refund the core charge only once the supplier has accepted the old starter.",
        ],
      },
      {
        heading: "Car, truck and heavy-duty starters",
        paragraphs: [
          "Truck and diesel starters are built for higher compression and thicker cold oil, so they are larger and draw more current than the unit in a small car. Many use a gear-reduction design, which turns a smaller, faster motor into more cranking force.",
          "A light-duty starter that happens to bolt up is not a safe substitute. If you run a work truck or a fleet, send the engine model with the VIN, because medium-duty trucks are often sold with more than one engine.",
        ],
      },
      {
        heading: "Access and fitting",
        paragraphs: [
          "On many vehicles the starter sits low on the engine next to the transmission bell housing; on some V-engines it is mounted in the valley under the intake manifold, which makes the job much more involved. Disconnect the battery before starting work, because the main starter cable is live at all times. Some engines use thin shims between the starter and the block to set gear engagement — refit them if the old starter had them.",
        ],
      },
    ],
    quoteDetails: [
      "VIN, or year, make, model and engine",
      "Automatic or manual transmission",
      "Whether the vehicle has start-stop",
      "Any number on the label of the old starter",
    ],
    linkLabel: "starter motors",
    related: ["alternators"],
    confirmedBrands: [],
    reviewStatus: "pending-mechanic-review",
  },
  {
    slug: "radiators",
    category: "Cooling",
    categorySlug: "cooling",
    partType: "Radiators",
    title: "Radiators & Radiator Caps",
    description:
      "Radiators and radiator caps. Core size, transmission cooler and fittings vary by engine and transmission, so we confirm the correct radiator before quoting.",
    h1: "Radiators & radiator caps",
    lede: "Radiators and radiator caps matched to your engine, transmission and options.",
    sections: [
      {
        heading: "What changes the radiator",
        paragraphs: [
          "Radiator size and core thickness depend on the engine and on equipment such as a towing package or heavy-duty cooling. On many vehicles with an automatic transmission, the transmission fluid cooler is built into one of the radiator tanks, with two extra line fittings — a radiator without those fittings will not fit an automatic that needs them. Hose outlet positions and sizes, and the fan mounting points, vary as well.",
          "Most current radiators have an aluminum core with plastic side tanks. Cracked plastic tanks and leaking seams are a common reason for replacement.",
        ],
      },
      {
        heading: "Radiator caps",
        paragraphs: [
          "The cap holds the cooling system at a set pressure, which raises the coolant's boiling point. Its pressure rating must match the specification for your vehicle; a weak cap can cause coolant loss and overheating. On some vehicles the pressure cap is on the expansion tank rather than the radiator.",
        ],
      },
      {
        heading: "When replacing a radiator",
        paragraphs: [
          "Use the coolant type your vehicle maker specifies, and bleed air from the system after filling, as trapped air can cause overheating. Hoses and the thermostat are often replaced at the same time if they are old. If the old coolant looks oily or has a milky residue, have the system checked before fitting a new radiator, as that can point to a head gasket or transmission cooler problem.",
        ],
      },
    ],
    quoteDetails: [
      "VIN, or year, make, model and engine",
      "Automatic or manual transmission",
      "Towing or heavy-duty cooling package, if fitted",
      "Whether you need the cap, and where it is fitted",
    ],
    linkLabel: "radiators",
    related: ["thermostats"],
    confirmedBrands: [],
    reviewStatus: "pending-mechanic-review",
  },
  {
    slug: "thermostats",
    category: "Cooling",
    categorySlug: "cooling",
    partType: "Thermostats",
    title: "Engine Thermostats with Gasket",
    description:
      "Engine thermostats matched to your engine's opening temperature and housing. We confirm the correct thermostat from your VIN or vehicle details before quoting.",
    h1: "Engine thermostats",
    lede: "Engine thermostats matched to your engine's opening temperature and housing.",
    sections: [
      {
        heading: "Opening temperature and housing",
        paragraphs: [
          "A thermostat stays closed while the engine warms up and opens at a set temperature to let coolant flow to the radiator. The vehicle maker specifies that opening temperature for each engine, and using a different rating can affect warm-up, heater output and engine management.",
          "On many newer engines the thermostat is built into a plastic housing and is replaced as one unit. Some engines use an electronically controlled thermostat with a wiring connector, which the engine computer heats to open it earlier. Your engine decides which type you need.",
        ],
      },
      {
        heading: "Symptoms of a failed thermostat",
        paragraphs: [
          "A thermostat stuck closed causes the engine to overheat quickly. One stuck open makes the engine slow to warm up, gives weak heater output in cold weather and can set a check-engine light for low coolant temperature.",
        ],
      },
      {
        heading: "Fitting",
        paragraphs: [
          "A thermostat seals with a gasket or O-ring that should be renewed, and it must be installed facing the right direction. Many have a small air-bleed valve that is positioned at the top. After replacement, bleed air from the cooling system and top up with the specified coolant. If the engine still overheats with a new thermostat, the cause is usually elsewhere: low coolant, a failing water pump, a blocked radiator or a cooling fan problem.",
        ],
      },
    ],
    quoteDetails: [
      "VIN, or year, make, model and engine",
      "Whether the thermostat is separate or built into a housing",
      "Whether it has an electrical connector",
      "The temperature stamped on the old thermostat, if visible",
    ],
    linkLabel: "thermostats",
    related: ["radiators", "alternators"],
    confirmedBrands: [],
    reviewStatus: "pending-mechanic-review",
  },
];

const BY_ROUTE = new Map(PART_TYPE_PAGES.map((p) => [`${p.categorySlug}/${p.slug}`, p]));

/** Landing page for a URL (/category/[categorySlug]/[slug]), if it exists. */
export function partTypePageFor(categorySlug: string, slug: string): PartTypePage | undefined {
  return BY_ROUTE.get(`${categorySlug}/${slug}`);
}

/** Landing page covering a catalog part type in a category (part type compared case-insensitively). */
export function landingForPartType(category: string, partType: string | undefined): PartTypePage | undefined {
  if (!partType) return undefined;
  const wanted = partType.trim().toLowerCase();
  return PART_TYPE_PAGES.find((p) => p.category === category && p.partType.toLowerCase() === wanted);
}

/** Path of a landing page, optionally carrying vehicle/brand query parameters. */
export function partTypeHref(page: PartTypePage, query?: Record<string, string | undefined>): string {
  const qs = new URLSearchParams();
  for (const [k, v] of Object.entries(query ?? {})) if (v) qs.set(k, v);
  const s = qs.toString();
  return `/category/${page.categorySlug}/${page.slug}${s ? `?${s}` : ""}`;
}

/** Visible words of page-specific copy (sections, lede and quote details). */
export function contentWordCount(page: PartTypePage): number {
  const text = [page.lede, ...page.sections.flatMap((s) => [s.heading, ...s.paragraphs]), ...page.quoteDetails].join(" ");
  return text.split(/\s+/).filter(Boolean).length;
}
