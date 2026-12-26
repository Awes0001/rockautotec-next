/**
 * Common questions for the 12 part-type landing pages (lib/part-type-content.ts), keyed by page slug.
 *
 * Same content rules as the landing pages (checked by tests/part-type-faqs.test.mts):
 * general, checkable repair knowledge only — no prices, stock, delivery times, mileage figures,
 * guarantees or part numbers. Answers describe Elite Enterprizes only as it actually works:
 * fitment, price and availability are confirmed in an individual quote.
 *
 * Pure module (no "@/" imports) so the unit tests can load it directly.
 */

export interface PartTypeFaq {
  q: string;
  a: string;
}

export const PART_TYPE_FAQS: Record<string, PartTypeFaq[]> = {
  "brake-pads": [
    {
      q: "How do I know my brake pads are worn?",
      a: "Common signs are a high-pitched squeal from the built-in wear indicator, a grinding noise when the friction material is gone, a brake pad warning light on vehicles with wear sensors, or a longer stopping distance. Looking through the wheel at the pad thickness is the most reliable check.",
    },
    {
      q: "Should I replace pads on both sides of the axle?",
      a: "Yes. Brake pads are replaced as an axle set — both front wheels or both rear wheels together — so the vehicle brakes evenly and does not pull to one side.",
    },
    {
      q: "Do I need new rotors when I replace brake pads?",
      a: "Not always. Rotors can be reused if they are above the minimum thickness stamped on them and are not warped, deeply grooved or cracked. If the old pads wore down to metal, the rotors are usually damaged and should be replaced with the pads.",
    },
  ],
  "brake-rotors": [
    {
      q: "What causes a vibration in the steering wheel when braking?",
      a: "It is usually uneven rotor thickness, often called a warped rotor. Uneven pad deposits, worn suspension parts or loose wheel bearings can cause a similar feel, so the whole front end should be checked before replacing rotors.",
    },
    {
      q: "Can brake rotors be resurfaced instead of replaced?",
      a: "Sometimes. A rotor can be machined only if it will still be above the minimum thickness stamped on it afterwards. Many modern rotors are thin from the factory, so replacement is often the practical choice.",
    },
    {
      q: "Why does my vehicle need a specific rotor size?",
      a: "Rotor diameter and thickness depend on the brake package. The same model can have larger rotors on heavy-duty, towing or performance versions, which is why we confirm the brake package from your VIN before quoting.",
    },
  ],
  "brake-calipers": [
    {
      q: "What are the signs of a sticking brake caliper?",
      a: "The vehicle pulls to one side, one wheel feels much hotter than the others after a drive, there is a burning smell, or the pads on one side wear much faster. Our guide to sticking brake calipers explains how to tell a seized caliper from a sticking slide pin.",
    },
    {
      q: "Do brake calipers have to be replaced in pairs?",
      a: "Not strictly, but many technicians replace both calipers on an axle so braking stays balanced, especially when the other caliper is the same age and shows corrosion.",
    },
    {
      q: "Does a remanufactured caliper need a core return?",
      a: "Often it does. If a core charge applies, your quote states the amount and the conditions for returning your old caliper, and the charge is refunded only after the supplier accepts the returned core.",
    },
  ],
  shocks: [
    {
      q: "How can I tell if my shock absorbers are worn?",
      a: "Common signs are a bouncy or floating ride, the nose diving under braking, the body leaning more in corners, fluid leaking down the shock body, or uneven, cupped tire wear.",
    },
    {
      q: "What is the difference between a shock and a strut?",
      a: "A shock absorber only damps movement. A strut also supports the vehicle's weight and is part of the steering and alignment geometry. Our shocks vs. struts guide explains how to tell which one your vehicle uses.",
    },
    {
      q: "Should shocks be replaced in pairs?",
      a: "Yes. Shocks are replaced as an axle pair so both sides of the vehicle respond the same way over bumps and in corners.",
    },
  ],
  struts: [
    {
      q: "Do I need a wheel alignment after replacing struts?",
      a: "In most cases, yes. Struts form part of the suspension geometry, so removing and refitting them can change camber and toe. An alignment afterwards protects the tires and keeps the vehicle tracking straight.",
    },
    {
      q: "What is a complete strut assembly?",
      a: "A complete or loaded strut comes with the spring, top mount and bearing already assembled, so the coil spring does not have to be compressed during the job. A bare strut reuses your existing spring and mount.",
    },
    {
      q: "What noises point to a worn strut or strut mount?",
      a: "A clunk over bumps, a knocking at low speed, or a creak or pop when turning the steering wheel often comes from the strut mount or bearing. A bouncy ride and leaking fluid point to the strut itself.",
    },
  ],
  "control-arms": [
    {
      q: "What does a worn control arm bushing feel like?",
      a: "A clunk over bumps or when braking, vague or wandering steering, a shimmy in the steering wheel, and uneven tire wear are the usual signs. The rubber bushings can crack or separate long before the arm itself fails.",
    },
    {
      q: "Can I replace only the bushing instead of the whole arm?",
      a: "On some vehicles the bushings can be pressed out and replaced. Many technicians fit a complete arm instead, because it comes with new bushings and often a new ball joint, and saves press work.",
    },
    {
      q: "Do I need an alignment after replacing a control arm?",
      a: "Yes, an alignment is recommended, because the new arm and bushings can change the wheel angles slightly.",
    },
  ],
  "ball-joints": [
    {
      q: "What are the symptoms of a bad ball joint?",
      a: "Clunking or knocking from the front suspension over bumps, wandering steering, a squeak when turning, and uneven tire wear. A ball joint with excess play should be replaced promptly, because a separated joint can cause loss of steering control.",
    },
    {
      q: "Are ball joints pressed in or bolted on?",
      a: "It depends on the vehicle. Some ball joints bolt to the control arm, some are pressed into it, and on many vehicles the ball joint is part of the control arm and is only sold with it. We confirm which design your vehicle uses before quoting.",
    },
    {
      q: "Should upper and lower ball joints be replaced together?",
      a: "It is not required, but if one is worn the others are often the same age. A technician can check each joint for play and replace the ones that need it.",
    },
  ],
  "wheel-bearings": [
    {
      q: "What does a bad wheel bearing sound like?",
      a: "A humming, growling or roaring noise that gets louder with speed and often changes when you steer gently left or right. Our guide to wheel bearing noise explains how to tell which side is failing.",
    },
    {
      q: "What is a hub assembly?",
      a: "Many modern vehicles use a sealed hub assembly: the bearing, hub and wheel studs come as one bolt-on unit, often with the ABS wheel-speed sensor built in. Older designs use a separate bearing that is pressed into the knuckle.",
    },
    {
      q: "Why does the ABS light matter when replacing a hub?",
      a: "On hubs with a built-in ABS sensor or magnetic encoder, the replacement must match the vehicle's ABS system. A wrong or damaged sensor can switch on the ABS and traction control warning lights.",
    },
  ],
  alternators: [
    {
      q: "How do I know if it's the alternator or the battery?",
      a: "If the vehicle starts with a jump but dies soon after, or the battery warning light comes on while driving, the charging system is the likely cause. A charging system test, done with the engine running, shows whether the alternator is producing enough voltage.",
    },
    {
      q: "What does remanufactured alternator mean?",
      a: "It is a used alternator that has been taken apart, cleaned, rebuilt with new wear parts such as bearings and brushes, and tested before sale. It is not the same as a used, untested unit.",
    },
    {
      q: "Does the alternator amp rating matter?",
      a: "Yes. Fit an alternator with the same rating your vehicle was built with. A lower-rated unit can leave the battery undercharged, especially on vehicles with towing packages, upgraded audio or start-stop.",
    },
  ],
  starters: [
    {
      q: "What does a failing starter sound like?",
      a: "A single click with no crank, rapid clicking, a grinding noise while cranking, or a whirring sound without the engine turning over. Rapid clicking is more often a weak battery or poor connection, so test those first.",
    },
    {
      q: "Can a bad battery look like a bad starter?",
      a: "Yes. A weak battery, a corroded terminal or a loose ground cable can all prevent the starter from turning the engine. Our guide to a car that won't start walks through checking the battery, alternator and starter in order.",
    },
    {
      q: "Do vehicles with start-stop use a different starter?",
      a: "Usually yes. Start-stop vehicles use a heavier-duty starter built for far more starts, and a standard starter is not a suitable replacement. We confirm whether your vehicle has start-stop before quoting.",
    },
  ],
  radiators: [
    {
      q: "What are the signs of a bad radiator?",
      a: "Coolant leaks or puddles under the front of the vehicle, the temperature gauge rising, low coolant that keeps needing top-ups, or crusty deposits on the radiator. Plastic end tanks can crack where they meet the aluminum core.",
    },
    {
      q: "Should I replace the radiator cap with the radiator?",
      a: "It is a good idea. The cap holds the cooling system at pressure, and a weak cap can cause overheating or coolant loss even with a new radiator. Fit a cap with the correct pressure rating for your vehicle.",
    },
    {
      q: "Does the transmission cooler matter when choosing a radiator?",
      a: "Yes. Many vehicles with automatic transmissions have a transmission cooler built into the radiator, and the replacement must have the same cooler fittings. Towing packages can also mean a larger radiator.",
    },
  ],
  thermostats: [
    {
      q: "What happens when a thermostat fails?",
      a: "If it sticks closed, the engine overheats quickly. If it sticks open, the engine warms up slowly, the heater blows lukewarm air, and fuel economy can drop. A stuck-open thermostat can also set a check engine light.",
    },
    {
      q: "Does the thermostat temperature rating matter?",
      a: "Yes. Fit the opening temperature your engine was designed for. A different rating can affect warm-up, emissions and how the engine computer controls fuel and timing.",
    },
    {
      q: "Should I replace the thermostat housing and gasket too?",
      a: "Replace the gasket or seal every time. Many newer engines use a plastic housing with the thermostat built in, which is replaced as one unit. Our thermostat housing leak guide explains what to look for.",
    },
  ],
};

export function partTypeFaqs(slug: string): PartTypeFaq[] {
  return PART_TYPE_FAQS[slug] ?? [];
}
