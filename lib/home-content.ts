// Homepage copy, kept in one place so every customer-facing claim can be reviewed.
//
// Only statements supported by how RockAutoTec actually works today are used here:
// quotes are individual and itemized, specialists review vehicle details, payment is
// arranged by staff (never card numbers online) and orders are confirmed only after
// payment is verified. Unconfirmed claims from the design mockups (guarantees,
// expedited or freight shipping, inventory, prices, product-range promises) are
// deliberately omitted until the business confirms them.

export const HERO = {
  eyebrow: "OEM & aftermarket parts sourcing",
  titleTop: "Precision performance.",
  titleAccent: "Real parts.",
  subline: "For trucks, cars, SUVs, luxury & performance vehicles.",
  intro:
    "Tell us the part and your vehicle. A RockAutoTec parts specialist checks fitment and sends you an itemized quotation before you pay.",
  facts: [
    { title: "Fitment checked", text: "against your VIN or vehicle details" },
    { title: "Itemized quote", text: "part, shipping and tax before you pay" },
    { title: "No card data online", text: "payment arranged with our team" },
  ],
  image: {
    src: "/images/workshop-hero.webp",
    alt: "Mechanic moving an engine on a stand in a working auto repair shop",
    caption: "Real parts · real workshops",
  },
} as const;

export interface Division {
  tag: string;
  title: string;
  text: string;
  chips: string[];
  image: string;
  alt: string;
  /** Pre-fills the quote form's "part" field. */
  quotePart: string;
  /** Existing catalog page for browsing, when there is one. */
  href?: string;
}

export const DIVISIONS: Division[] = [
  {
    tag: "Brake systems",
    title: "Brake Pads, Rotors & Calipers",
    text: "Brake components for daily drivers, trucks and performance vehicles, matched to your vehicle before you order.",
    chips: ["Pads & rotors", "Calipers & hardware"],
    image: "/images/brake-rotor-workshop.webp",
    alt: "Drilled brake rotor on a wheel hub in a service workshop",
    quotePart: "Brake parts",
    href: "/category/brakes",
  },
  {
    tag: "Engines & drivetrain",
    title: "Engine & Drivetrain Components",
    text: "Engine, transmission and drivetrain parts sourced by part number or VIN, with fitment confirmed by a specialist.",
    chips: ["Engine parts", "Drivetrain"],
    image: "/images/engine-on-stand.webp",
    alt: "Engine mounted on an engine stand in a repair shop",
    quotePart: "Engine / drivetrain part",
    href: "/category/engine",
  },
  {
    tag: "Suspension & steering",
    title: "Suspension & Steering Parts",
    text: "Struts, shocks, springs and steering components, matched to your vehicle and quoted with fitment confirmed.",
    chips: ["Struts & shocks", "Steering"],
    image: "/images/suspension-strut-workshop.webp",
    alt: "Strut and coil spring on a spring compressor in a workshop",
    quotePart: "Suspension / steering part",
    href: "/category/suspension",
  },
  {
    tag: "Classic & muscle",
    title: "Classic & Vintage Parts",
    text: "Restoration and replacement parts for classic American muscle cars and vintage vehicles.",
    chips: ["Restoration", "Vintage models"],
    image: "/images/classic-camaro.webp",
    alt: "Blue classic muscle car with its hood open",
    quotePart: "Classic / muscle car part",
  },
];

export const TRUST_CARDS = [
  {
    icon: "scan",
    title: "VIN & fitment check",
    text: "Send your VIN or vehicle details and a specialist confirms the part fits before you're quoted.",
  },
  {
    icon: "quote",
    title: "Itemized quotation",
    text: "Part, shipping and tax itemized in a private quote link. Nothing is charged until you accept and our team arranges payment.",
  },
  {
    icon: "phone",
    title: "Parts specialists by phone",
    text: "Talk the part through with a real person — calling is the fastest way to a price.",
  },
] as const;

export const FEATURES = {
  luxury: {
    tag: "Luxury & exotic",
    title: "Luxury & Exotic Vehicles",
    text: "European and exotic models often need the exact OEM part number. Send your VIN or the number you have, and we'll check fitment and sourcing options before we quote.",
    note: "Availability varies by part and vehicle and is confirmed in your quotation.",
    image: "/images/exotic-supercar.webp",
    alt: "Rear view of a red and black exotic sports car",
    caption: "European · exotic · performance",
    quotePart: "Luxury / exotic vehicle part",
  },
  classic: {
    tag: "Classic muscle & restoration",
    title: "Classic Muscle & Restoration",
    text: "Restoration and replacement parts for classic American muscle cars and vintage vehicles. Tell us the year, model and what you're restoring, and we'll confirm what can be sourced.",
    note: "Include photos or casting numbers in your request if you have them.",
    image: "/images/classic-car-on-lift.webp",
    alt: "Vintage car raised on a two-post lift in a repair shop",
    caption: "Classic · muscle · vintage",
    quotePart: "Classic / muscle car part",
  },
} as const;

export const NEXT_STEPS = [
  "A specialist reviews your request and vehicle details.",
  "We confirm fitment and availability with our suppliers.",
  "You receive a private quote link with part, shipping and tax itemized.",
  "Accept online; our team arranges payment, then your order ships with tracking.",
];

export const SOURCING_PANEL = {
  eyebrow: "How we source",
  title: "Authentic Parts Sourcing",
  text: "We source OEM and aftermarket parts through supplier and distributor channels. Every request is checked against your vehicle details, and the exact part and brand are stated in your quotation before you pay.",
  trademarkNote:
    "Vehicle and parts brand names are trademarks of their owners and are used only to identify the vehicles and parts we can source. RockAutoTec is not affiliated with or endorsed by these manufacturers.",
};
