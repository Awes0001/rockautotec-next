// Homepage copy, kept in one place so every customer-facing claim can be reviewed.
//
// Only statements supported by how Elite Enterprizes actually works today are used here:
// quotes are individual and itemized, specialists review vehicle details, payment is
// arranged by staff (never card numbers online) and orders are confirmed only after
// payment is verified. Unconfirmed claims from the design mockups (guarantees,
// expedited or freight shipping, inventory, prices, product-range promises) are
// deliberately omitted until the business confirms them.

export const HERO = {
  /** Rendered as the homepage <h1>. */
  eyebrow: "OEM & aftermarket auto parts, matched to your vehicle",
  titleTop: "Precision performance.",
  titleAccent: "Real parts.",
  subline: "For trucks, cars, SUVs, luxury & performance vehicles.",
  intro:
    "Tell us the part and your vehicle. An Elite Enterprizes parts specialist checks fitment and sends you an itemized quotation before you pay.",
  facts: [
    { title: "Fitment checked", text: "against your VIN or vehicle details" },
    { title: "Itemized quote", text: "part, shipping and tax before you pay" },
    { title: "No card data online", text: "payment arranged with our team" },
  ],
} as const;

/**
 * Cinematic hero slideshow — real photographs (Unsplash License; sources in lib/image-credits.ts and
 * on /credits). Vehicles are examples of what we source parts for; no manufacturer affiliation or
 * endorsement is implied. `position` is the CSS object-position that keeps the vehicle in view.
 */
export interface HeroSlide {
  src: string;
  alt: string;
  /** Short label shown on the slide. */
  label: string;
  /** Pre-fills the quote form's "part" field for this vehicle type. */
  quotePart: string;
  position: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    src: "/images/hero/hero-truck-f150.webp",
    alt: "Blue full-size pickup truck parked on a mountain road at sunset",
    label: "Trucks & fleet",
    quotePart: "Truck part",
    position: "70% 55%",
  },
  {
    src: "/images/hero/hero-performance-911.webp",
    alt: "Silver sports car parked in front of snow-covered alpine mountains",
    label: "Sports & performance",
    quotePart: "Performance part",
    position: "50% 70%",
  },
  {
    src: "/images/hero/hero-luxury-amg.webp",
    alt: "Red luxury sports coupe on a forest road in warm evening light",
    label: "Luxury & exotic",
    quotePart: "Luxury / exotic vehicle part",
    position: "78% 70%",
  },
  {
    src: "/images/hero/hero-classic-nova.webp",
    alt: "Cream 1960s classic coupe on a desert road below red rock mountains",
    label: "Classic & antique",
    quotePart: "Classic / antique car part",
    position: "70% 75%",
  },
  {
    src: "/images/hero/hero-muscle-mustang.webp",
    alt: "Dark blue classic muscle car driving along a winding road",
    label: "American muscle",
    quotePart: "Muscle car part",
    position: "45% 60%",
  },
];

/** Verified service points shown on the hero (no unconfirmed claims). */
export const HERO_RAIL = [
  { icon: "scan", title: "Fitment checked", text: "VIN or vehicle details" },
  { icon: "quote", title: "Itemized quotes", text: "Approve before you pay" },
  { icon: "phone", title: "Parts specialists", text: "Talk to a real person" },
  { icon: "truck", title: "Ships direct", text: "Tracking by email" },
] as const;

/**
 * Makes in the sliding "Shop by popular make" strip — everyday, luxury, performance, classic and
 * antique. `logo` = a vetted logo file (see MAKE_LOGO_CREDITS); without one a clean wordmark is used.
 */
export interface ShowcaseMake { name: string; slug: string; logo?: boolean }
export const SHOWCASE_MAKES: ShowcaseMake[] = [
  { name: "Ford", slug: "ford", logo: true },
  { name: "Chevrolet", slug: "chevrolet", logo: true },
  { name: "Toyota", slug: "toyota" },
  { name: "Honda", slug: "honda" },
  { name: "Nissan", slug: "nissan", logo: true },
  { name: "GMC", slug: "gmc", logo: true },
  { name: "Jeep", slug: "jeep", logo: true },
  { name: "Ram", slug: "ram" },
  { name: "Dodge", slug: "dodge" },
  { name: "BMW", slug: "bmw", logo: true },
  { name: "Mercedes-Benz", slug: "mercedes-benz", logo: true },
  { name: "Audi", slug: "audi", logo: true },
  { name: "Porsche", slug: "porsche" },
  { name: "Ferrari", slug: "ferrari" },
  { name: "Lamborghini", slug: "lamborghini", logo: true },
  { name: "Maserati", slug: "maserati", logo: true },
  { name: "Cadillac", slug: "cadillac", logo: true },
  { name: "Lincoln", slug: "lincoln", logo: true },
  { name: "Buick", slug: "buick", logo: true },
  { name: "Lexus", slug: "lexus", logo: true },
  { name: "Acura", slug: "acura", logo: true },
  { name: "Infiniti", slug: "infiniti", logo: true },
  { name: "Land Rover", slug: "land-rover", logo: true },
  { name: "Jaguar", slug: "jaguar", logo: true },
  { name: "Volvo", slug: "volvo", logo: true },
  { name: "Volkswagen", slug: "volkswagen", logo: true },
  { name: "Subaru", slug: "subaru", logo: true },
  { name: "Mazda", slug: "mazda", logo: true },
  { name: "Hyundai", slug: "hyundai", logo: true },
  { name: "Kia", slug: "kia", logo: true },
  { name: "Mitsubishi", slug: "mitsubishi", logo: true },
  { name: "Chrysler", slug: "chrysler", logo: true },
  { name: "Rolls-Royce", slug: "rolls-royce", logo: true },
  { name: "Bentley", slug: "bentley" },
  { name: "Tesla", slug: "tesla" },
  { name: "Pontiac", slug: "pontiac", logo: true },
  { name: "Oldsmobile", slug: "oldsmobile", logo: true },
  { name: "Plymouth", slug: "plymouth" },
  { name: "Studebaker", slug: "studebaker", logo: true },
  { name: "Packard", slug: "packard" },
  { name: "AMC", slug: "amc" },
];

/**
 * "Shop by vehicle make" photo carousel — every make has a real photo in public/images/vehicles
 * (Wikimedia Commons quality images; credits in lib/image-credits.ts). Ordered to mix segments.
 */
export const VEHICLE_MAKES: { name: string; slug: string; segment: string }[] = [
  { name: "Ford", slug: "ford", segment: "American" },
  { name: "Chevrolet", slug: "chevrolet", segment: "American" },
  { name: "Porsche", slug: "porsche", segment: "Performance" },
  { name: "Toyota", slug: "toyota", segment: "Japanese" },
  { name: "Mercedes-Benz", slug: "mercedes-benz", segment: "Luxury" },
  { name: "Dodge", slug: "dodge", segment: "Muscle" },
  { name: "Ferrari", slug: "ferrari", segment: "Exotic" },
  { name: "GMC", slug: "gmc", segment: "Truck" },
  { name: "Honda", slug: "honda", segment: "Japanese" },
  { name: "BMW", slug: "bmw", segment: "European" },
  { name: "Jeep", slug: "jeep", segment: "4×4" },
  { name: "Lamborghini", slug: "lamborghini", segment: "Exotic" },
  { name: "Ram", slug: "ram", segment: "Truck" },
  { name: "Cadillac", slug: "cadillac", segment: "Classic" },
  { name: "Nissan", slug: "nissan", segment: "Japanese" },
  { name: "Audi", slug: "audi", segment: "European" },
  { name: "Pontiac", slug: "pontiac", segment: "Classic muscle" },
  { name: "Lexus", slug: "lexus", segment: "Luxury" },
  { name: "Jaguar", slug: "jaguar", segment: "Luxury" },
  { name: "Buick", slug: "buick", segment: "Classic" },
  { name: "Subaru", slug: "subaru", segment: "Japanese" },
  { name: "Land Rover", slug: "land-rover", segment: "4×4" },
  { name: "Plymouth", slug: "plymouth", segment: "Classic muscle" },
  { name: "Volkswagen", slug: "volkswagen", segment: "European" },
  { name: "Maserati", slug: "maserati", segment: "Luxury" },
  { name: "Mazda", slug: "mazda", segment: "Japanese" },
  { name: "Oldsmobile", slug: "oldsmobile", segment: "Classic muscle" },
  { name: "Volvo", slug: "volvo", segment: "Classic" },
  { name: "Hyundai", slug: "hyundai", segment: "Everyday" },
  { name: "Kia", slug: "kia", segment: "Everyday" },
  { name: "Chrysler", slug: "chrysler", segment: "Classic" },
  { name: "Lincoln", slug: "lincoln", segment: "Antique" },
  { name: "Acura", slug: "acura", segment: "Performance" },
  { name: "Infiniti", slug: "infiniti", segment: "Luxury" },
  { name: "Mitsubishi", slug: "mitsubishi", segment: "Performance" },
  { name: "Tesla", slug: "tesla", segment: "Electric" },
];

/** Homepage feature banners (Reference 1: luxury · classic · hard-to-find). */
export const BANNERS = [
  {
    eyebrow: "Luxury · exotic · performance",
    title: "Luxury & Performance Parts",
    text: "OEM & aftermarket parts for European, exotic and high-performance vehicles — matched by part number or VIN before you pay.",
    cta: "Shop performance parts",
    href: "/category/performance",
    image: "/images/hero/banner-luxury.webp",
    alt: "Orange exotic sports car on a city street",
  },
  {
    eyebrow: "American muscle",
    title: "Muscle Car Parts",
    text: "Engine, drivetrain, brake and body parts for classic and modern American muscle.",
    cta: "Request muscle parts",
    quotePart: "Muscle car part",
    image: "/images/vehicles/showcase-muscle.webp",
    alt: "Teal 1969 American muscle car on a road",
  },
  {
    eyebrow: "Classic & antique",
    title: "Classic & Antique Car Parts",
    text: "Restoration and replacement parts for vintage and antique vehicles — send casting numbers or photos.",
    cta: "Find classic parts",
    quotePart: "Classic / antique car part",
    image: "/images/vehicles/showcase-antique.webp",
    alt: "1941 Buick antique car parked outdoors",
  },
] as const;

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
    "Vehicle and parts brand names are trademarks of their owners and are used only to identify the vehicles and parts we can source. Elite Enterprizes is not affiliated with or endorsed by these manufacturers.",
};
