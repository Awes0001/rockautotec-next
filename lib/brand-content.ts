/**
 * Buying notes for the brand pages that are indexable (brands with owner-confirmed part lines in
 * lib/verified-listings.ts). Each brand gets its own original text so the pages are not thin or
 * duplicated.
 *
 * Rules (checked in tests/brand-content.test.mts): general buying guidance only. No prices, stock,
 * shipping times, guarantees, supplier or authorized-dealer claims, and no specific part numbers.
 *
 * Pure module (no imports) so the unit tests can load it directly.
 */
export type BrandNote = { heading: string; paragraphs: string[] };

export const BRAND_NOTES: Record<string, BrandNote> = {
  bosch: {
    heading: "Choosing the right Bosch part",
    paragraphs: [
      "Bosch makes parts for a very wide range of European, Asian and domestic vehicles, and for many of them it offers more than one version of the same part. Brake pads come in different friction materials, spark plugs come in different electrode materials and heat ranges, and wiper blades come in several designs and lengths.",
      "Picking by vehicle make and model alone is where most wrong orders start. Two cars from the same year can use different spark plugs because of the engine, or different pads because of the brake package. Your VIN settles those differences, so a specialist can match the Bosch part to the exact build of your vehicle.",
      "If you are replacing a Bosch part that is already on the car, a photo of the old part or its box helps too. Filters and sensors in particular can look alike while having different thread sizes, connectors or lengths.",
    ],
  },
  motorcraft: {
    heading: "Ordering Motorcraft parts for your Ford or Lincoln",
    paragraphs: [
      "Motorcraft is the parts brand of Ford Motor Company, and a name many Ford and Lincoln owners know from routine service such as oil and air filter changes. Many owners and fleet managers prefer to keep using the same brand for routine service.",
      "Ford often uses different filters and brake parts for the same model depending on the engine, the drivetrain and the brake package. A pickup with heavy-duty brakes, for example, can need different pads and rotors from a lighter version of the same truck. The VIN shows which build you have.",
      "Older Ford vehicles are another case to watch. Some Motorcraft parts for earlier models have been superseded by newer part numbers, which is normal, but it means an old number on a receipt may not match what is sold today. A specialist can trace the current replacement from the VIN or the old number.",
      "For fleets that service several Ford vehicles, sending the VINs together lets a specialist confirm each part in one quote instead of one vehicle at a time.",
    ],
  },
  acdelco: {
    heading: "Ordering ACDelco parts for your GM vehicle",
    paragraphs: [
      "ACDelco is the parts brand of General Motors, used on Chevrolet, GMC, Buick and Cadillac vehicles. GM sells parts under more than one ACDelco product line, so the same part can be offered in different versions for one vehicle.",
      "GM trucks and SUVs are a common case where the build matters. Brake parts can change with the payload rating and the brake package, and filters can change with the engine. Model and year alone are often not enough to tell them apart, but the VIN is.",
      "Shop and fleet buyers often order the same ACDelco filters and brake parts again and again. Keeping a list of VINs and the part numbers that were confirmed for each vehicle makes the next order quicker, and a specialist can check that list against current numbers when you send it.",
      "Tell us which ACDelco line you want if you have a preference, or ask a specialist to explain the options for your vehicle before you decide.",
    ],
  },
  monroe: {
    heading: "Choosing Monroe shocks and struts",
    paragraphs: [
      "Monroe is a long-established shock and strut brand. For many vehicles it offers more than one type of replacement: a bare strut that reuses your existing spring and mount, or a complete strut assembly that comes with the spring and mount already fitted.",
      "A complete assembly is usually quicker to install because the spring does not have to be compressed and moved over. A bare strut can make sense when the spring and mount are in good condition. Which one is right depends on the condition of those parts and on how the repair will be done.",
      "Shocks and struts are normally replaced in pairs on the same axle so the vehicle handles evenly. Ride height and suspension options vary between trims, so send your VIN and tell us if the vehicle has a lift, a lowering kit or a towing package. Electronically controlled or air suspension needs different parts again.",
    ],
  },
};
