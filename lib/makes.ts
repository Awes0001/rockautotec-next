/**
 * Vehicle makes for the /make/[make] landing pages.
 *
 * Rules for this file (see docs/seo/content-plan.md):
 * - Models: US-market models only. Every model below was checked against NHTSA's vPIC database
 *   (GetModelsForMakeYear, model years 2000–2027) on December 3, 2026. The Ram Rampage was removed
 *   because it is sold only outside the US. Add a model only after the same check.
 * - No model years are shown. Year ranges were removed because they were not verified per model;
 *   add them only from an approved, verified source (for example a reviewed vPIC snapshot).
 * - Content: general, checkable facts about each make (platform sharing, naming, generations,
 *   powertrains). Shared platforms never mean parts interchange; every part is confirmed by VIN.
 *   No prices, stock, delivery times, ratings or fitment promises.
 *
 * Pure module (no imports) so the unit tests can load it directly.
 */

/** Drives which categories and part-type guides a make page recommends. */
export type MakeKind = "truck" | "ev" | "general";

export interface MakeData {
  name: string;
  slug: string;
  logo?: string;
  /** US-market models (vPIC-checked), alphabetical. */
  models: string[];
  /** truck: pickups and body-on-frame SUVs are central; ev: all-electric make; general: everything else. */
  kind: MakeKind;
  /** Meta description, 120–160 characters, naming real models. */
  description: string;
  /** Make-specific guidance shown on the page (two paragraphs). */
  intro: string[];
  /** What to send with a quote request for this make. */
  quoteTips: string[];
  /** Slugs of makes that share platforms or engineering (linked from the page). */
  related: string[];
  /** Optional make-specific questions shown on the page (and as FAQPage markup). General, checkable facts only. */
  faqs?: { q: string; a: string }[];
  /** Models in `models` that are fully electric (no ignition, exhaust, fuel or engine-oil parts). */
  evModels?: string[];
}

export const MAKES: MakeData[] = [
  {
    name: "Ford",
    slug: "ford",
    logo: "🔵",
    models: [
      "Bronco", "Edge", "Escape", "Expedition", "Explorer",
      "F-150", "F-250", "F-350", "Maverick", "Mustang",
      "Ranger", "Transit", "Transit Connect",
    ],
    kind: "truck",
    description: "Ford parts for the F-150, Super Duty, Explorer, Escape, Bronco and Transit, OEM or aftermarket, with fitment confirmed against your VIN in a quote.",
    intro: [
      "Ford's lineup runs from the Escape and Explorer to the F-Series trucks and Transit vans, and parts often differ between versions of one model. The F-150 and the Super Duty F-250 and F-350 are different trucks with different brakes, axles and suspension, and the Bronco and the Bronco Sport are separate vehicles that only share a name.",
      "On Ford trucks, the cab style, bed length, 2WD or 4x4 and the engine (for example an EcoBoost V6, a V8 or the Power Stroke diesel) change many parts. Transit vans come in several roof heights and wheelbases, which matter for body and suspension parts.",
    ],
    quoteTips: [
      "VIN, the quickest way to identify the engine, drivetrain and factory options",
      "For pickups: cab style, bed length, and 2WD or 4x4",
      "For Super Duty trucks: gas or diesel, and single or dual rear wheels",
      "For Transit vans: roof height and wheelbase",
    ],
    faqs: [
      { q: "How do I tell which engine my Ford has?", a: "On most Ford cars and trucks the eighth character of the VIN is the engine code, so two F-150s that look the same can be told apart by that one character. The emissions label under the hood also names the engine. Send the full VIN and we confirm the engine before quoting." },
      { q: "What is Motorcraft?", a: "Motorcraft is Ford's own parts brand, sold through Ford dealers and other parts sellers. Many Motorcraft parts are the service parts Ford specifies for its vehicles, and aftermarket brands make alternatives for most of them. We can quote either, and say which is which in the quote." },
      { q: "Can I send the number from my old Ford part?", a: "Yes. Ford part numbers are usually printed on a label or stamped into the part, and they often follow a pattern of a prefix, a base number and a suffix. Send a clear photo of it with your VIN, because suffixes change when Ford updates a part." },
    ],
    related: ["lincoln"],
  },
  {
    name: "Chevrolet",
    slug: "chevrolet",
    logo: "🟡",
    models: [
      "Blazer", "Camaro", "Colorado", "Corvette", "Equinox",
      "Malibu", "Silverado 1500", "Silverado 2500HD", "Suburban",
      "Tahoe", "Traverse", "Trax",
    ],
    kind: "truck",
    description: "Chevrolet parts for the Silverado, Equinox, Tahoe, Suburban, Traverse and Corvette, OEM or aftermarket, with fitment confirmed by VIN in your quote.",
    intro: [
      "Chevrolet's trucks and SUVs share much of their engineering with GMC and Cadillac: the Silverado is closely related to the GMC Sierra, and the Tahoe and Suburban to the GMC Yukon and Cadillac Escalade. A shared platform doesn't mean every part interchanges, so parts are still matched to the VIN.",
      "The Silverado 1500 and the heavy-duty Silverado 2500HD are different trucks, and engine choices such as the Duramax diesel or the gas V8s change cooling, exhaust and electrical parts. Performance models like the Camaro SS and ZL1 and the Corvette use their own brakes and suspension.",
    ],
    quoteTips: [
      "VIN, which identifies the engine and factory option codes",
      "For Silverado trucks: cab style, bed length and drive type",
      "Gas engine or Duramax diesel",
      "Trim or package, such as Z71, SS or ZL1",
    ],
    faqs: [
      { q: "Are Silverado 1500 and Silverado 2500HD parts the same?", a: "No. The heavy-duty Silverado trucks use different frames, axles, brakes and suspension from the half-ton 1500, even when they look alike from a distance. Tell us the exact model, or send the VIN, so the quote covers the right truck." },
      { q: "What are GM RPO codes and where do I find them?", a: "Regular Production Option codes are three-character codes that record a GM vehicle's factory equipment, such as its brake package, axle ratio and engine. They are printed on the Service Parts Identification label, usually found in the glove box or on a door jamb. A photo of that label helps when two parts differ by option." },
      { q: "What is ACDelco?", a: "ACDelco is General Motors' parts brand. GM sells both GM Genuine Parts and ACDelco parts, and aftermarket brands make alternatives for most of them. A quote can list either, and we confirm fitment against the VIN first." },
    ],
    related: ["gmc", "cadillac", "buick"],
  },
  {
    name: "GMC",
    slug: "gmc",
    logo: "🔴",
    models: [
      "Acadia", "Canyon", "Envoy", "Sierra 1500",
      "Sierra 2500HD", "Sierra 3500HD", "Terrain", "Yukon", "Yukon XL",
    ],
    kind: "truck",
    description: "GMC parts for the Sierra 1500, Sierra HD, Yukon, Acadia, Terrain and Canyon, OEM or aftermarket, with fitment confirmed against your VIN in a personal quote.",
    intro: [
      "GMC builds trucks, SUVs and vans that are closely related to Chevrolet models: the Sierra corresponds to the Silverado, the Yukon and Yukon XL to the Tahoe and Suburban, and the Canyon to the Colorado. Many mechanical parts are shared, while grilles, lighting and trim are specific to GMC.",
      "Denali and AT4 versions can have different suspension, wheels and lighting from other trims, and the Sierra 3500HD is offered with single or dual rear wheels, which changes axle, brake and wheel parts.",
    ],
    quoteTips: [
      "VIN",
      "Trim: SLE, SLT, AT4, Denali or another",
      "Cab style, bed length and drive type",
      "For the Sierra 3500HD: single or dual rear wheels",
    ],
    faqs: [
      { q: "Do the GMC Sierra and Chevrolet Silverado share parts?", a: "They are built on the same General Motors truck platform and share many engine, drivetrain and chassis parts. Grilles, lighting, body panels and some trim-specific equipment differ, so we check each Sierra part against its own VIN." },
      { q: "Where are the option codes on a GMC truck or SUV?", a: "Look for the Service Parts Identification sticker, normally inside the glove box or on a door edge. Its three-character codes record factory equipment such as axle ratio and brake package, and a phone photo of it saves a lot of back-and-forth." },
      { q: "Does a Denali need different parts?", a: "Denali is GMC's top trim line, and it can come with different wheels, lighting, interior parts and, on some models, a different suspension setup. Mention Denali, AT4 or Elevation in the quote request, or send the VIN." },
    ],
    related: ["chevrolet", "cadillac", "buick"],
  },
  {
    name: "Ram",
    slug: "ram",
    logo: "🐏",
    models: [
      "1500", "2500", "3500", "4500", "5500",
      "ProMaster", "ProMaster City",
    ],
    kind: "truck",
    description: "Ram 1500, 2500, 3500 and ProMaster parts, OEM or aftermarket, matched to your VIN, cab, bed and engine and confirmed by a specialist in a personal quote.",
    intro: [
      "Ram became a separate brand from Dodge in 2010, so earlier pickups are badged Dodge Ram. Tell us the badge and the VIN, because the model number alone doesn't show the truck's generation or engine.",
      "The heavy-duty 2500 and 3500 can be fitted with the Cummins diesel, which uses different cooling, exhaust and filter parts from the gas engines, and the 4500 and 5500 are chassis cabs built for commercial bodies. ProMaster vans are based on the Fiat Ducato and, unlike the pickups, are front-wheel drive.",
    ],
    quoteTips: [
      "VIN",
      "Badge (Dodge Ram or Ram), cab style and bed length",
      "Gas engine or Cummins diesel",
      "For ProMaster vans: roof height and wheelbase",
    ],
    faqs: [
      { q: "Is my truck a Dodge Ram or a Ram?", a: "Ram became its own brand around 2010; before that, the same trucks were sold as the Dodge Ram. Parts are identified by the VIN and model year, not by the badge, so send the VIN and we look up the right truck either way." },
      { q: "What is the difference between the Ram 1500 and the Ram 1500 Classic?", a: "For several years Ram sold the previous-generation 1500 as the Ram 1500 Classic alongside the redesigned 1500. They are different trucks with different body, suspension and electrical parts, so the model name on the registration matters." },
      { q: "What is Mopar?", a: "Mopar is the parts and service brand for Stellantis vehicles sold in the US, including Ram, Dodge, Jeep and Chrysler. We can quote Mopar parts or aftermarket alternatives and show which is which." },
    ],
    related: ["dodge", "jeep"],
  },
  {
    name: "Dodge",
    slug: "dodge",
    logo: "🔴",
    models: [
      "Challenger", "Charger", "Dart", "Durango",
      "Grand Caravan", "Hornet", "Journey", "Viper",
    ],
    kind: "general",
    description: "Dodge parts for the Charger, Challenger, Durango, Grand Caravan and Journey, OEM or aftermarket, with fitment confirmed against your VIN in a quote.",
    intro: [
      "The Charger and Challenger share a rear-wheel-drive platform, and the Durango is closely related to the Jeep Grand Cherokee of the same era. Many engine and chassis parts are common within these families, but the trim level changes a lot.",
      "SRT, Scat Pack and Hellcat versions use larger brakes and different cooling and suspension parts from the V6 and R/T models, so the exact trim matters as much as the model.",
    ],
    quoteTips: [
      "VIN",
      "Trim and engine: V6, R/T (5.7L), Scat Pack (6.4L), SRT or Hellcat",
      "Rear-wheel or all-wheel drive (the Charger and Durango were offered with both)",
      "Any performance upgrades already installed",
    ],
    faqs: [
      { q: "Do SRT and Hellcat models use different parts?", a: "Yes. The high-performance versions of the Charger, Challenger and Durango have larger brakes, different suspension, extra cooling and their own engine parts. Name the exact trim or send the VIN so standard parts are not quoted by mistake." },
      { q: "Does the Dodge Charger share parts with the Chrysler 300?", a: "The two cars were built on a related rear-wheel-drive platform and share a good number of mechanical parts. Body, lighting and many trim parts are different, and we confirm every part by VIN rather than by platform." },
      { q: "Can I get factory Dodge parts as well as aftermarket ones?", a: "Yes. Factory service parts for Dodge vehicles are sold under the Mopar name, and independent brands cover most repair parts too. A quote can show both, labeled, so you can compare." },
    ],
    related: ["ram", "jeep"],
  },
  {
    name: "Jeep",
    slug: "jeep",
    logo: "🟢",
    models: [
      "Cherokee", "Compass", "Gladiator", "Grand Cherokee",
      "Grand Cherokee L", "Renegade", "Wagoneer", "Wrangler",
    ],
    kind: "truck",
    description: "Jeep parts for the Wrangler, Gladiator, Grand Cherokee, Cherokee and Compass, OEM or aftermarket, matched to your VIN and confirmed in a personal quote.",
    intro: [
      "Wrangler parts depend on the generation: the JK was built from 2007 to 2018 and the JL from 2018, so both exist as 2018 models. The Gladiator pickup is based on the JL Wrangler, and Rubicon versions have different axles and transfer cases from Sport and Sahara models.",
      "Many Jeeps are modified. A lift kit, larger tires or aftermarket bumpers change which shocks, steering parts and brake lines fit, so tell us about any modifications. The Grand Cherokee L is a longer, three-row version of the Grand Cherokee.",
    ],
    quoteTips: [
      "VIN",
      "Generation if you know it (for example JK or JL Wrangler)",
      "Trim: Sport, Sahara, Rubicon, Trailhawk or another",
      "Lift height, tire size and other modifications",
    ],
    faqs: [
      { q: "What do JK, JL and JT mean?", a: "They are the generation codes Jeep owners use for the Wrangler and Gladiator. JK is the previous Wrangler generation, JL the current Wrangler and JT the Gladiator pickup. The JL and JT share a lot of engineering but are not identical, so parts are confirmed by VIN." },
      { q: "Does a lift kit change which parts fit my Jeep?", a: "Yes. A lifted Jeep usually needs longer shocks and brake lines, and may need different steering and driveshaft parts. Tell us the lift height and brand, because stock-height parts may not fit." },
      { q: "Do Rubicon and Sport Wranglers use the same axles?", a: "Not always. The Rubicon is fitted with heavier-duty axles and locking differentials, so axle, brake and drivetrain parts can differ from other trims. Send the VIN or a photo of the axle tag if you are unsure." },
    ],
    related: ["ram", "dodge"],
  },
  {
    name: "Toyota",
    slug: "toyota",
    logo: "🔴",
    models: [
      "4Runner", "Avalon", "Camry", "Corolla", "GR86",
      "Highlander", "Land Cruiser", "Prius", "RAV4",
      "Sequoia", "Sienna", "Tacoma", "Tundra",
    ],
    kind: "truck",
    description: "Toyota parts for the Camry, Corolla, RAV4, Tacoma, Tundra, 4Runner and Highlander, OEM or aftermarket, with fitment confirmed by VIN in your quote.",
    intro: [
      "Many Toyota models are sold as gasoline and hybrid versions, including the Camry, RAV4 and Highlander, and the Prius is hybrid-only. Hybrids use some different engine, cooling, brake and A/C components, so tell us which version you have.",
      "Toyota's pickups and body-on-frame SUVs (the Tacoma, Tundra, 4Runner, Sequoia and Land Cruiser) change parts with the drive type, cab and bed length and TRD packages. Several Lexus models are built on Toyota platforms, but their parts are still matched by VIN.",
    ],
    quoteTips: [
      "VIN",
      "Gasoline or hybrid",
      "For trucks: cab, bed length, 2WD or 4WD, and any TRD package",
      "Engine size",
    ],
    faqs: [
      { q: "Do Toyota hybrids need different parts?", a: "Often, yes. Hybrid versions of models such as the Camry and RAV4 use different brake components, a separate cooling loop for the hybrid electronics and different 12-volt batteries from the gas-only versions. Tell us if the vehicle is a hybrid, or send the VIN." },
      { q: "Are Tacoma and Tundra parts the same?", a: "No. The Tacoma is a midsize pickup and the Tundra a full-size one, with different frames, brakes, suspension and drivetrains. Parts for 2WD and 4WD versions of either truck also differ." },
      { q: "What are Denso and Aisin parts?", a: "Denso and Aisin are large suppliers within the Toyota group of companies, and they make many of the parts fitted to Toyota vehicles at the factory, such as electrical, cooling and drivetrain parts. Their own-brand parts are a common alternative to Toyota-boxed parts." },
    ],
    related: ["lexus", "subaru"],
  },
  {
    name: "Honda",
    slug: "honda",
    logo: "⚪",
    models: [
      "Accord", "Civic", "CR-V", "CR-Z", "Element",
      "Fit", "HR-V", "Odyssey", "Passport", "Pilot", "Ridgeline",
    ],
    kind: "general",
    description: "Honda parts for the Civic, Accord, CR-V, Pilot, Odyssey and Ridgeline, OEM or aftermarket, with fitment confirmed against your VIN in a personal quote.",
    intro: [
      "Recent generations of the Pilot, Passport, Odyssey and Ridgeline share a platform and V6 engine family, and Acura models are built on Honda engineering too, for example the Integra alongside the Civic. Shared engineering doesn't replace a VIN check.",
      "Civic and Accord parts depend on the engine and trim: turbocharged, naturally aspirated and hybrid versions are offered, and Si and Type R models have their own brakes and suspension. Many Honda models use a CVT automatic, which needs the fluid Honda specifies.",
    ],
    quoteTips: [
      "VIN",
      "Trim: LX, EX, Sport, Touring, Si, Type R or another",
      "Engine: for example 1.5L turbo, 2.0L, V6 or hybrid",
      "2WD or AWD for SUVs and the Ridgeline",
    ],
    faqs: [
      { q: "Do Civic Si and Type R models use different parts?", a: "Yes. The performance versions of the Civic use different brakes, suspension, wheels and engine parts from the standard models. Name the trim, or send the VIN, so the quote matches the car." },
      { q: "Do Honda and Acura share parts?", a: "Acura is Honda's luxury brand and many Acura models share platforms and engines with Honda models. Shared engineering does not mean every part is the same, so we confirm each part against your VIN." },
      { q: "Why do Honda parts depend on the trim?", a: "Honda often fits different brakes, wheels, headlights and driver-assistance sensors across trims of the same model year. Trim names such as LX, EX, Sport and Touring help, and the VIN settles it." },
    ],
    related: ["acura"],
  },
  {
    name: "Nissan",
    slug: "nissan",
    logo: "⚪",
    models: [
      "Altima", "Armada", "Frontier", "GT-R", "Leaf",
      "Maxima", "Murano", "Pathfinder", "Rogue",
      "Rogue Sport", "Sentra", "Titan", "Versa",
    ],
    kind: "truck",
    description: "Nissan parts for the Altima, Rogue, Sentra, Frontier, Pathfinder, Titan and Leaf, OEM or aftermarket, with fitment confirmed by VIN in a quote.",
    intro: [
      "Most current Nissan cars and crossovers use a CVT automatic, while the Frontier and Titan pickups use conventional automatics, so transmission parts and fluids differ across the lineup. The Titan XD was offered with a Cummins diesel for several years, which changes many engine and cooling parts.",
      "Infiniti models are built on Nissan engineering: the QX80 is related to the Armada and the QX60 to the Pathfinder. The Leaf is fully electric.",
    ],
    quoteTips: [
      "VIN",
      "Engine size, and gas or diesel for the Titan XD",
      "Cab style and bed length for trucks",
      "2WD, AWD or 4WD",
    ],
    faqs: [
      { q: "What should I know about Nissan CVT transmissions?", a: "Many recent Nissan models use a continuously variable transmission. It needs the specific CVT fluid Nissan lists for that transmission, and ordinary automatic transmission fluid should not be used. Send the VIN and we match fluid, filters and parts to the exact unit." },
      { q: "Are the Nissan Frontier and Titan parts the same?", a: "No. The Frontier is a midsize pickup and the Titan a full-size one, built on different frames with different engines, brakes and suspension. Cab, bed and drive type change parts further within each model." },
      { q: "Do Nissan and Infiniti share parts?", a: "Infiniti is Nissan's luxury brand, and several models share engines and platforms with Nissan vehicles. Shared engineering is a starting point only; we confirm each part against the VIN of the vehicle it is going on." },
    ],
    related: ["infiniti", "mitsubishi"],
    evModels: ["Leaf"],
  },
  {
    name: "Hyundai",
    slug: "hyundai",
    logo: "🔵",
    models: [
      "Elantra", "Genesis", "Ioniq 5", "Ioniq 6", "Kona",
      "Palisade", "Santa Cruz", "Santa Fe", "Sonata",
      "Tucson", "Venue",
    ],
    kind: "general",
    description: "Hyundai parts for the Elantra, Sonata, Tucson, Santa Fe, Palisade, Kona and Ioniq 5, OEM or aftermarket, with fitment confirmed by VIN in your quote.",
    intro: [
      "Hyundai and Kia share platforms and engines across much of their lineups, for example the Tucson with the Kia Sportage and the Palisade with the Kia Telluride. Styling, lighting and trim parts still differ between the two brands.",
      "Several Hyundai models come as gasoline, hybrid and electric versions: the Kona has been sold with gas engines and as the Kona Electric, while the Ioniq 5 and Ioniq 6 are electric only. The Genesis sedan was a Hyundai model before Genesis became a separate luxury brand.",
    ],
    quoteTips: [
      "VIN",
      "Gasoline, hybrid, plug-in hybrid or electric",
      "Engine size, including turbo versions such as the 1.6T",
      "FWD or AWD",
    ],
    faqs: [
      { q: "Do Hyundai and Kia share parts?", a: "Hyundai and Kia belong to the same automotive group and share many platforms, engines and transmissions. Styling, lighting, body panels and some electronics are specific to each brand, so every part is checked against the VIN." },
      { q: "Do Hyundai hybrid and electric models need different parts?", a: "Yes. Hybrid and electric Hyundai models, including the Ioniq family, use different brake, cooling and low-voltage battery parts from gas-only versions, and electric models have no engine parts at all. Let us know the powertrain or send the VIN." },
    ],
    related: ["kia"],
    evModels: ["Ioniq 5", "Ioniq 6"],
  },
  {
    name: "Kia",
    slug: "kia",
    logo: "⚫",
    models: [
      "Carnival", "EV6", "Forte", "K5", "Niro",
      "Seltos", "Soul", "Sportage", "Stinger",
      "Telluride",
    ],
    kind: "general",
    description: "Kia parts for the Telluride, Sportage, Forte, K5, Soul, Carnival and EV6, OEM or aftermarket, with fitment confirmed against your VIN in a personal quote.",
    intro: [
      "Kia models share platforms and engines with Hyundai: the Telluride with the Palisade, the Sportage with the Tucson, the K5 with the Sonata, the Forte with the Elantra and the EV6 with the Ioniq 5. Body, lighting and interior parts are brand-specific.",
      "The K5 replaced the Optima name, and the Niro is offered as a hybrid, a plug-in hybrid and an electric version, so the powertrain matters as much as the model. GT versions such as the K5 GT and Stinger GT use larger brakes than the standard models.",
    ],
    quoteTips: [
      "VIN",
      "Hybrid, plug-in hybrid, electric or gasoline",
      "Trim, including GT or GT-Line",
      "Front-wheel or all-wheel drive",
    ],
    faqs: [
      { q: "Does a Kia GT or GT-Line use different parts?", a: "GT models usually have larger brakes, sport suspension and different wheels, while GT-Line is mostly a styling package with its own bumpers, grille and trim. Name the trim in the request so the right version is quoted." },
      { q: "Are the Kia Telluride and Hyundai Palisade related?", a: "The two SUVs share a platform and much of their powertrain, but they have different bodies, interiors and lighting. Treat them as relatives rather than twins and confirm each part by VIN." },
    ],
    related: ["hyundai"],
    evModels: ["EV6"],
  },
  {
    name: "Mazda",
    slug: "mazda",
    logo: "⚪",
    models: [
      "CX-30", "CX-5", "CX-50", "CX-9", "CX-90",
      "Mazda2", "Mazda3", "Mazda6", "MX-5 Miata", "MX-30",
    ],
    kind: "general",
    description: "Mazda parts for the CX-5, CX-50, CX-30, CX-90, Mazda3 and MX-5 Miata, OEM or aftermarket, with fitment confirmed against your VIN in a quote.",
    intro: [
      "Mazda's model names can be confusing: the CX-5 and CX-50 are separate SUVs sold alongside each other, and the CX-90 replaced the CX-9 as the large three-row model. Most current models use Skyactiv engines, offered with and without a turbo.",
      "The MX-5 Miata comes as a soft-top roadster and as the RF with a retractable hardtop, which use different top and body parts. The MX-30 was sold in the US only as an electric model.",
    ],
    quoteTips: [
      "VIN",
      "Engine: for example 2.0L, 2.5L or 2.5L Turbo",
      "FWD or AWD",
      "For the MX-5 Miata: soft top or RF",
    ],
    faqs: [
      { q: "Do Mazda start-stop models need a special battery?", a: "Mazda models with the i-stop idle-stop system are built to use a battery type designed for frequent restarts. Fitting an ordinary battery can shorten its life and may stop the feature working, so tell us whether the car has i-stop." },
      { q: "What are the MX-5 Miata generation codes?", a: "The first four MX-5 generations are known as NA, NB, NC and ND, from oldest to newest. Many parts are specific to one generation, so the code or the VIN helps us quote the right part." },
    ],
    related: [],
    evModels: ["MX-30"],
  },
  {
    name: "Subaru",
    slug: "subaru",
    logo: "🔵",
    models: [
      "Ascent", "BRZ", "Crosstrek", "Forester",
      "Impreza", "Legacy", "Outback", "Solterra", "WRX",
    ],
    kind: "general",
    description: "Subaru parts for the Outback, Forester, Crosstrek, Impreza, Ascent and WRX, OEM or aftermarket, with fitment confirmed against your VIN in a personal quote.",
    intro: [
      "Every current Subaru except the BRZ has all-wheel drive, and that affects more than drivetrain parts: Subaru's owner's manuals call for all four tires to be closely matched in size and tread depth, so tire and wheel requests usually cover the full set.",
      "Subaru engines are horizontally opposed boxer engines, offered with and without a turbo; the WRX, the Ascent and Outback XT models are turbocharged. The BRZ was developed together with the Toyota GR86, and the Solterra with the Toyota bZ4X.",
    ],
    quoteTips: [
      "VIN",
      "Engine: for example 2.0L, 2.5L or turbo",
      "Trim, such as Wilderness, XT, Sport or Limited",
      "Tire size, if you need tires or wheels",
    ],
    faqs: [
      { q: "Why does Subaru care about tire sizes on all four wheels?", a: "Most Subarus have full-time all-wheel drive, and large differences in tire diameter between wheels can strain the drivetrain. Subaru's owner manuals advise keeping all four tires matched in size, type and wear, so many owners replace tires in sets." },
      { q: "Do different Subaru engines need different parts?", a: "Yes. Subaru has used several horizontally opposed engine families, and parts such as gaskets, timing components and sensors are specific to each one. Turbocharged versions add their own parts, so the VIN or engine code matters." },
      { q: "Are the Subaru BRZ and Toyota GR86 the same car?", a: "The two were developed together and share most of their engineering. Some parts are common, but each car has its own body styling and tuning details, so we confirm parts against the VIN of the car you have." },
    ],
    related: ["toyota"],
    evModels: ["Solterra"],
  },
  {
    name: "Volkswagen",
    slug: "volkswagen",
    logo: "🔵",
    models: [
      "Arteon", "Atlas", "Atlas Cross Sport", "Golf",
      "Golf GTI", "Golf R", "ID.4", "Jetta",
      "Passat", "Taos", "Tiguan",
    ],
    kind: "general",
    description: "Volkswagen parts for the Jetta, Golf GTI, Tiguan, Atlas, Passat and ID.4, OEM or aftermarket, with fitment confirmed against your VIN in a quote.",
    intro: [
      "Volkswagen and Audi share engines and platforms widely: the Golf, GTI, Jetta, Tiguan and Atlas use the same MQB architecture as the Audi A3 and Q3. Many VW models have turbocharged TSI engines, and some use the DSG dual-clutch transmission, which has its own fluid and filter service.",
      "Volkswagen records factory options as PR codes on a vehicle data label, usually in the spare-wheel well or the service booklet, and these codes identify parts such as brake size and suspension type. The ID.4 is fully electric.",
    ],
    quoteTips: [
      "VIN",
      "PR codes from the vehicle data label, if you can find it",
      "Engine (for example 1.5T or 2.0T) and transmission: automatic, DSG or manual",
      "Front-wheel drive or 4MOTION",
    ],
    faqs: [
      { q: "What are VW PR codes?", a: "Volkswagen records factory equipment with three-character PR codes printed on the vehicle data sticker. They identify details such as brake size and suspension type, which often decide whether one part or another fits. A photo of that sticker is very useful." },
      { q: "Does a VW with a DSG transmission need special fluid?", a: "Yes. Dual-clutch DSG transmissions use fluid made for that transmission type, and service intervals and filters differ from conventional automatics. Send the VIN so we match the fluid and parts to the exact gearbox." },
    ],
    related: ["audi"],
    evModels: ["ID.4"],
  },
  {
    name: "Audi",
    slug: "audi",
    logo: "⚪",
    models: [
      "A3", "A4", "A5", "A6", "A7", "A8",
      "e-tron", "e-tron GT", "Q3", "Q5",
      "Q7", "Q8", "R8", "S4", "TT",
    ],
    kind: "general",
    description: "Audi parts for the A4, A6, Q5, Q7, A3 and e-tron, OEM or aftermarket, matched to your VIN and factory options and confirmed in a personal quote.",
    intro: [
      "Audi parts often depend on factory options rather than the model alone. Brake size, suspension and lighting can change with the package, and Audi records them as PR codes on the vehicle data label in the spare-wheel well or service booklet.",
      "quattro all-wheel drive, the S and RS performance models and the electric e-tron models each use different drivetrain and brake parts. Many Audis share engines and platforms with Volkswagen, and the e-tron GT is closely related to the Porsche Taycan.",
    ],
    quoteTips: [
      "VIN",
      "PR codes, if available",
      "quattro or front-wheel drive, and S or RS model",
      "Engine, for example 2.0T or 3.0T",
    ],
    faqs: [
      { q: "Do Audi S and RS models need different parts?", a: "Usually. S and RS versions have bigger brakes, firmer or adaptive suspension, different cooling and their own engines. Even standard models can have several brake sizes, which Audi records in the PR codes on the data sticker." },
      { q: "Do Audi and Volkswagen share parts?", a: "Both brands belong to the Volkswagen Group and use shared platforms, engines and electronics across many models. Shared engineering does not make every part common, so we confirm each one against the Audi's VIN." },
    ],
    related: ["volkswagen"],
    evModels: ["e-tron", "e-tron GT"],
  },
  {
    name: "BMW",
    slug: "bmw",
    logo: "🔵",
    models: [
      "2 Series", "3 Series", "4 Series", "5 Series",
      "7 Series", "8 Series", "i4", "iX",
      "M2", "M3", "M4", "M5",
      "X1", "X3", "X5", "X7",
    ],
    kind: "general",
    description: "BMW parts for the 3 Series, 5 Series, X3, X5, M models and i4, OEM or aftermarket, matched to your VIN and chassis code and confirmed in a quote.",
    intro: [
      "BMW parts are identified by chassis code and production date rather than model year alone. The 3 Series, for example, has been sold as the E90, F30 and G20 generations, and parts can change during a generation, so the VIN is essential.",
      "xDrive all-wheel-drive models, M Sport packages and the M cars (M2, M3, M4 and M5) can use different brakes, suspension and cooling parts from standard models. The i4 and iX are fully electric.",
    ],
    quoteTips: [
      "VIN (BMW's parts system identifies the car from the last 7 characters)",
      "Chassis code if you know it, for example F30 or G20",
      "xDrive or rear-wheel drive, and whether it has the M Sport package",
      "Model designation, for example 330i, X5 xDrive40i or M340i",
    ],
    faqs: [
      { q: "Where do I find my BMW engine code?", a: "BMW engines have their own codes, such as N20 or B58, which usually are not readable from the VIN itself. Parts catalogs look a BMW up by the last seven characters of its VIN, so sending the full VIN is enough for us to identify the engine." },
      { q: "Does a new battery need to be registered on a BMW?", a: "Many BMW models need a new battery registered with a scan tool so the charging system adjusts to it, and some also need it coded if the battery type or capacity changes. Tell us the battery type fitted now so we quote the matching one." },
      { q: "Does my BMW have run-flat tires?", a: "Many BMWs leave the factory with run-flat tires and no spare wheel. Run-flat and standard tires behave differently, and mixing them is generally discouraged, so check the sidewall marking before ordering tires or wheels." },
    ],
    related: [],
    evModels: ["i4", "iX"],
  },
  {
    name: "Mercedes-Benz",
    slug: "mercedes-benz",
    logo: "⚪",
    models: [
      "A-Class", "C-Class", "CLA", "CLS",
      "E-Class", "EQS", "G-Class", "GLA",
      "GLC", "GLE", "GLS", "S-Class",
      "SL", "Sprinter",
    ],
    kind: "general",
    description: "Mercedes-Benz parts for the C-Class, E-Class, GLC, GLE, S-Class and Sprinter, OEM or aftermarket, matched to your VIN and confirmed in a personal quote.",
    intro: [
      "Mercedes-Benz identifies each generation by a chassis code, for example W205 and W206 for recent C-Class sedans, and parts often change between them even when the model name stays the same. AMG versions and 4MATIC all-wheel drive use their own brake, suspension and drivetrain parts.",
      "Many Mercedes models are available with air suspension (AIRMATIC) instead of steel springs, and the Sprinter van comes in several roof heights, wheelbases and drive types, with gas or diesel engines. The EQS is fully electric.",
    ],
    quoteTips: [
      "VIN",
      "Chassis code if you know it, for example W205",
      "4MATIC, AMG or standard model, and steel or air suspension",
      "For the Sprinter: roof height, wheelbase and engine",
    ],
    faqs: [
      { q: "What do Mercedes chassis codes like W205 mean?", a: "Mercedes-Benz identifies each model generation with a chassis code, such as W205 for one generation of the C-Class sedan. The letter changes for body styles like coupes and wagons. The code narrows down parts quickly, and the VIN confirms it." },
      { q: "Do 4MATIC and AMG models use different parts?", a: "Yes. 4MATIC all-wheel-drive versions use different axles, suspension and sometimes steering parts, and AMG models have their own brakes, engines and cooling. Tell us the full model name or send the VIN." },
    ],
    related: [],
    evModels: ["EQS"],
  },
  {
    name: "Lexus",
    slug: "lexus",
    logo: "⚪",
    models: [
      "ES", "GS", "GX", "IS", "LC",
      "LS", "LX", "NX", "RC", "RX",
      "RZ", "UX",
    ],
    kind: "general",
    description: "Lexus parts for the RX, ES, NX, IS, GX and LX, including hybrid models, OEM or aftermarket, with fitment confirmed against your VIN in a quote.",
    intro: [
      "Lexus model names show the powertrain: an \"h\" (as in RX 450h or ES 300h) marks a hybrid, which uses different engine, cooling and A/C parts from the gasoline version. The RZ is fully electric.",
      "Lexus models are built on Toyota engineering: the ES shares its platform with the Camry and Avalon, the LX with the Land Cruiser, and the GX with Toyota's body-on-frame SUVs. F Sport packages can change brakes, suspension and wheels.",
    ],
    quoteTips: [
      "VIN",
      "Full model designation, for example RX 350, RX 450h or ES 300h",
      "F Sport or standard trim",
      "Front-wheel, rear-wheel or all-wheel drive",
    ],
    faqs: [
      { q: "Do Lexus and Toyota share parts?", a: "Lexus is Toyota's luxury brand, and several Lexus models are built on Toyota platforms with related engines and hybrid systems. Interior, lighting, body and many electronic parts are Lexus-specific, so each part is checked against the VIN." },
      { q: "Does an F Sport trim change which parts fit?", a: "F Sport versions often add different wheels, brakes, suspension tuning and body trim. Mention F Sport in the request so standard-trim parts are not quoted in error." },
    ],
    related: ["toyota"],
    evModels: ["RZ"],
  },
  {
    name: "Acura",
    slug: "acura",
    logo: "⚪",
    models: [
      "ILX", "Integra", "MDX", "NSX",
      "RDX", "TL", "TLX", "TSX", "ZDX",
    ],
    kind: "general",
    description: "Acura parts for the MDX, RDX, TLX, Integra and older TL and TSX models, OEM or aftermarket, with fitment confirmed against your VIN in a quote.",
    intro: [
      "Acura is Honda's luxury brand, and many Acura models share engines and platforms with Hondas; the current Integra, for example, is closely related to the Civic. Type S models and SH-AWD (Super Handling All-Wheel Drive) versions use different brakes, suspension and drivetrain parts.",
      "Some names cover very different vehicles. The ZDX sold for the 2010 to 2013 model years was a gasoline crossover, while the later ZDX is an electric SUV, and the current Integra is a different car from the Integra sold until 2001, so the VIN or model year is essential.",
    ],
    quoteTips: [
      "VIN",
      "Model year and trim, including Type S or A-Spec",
      "SH-AWD or front-wheel drive",
      "Engine, for example 2.0T or 3.5L V6",
    ],
    faqs: [
      { q: "What does SH-AWD mean for parts?", a: "Super Handling All-Wheel Drive is Acura's torque-vectoring all-wheel-drive system, with its own rear drive unit and fluid. Models with SH-AWD use different drivetrain parts from front-wheel-drive versions, so say which one you have." },
      { q: "Do Acura Type S models use different parts?", a: "Yes. Type S models have more powerful engines, larger brakes and sport suspension compared with the standard versions of the same model. The trim name or the VIN tells us which parts apply." },
    ],
    related: ["honda"],
  },
  {
    name: "Infiniti",
    slug: "infiniti",
    logo: "⚫",
    models: [
      "G35", "G37", "Q50", "Q60",
      "Q70", "QX50", "QX55", "QX60",
      "QX70", "QX80",
    ],
    kind: "general",
    description: "Infiniti parts for the Q50, Q60, QX50, QX60, QX80 and older G35 and G37, OEM or aftermarket, with fitment confirmed against your VIN in a quote.",
    intro: [
      "Infiniti is Nissan's luxury brand. The QX80 is related to the Nissan Armada and the QX60 to the Pathfinder, and the G35, G37, Q50 and Q60 use Nissan V6 engines, so many mechanical parts have Nissan counterparts.",
      "Infiniti renamed its lineup for the 2014 model year, so many vehicles appear under two names; the QX56, for example, became the QX80. Tell us the badge on the vehicle as well as the VIN.",
    ],
    quoteTips: [
      "VIN",
      "Badge as shown on the vehicle (older or newer naming)",
      "Engine, for example 3.0t, 3.7L V6 or V8",
      "Rear-wheel or all-wheel drive",
    ],
    faqs: [
      { q: "Do Infiniti and Nissan share engines?", a: "Several Infiniti and Nissan models have used the same engine families, such as the VQ V6. Engine accessories, intake and exhaust parts can still differ by model, so we match parts to the Infiniti's own VIN." },
      { q: "Do Red Sport models need different parts?", a: "Red Sport versions of Infiniti models have higher-output engines, larger brakes and different suspension parts. Mention the trim when you ask for a quote." },
    ],
    related: ["nissan"],
  },
  {
    name: "Cadillac",
    slug: "cadillac",
    logo: "⚫",
    models: [
      "CT4", "CT5", "CT6", "Escalade",
      "Escalade ESV", "Lyriq", "SRX",
      "XT4", "XT5", "XT6",
    ],
    kind: "general",
    description: "Cadillac parts for the Escalade, Escalade ESV, XT4, XT5, XT6, CT4, CT5 and Lyriq, OEM or aftermarket, with fitment confirmed by VIN in a quote.",
    intro: [
      "The Escalade is built on the same full-size platform as the Chevrolet Tahoe and Suburban and the GMC Yukon, and the Escalade ESV is its long-wheelbase version. Many mechanical parts are shared, while lighting, trim and some suspension parts are Cadillac-specific.",
      "Some Cadillacs use Magnetic Ride Control or air suspension, which need different shocks or struts from conventional suspension. The Lyriq is fully electric, and the V-Series versions of the CT4 and CT5 use their own brakes and cooling parts.",
    ],
    quoteTips: [
      "VIN",
      "Trim, including V-Series or Sport",
      "Conventional, Magnetic Ride Control or air suspension",
      "Two-wheel or all-wheel drive",
    ],
    faqs: [
      { q: "Do Cadillacs with Magnetic Ride Control need special shocks?", a: "Yes. Magnetic Ride Control uses electronically controlled dampers with wiring connectors, and conventional shocks or struts will not replace them without a conversion. Check for wires at the top of the shocks or send the VIN." },
      { q: "Does the Escalade share parts with GM trucks?", a: "The Escalade is built on the same full-size platform as the Chevrolet Tahoe and GMC Yukon and shares many chassis and drivetrain parts with them. Lighting, body, interior and suspension features often differ, so we confirm each part by VIN." },
    ],
    related: ["chevrolet", "gmc", "buick"],
    evModels: ["Lyriq"],
  },
  {
    name: "Buick",
    slug: "buick",
    logo: "⚫",
    models: [
      "Enclave", "Encore", "Encore GX",
      "Envision", "Envista", "LaCrosse",
      "Regal", "Verano",
    ],
    kind: "general",
    description: "Buick parts for the Enclave, Encore, Encore GX, Envision, Envista and LaCrosse, OEM or aftermarket, with fitment confirmed against your VIN in a quote.",
    intro: [
      "Buick models share platforms with Chevrolet and GMC vehicles: the Enclave is related to the Chevrolet Traverse, and the Envista to the Chevrolet Trax. Engines and many chassis parts are shared, while body and lighting parts are Buick-specific.",
      "The Encore and the Encore GX are different vehicles despite their similar names, and older sedans such as the LaCrosse, Regal and Verano are no longer built, so the VIN helps identify the right generation.",
    ],
    quoteTips: [
      "VIN",
      "Exact model name, for example Encore or Encore GX",
      "Trim, such as Preferred, Essence, Sport Touring or Avenir",
      "Front-wheel or all-wheel drive",
    ],
    faqs: [
      { q: "Do Buick models share parts with Chevrolet and GMC?", a: "Buick is a General Motors brand, and most of its SUVs share platforms and powertrains with Chevrolet or GMC models. Body, lighting and interior parts are usually Buick-specific, so we confirm the exact part with the VIN." },
      { q: "Where can I find the factory options on my Buick?", a: "Like other GM vehicles, Buicks carry a Service Parts Identification label listing three-character option codes, often in the glove box or on the spare tire cover. Those codes help pick the right brakes, suspension and electrical parts." },
    ],
    related: ["chevrolet", "gmc", "cadillac"],
  },
  {
    name: "Lincoln",
    slug: "lincoln",
    logo: "⚫",
    models: [
      "Aviator", "Blackwood", "Continental",
      "Corsair", "MKC", "MKT", "MKX",
      "MKZ", "Navigator", "Nautilus",
    ],
    kind: "general",
    description: "Lincoln parts for the Navigator, Aviator, Nautilus, Corsair and older MK models, OEM or aftermarket, with fitment confirmed against your VIN in a quote.",
    intro: [
      "Lincoln models are built on Ford platforms: the Navigator with the Expedition, the Aviator with the Explorer and the Corsair with the Escape. Mechanical parts are often related, while lighting, trim and some suspension parts are Lincoln-specific.",
      "Lincoln replaced its MK names with words: the MKX became the Nautilus and the MKC became the Corsair. The Continental and MKZ sedans and the MKT crossover are no longer built, and the Blackwood was a short-lived luxury pickup based on the Ford F-150 SuperCrew.",
    ],
    quoteTips: [
      "VIN",
      "Badge name, for example MKX or Nautilus",
      "Engine and drive type",
      "For the Navigator: standard or L (long wheelbase)",
    ],
    faqs: [
      { q: "Do Lincoln models share parts with Ford?", a: "Lincoln is Ford's luxury brand, and models such as the Navigator and Aviator are built on platforms shared with Ford SUVs. Many mechanical parts are related, while body, lighting and interior parts are Lincoln's own." },
      { q: "Are Motorcraft parts used on Lincolns?", a: "Yes. Motorcraft is the parts brand Ford uses for both its Ford and Lincoln vehicles. We can quote Motorcraft parts or aftermarket alternatives and confirm each against the Lincoln's VIN." },
    ],
    related: ["ford"],
  },
  {
    name: "Mitsubishi",
    slug: "mitsubishi",
    logo: "🔴",
    models: [
      "Eclipse Cross", "Galant", "Lancer",
      "Mirage", "Outlander", "Outlander PHEV",
      "Outlander Sport", "Raider",
    ],
    kind: "general",
    description: "Mitsubishi parts for the Outlander, Outlander PHEV, Outlander Sport, Eclipse Cross, Mirage and Lancer, OEM or aftermarket, with fitment confirmed by VIN.",
    intro: [
      "The Outlander, the Outlander Sport and the Outlander PHEV plug-in hybrid are different vehicles with different parts. The current Outlander generation shares its platform with the Nissan Rogue, and the PHEV adds electric motors and a high-voltage battery.",
      "Older Mitsubishi models such as the Lancer, Galant and Raider pickup are no longer sold new; the Raider was based on the Dodge Dakota. Many Mitsubishis use a CVT automatic, which needs the fluid Mitsubishi specifies.",
    ],
    quoteTips: [
      "VIN",
      "Exact model: Outlander, Outlander Sport or Outlander PHEV",
      "Engine and transmission (CVT or manual)",
      "Front-wheel or all-wheel drive",
    ],
    faqs: [
      { q: "Does the Outlander PHEV need different parts?", a: "Yes. The plug-in hybrid Outlander has electric drive motors, a high-voltage battery and different brake and cooling components from the gas-only version. Say whether it is a PHEV or send the VIN." },
      { q: "Is the newer Mitsubishi Outlander related to the Nissan Rogue?", a: "The latest Outlander shares its platform and some mechanical parts with the Nissan Rogue through the Renault-Nissan-Mitsubishi alliance. It still has its own body, interior and many specific parts, so we check each part by VIN." },
    ],
    related: ["nissan", "dodge"],
  },
  {
    name: "Volvo",
    slug: "volvo",
    logo: "🔵",
    models: [
      "C40", "EX30", "EX90", "S60",
      "S90", "V60", "V90", "XC40",
      "XC60", "XC90",
    ],
    kind: "general",
    description: "Volvo parts for the XC90, XC60, XC40, S60, S90 and V60, including Recharge plug-in models, OEM or aftermarket, with fitment confirmed by VIN in a quote.",
    intro: [
      "Volvo's larger models, the XC90, XC60, S60, S90, V60 and V90, share one platform, and the XC40 and C40 use a smaller one. Recharge plug-in hybrid versions (T8) add an electric motor and a high-voltage battery to the gasoline engine.",
      "Volvo's driver-assistance cameras and radar are calibrated to the vehicle, so windshield, bumper and grille repairs may need recalibration afterward. The C40, EX30 and EX90 are fully electric.",
    ],
    quoteTips: [
      "VIN",
      "Engine designation, for example T5, T6, B5 or T8 Recharge",
      "Front-wheel or all-wheel drive",
      "Trim, for example Core, Plus or Ultimate, or Momentum, Inscription or R-Design on older models",
    ],
    faqs: [
      { q: "Do Volvo plug-in hybrid and electric models need different parts?", a: "Volvo's plug-in hybrid and fully electric models use different brake, cooling and electrical parts from mild-hybrid or gas versions, so tell us the powertrain or send the VIN." },
      { q: "Why does a Volvo part depend on the VIN?", a: "Volvo often changes parts mid-model-year and across market versions, and its parts catalog is organized by chassis and VIN range. Sending the full VIN is the quickest way to land on the right part." },
    ],
    related: [],
    evModels: ["C40", "EX30", "EX90"],
  },
  {
    name: "Tesla",
    slug: "tesla",
    logo: "⚡",
    models: [
      "Cybertruck", "Model 3", "Model S",
      "Model X", "Model Y", "Roadster",
    ],
    kind: "ev",
    description: "Tesla parts for the Model 3, Model Y, Model S, Model X and Cybertruck: brakes, suspension, wheels, A/C and body parts, confirmed against your VIN in a quote.",
    intro: [
      "Teslas are fully electric, so they have no engine oil, spark plugs, exhaust or fuel system. Typical replacement parts are brakes, suspension, tires and wheels, A/C components, lighting and body parts, plus the separate low-voltage battery that powers the accessories.",
      "Tesla changes parts during production, so two cars of the same model year can differ, and the VIN identifies the exact build. Many Model S and Model X cars have air suspension, and the Cybertruck uses a 48-volt low-voltage system. Work on the high-voltage battery and drive units should be left to trained technicians.",
    ],
    quoteTips: [
      "VIN",
      "Model and trim, for example Long Range, Performance or Plaid",
      "For the Model S and Model X: air or coil suspension",
      "Wheel size, if you need wheels, tires or brake parts",
    ],
    faqs: [
      { q: "Which parts does a Tesla still need?", a: "A Tesla has no engine oil, spark plugs or exhaust, but it still uses brakes, suspension, steering parts, wheel bearings, cabin filters, wipers, tires and a low-voltage battery. Regenerative braking means pads often last a long time, while tires and suspension parts wear like on any heavy vehicle." },
      { q: "Is the low-voltage battery the same on every Tesla?", a: "No. Tesla has used different low-voltage battery types across models and production years, separate from the large high-voltage pack. Send the VIN so we identify which one your car uses." },
      { q: "Can you source parts for the high-voltage system?", a: "High-voltage battery and drive unit work should be done by Tesla or a qualified EV specialist with the right training and equipment. We focus on the chassis, brake, suspension, body and maintenance parts that general repair shops and owners replace." },
    ],
    related: [],
    evModels: ["Cybertruck", "Model 3", "Model S", "Model X", "Model Y", "Roadster"],
  },
];

/** Lookup make by slug (e.g. "mercedes-benz") */
export const MAKES_BY_SLUG: Record<string, MakeData> = Object.fromEntries(
  MAKES.map((m) => [m.slug, m])
);

/** All available make slugs */
export const MAKE_SLUGS: string[] = MAKES.map((m) => m.slug);

// ── Category and guide recommendations by make kind ──────────────────────────────

/** Categories listed first on a make page, by kind (exact category names from lib/catalog.ts). */
export const RECOMMENDED_CATEGORIES: Record<MakeKind, string[]> = {
  truck: ["Towing & Hauling", "Suspension", "Drivetrain", "Brakes", "Tires & Wheels", "Electrical"],
  ev: ["Brakes", "Suspension", "Tires & Wheels", "Electrical", "Climate Control", "Body Parts"],
  general: ["Brakes", "Suspension", "Engine", "Cooling", "Electrical", "Filters & Maintenance"],
};

/** Heading for the recommended categories, by kind. */
export const RECOMMENDED_HEADING: Record<MakeKind, (make: string) => string> = {
  truck: (make) => `Categories for ${make} trucks and SUVs`,
  ev: (make) => `Categories for your electric ${make}`,
  general: (make) => `Common repair categories for ${make} vehicles`,
};

/** Engine-only categories, not shown on all-electric make pages. */
export const ICE_ONLY_CATEGORIES: string[] = ["Engine", "Ignition", "Exhaust", "Fuel System", "Filters & Maintenance", "Performance"];

/** Engine-only part-type landing pages (slugs from lib/part-type-content.ts), not shown on all-electric make pages. */
export const ICE_ONLY_PART_TYPES: string[] = ["alternators", "starters", "thermostats"];
