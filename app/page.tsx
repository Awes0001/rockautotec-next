import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight, BadgeCheck, Building2, ClipboardCheck, CreditCard, FileText, Lock, Phone,
  ScanLine, ShieldCheck, Truck, Wrench,
} from "lucide-react";
import { CATEGORIES, CATEGORY_ICON_NAMES, CATEGORY_SLUGS, BRANDS, brandSlug, getProductsByCategory } from "@/lib/catalog";
import { CATEGORY_IMAGES, FEATURED_CATEGORIES } from "@/lib/category-images";
import { MAKES } from "@/lib/makes";
import { BUSINESS } from "@/lib/business";
import { quoteHref } from "@/lib/quote";
import PartIcon from "@/components/part-icon";
import VehicleLookup from "@/components/vehicle-lookup";
import AvailabilityRequest from "@/components/availability-request";

const DIVISIONS = [
  {
    title: "Luxury & Exotic",
    text: "Hard-to-find OEM components for European and exotic vehicles, sourced by part number and VIN.",
    image: "/images/exotic-supercar.webp",
    alt: "Rear view of a red and black exotic sports car",
    part: "Luxury / exotic vehicle part",
  },
  {
    title: "Classic & Muscle",
    text: "Restoration and replacement parts for classic American muscle cars and vintage vehicles.",
    image: "/images/classic-mustang.webp",
    alt: "Orange classic Mustang convertible",
    part: "Classic / muscle car part",
  },
  {
    title: "Performance Upgrades",
    text: "Turbo, intake, exhaust and suspension components with fitment confirmed before you buy.",
    image: "/images/engine-turbo.webp",
    alt: "Turbocharged engine bay",
    part: "Performance part",
  },
];

const STEPS = [
  { icon: FileText, title: "Request", text: "Call us or send the part and vehicle details — VIN recommended." },
  { icon: ScanLine, title: "Verify fitment", text: "A specialist checks fitment and supplier availability for your exact vehicle." },
  { icon: ClipboardCheck, title: "Review your quote", text: "You receive a private quote link with part, shipping, tax and total itemized." },
  { icon: Truck, title: "Pay & ship", text: "Accept online, pay securely with our team, and get tracking when it ships." },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-ink">
        <Image
          src="/images/hero-performance-garage.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="-z-10 object-cover object-center opacity-70"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black via-black/80 to-black/20" />
        <div className="container-site grid gap-10 py-14 sm:py-20 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-6">
            <p className="inline-flex items-center gap-2 rounded bg-brand-600 px-3 py-1 text-xs font-bold uppercase tracking-widest text-white">
              <Wrench className="h-3.5 w-3.5" /> OEM &amp; aftermarket sourcing
            </p>
            <h1 className="h-display mt-5 text-5xl text-white sm:text-6xl lg:text-7xl">
              Precision performance.
              <br />
              <span className="text-brand-500">Real parts.</span>
            </h1>
            <p className="mt-5 max-w-lg text-base text-zinc-300 sm:text-lg">
              Engines, transmissions, brakes, suspension and more for mechanics, repair shops, fleets and vehicle
              owners. Every part is checked for fitment and quoted individually.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={BUSINESS.phoneTel} className="btn-red !px-6 !py-4">
                <Phone className="h-4 w-4" /> Call {BUSINESS.phoneDisplay}
              </a>
              <Link href={quoteHref({ name: "" })} className="btn-ghost-light !px-6 !py-4">
                Request a Quote <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <ul className="mt-8 grid max-w-lg grid-cols-1 gap-3 text-sm text-zinc-200 sm:grid-cols-3">
              <li className="flex items-center gap-2"><BadgeCheck className="h-4 w-4 text-brand-500" /> VIN-checked fitment</li>
              <li className="flex items-center gap-2"><FileText className="h-4 w-4 text-brand-500" /> Itemized quotes</li>
              <li className="flex items-center gap-2"><Phone className="h-4 w-4 text-brand-500" /> Real specialists</li>
            </ul>
          </div>
          <div className="lg:col-span-6 lg:pl-6">
            <p className="mb-3 font-display text-lg font-bold uppercase tracking-wide text-white">
              Find the right part for your vehicle
            </p>
            <VehicleLookup />
          </div>
        </div>
      </section>

      {/* Category grid */}
      <section className="py-16">
        <div className="container-site">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow">Shop by</p>
              <h2 className="h-display mt-1 text-4xl text-zinc-900">Parts category</h2>
            </div>
            <Link href="/parts" className="flex items-center gap-1 text-sm font-bold uppercase tracking-wide text-brand-700 hover:text-brand-800">
              All {CATEGORIES.length} categories <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {FEATURED_CATEGORIES.map((cat) => (
              <Link
                key={cat}
                href={`/category/${CATEGORY_SLUGS[cat]}`}
                className="group relative aspect-[4/3] overflow-hidden rounded-lg bg-ink"
              >
                <Image
                  src={CATEGORY_IMAGES[cat]!}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  className="object-cover opacity-80 transition duration-500 group-hover:scale-105 group-hover:opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <h3 className="font-display text-xl font-bold uppercase text-white sm:text-2xl">{cat}</h3>
                  <p className="mt-0.5 flex items-center gap-1 text-xs font-semibold text-zinc-300 group-hover:text-white">
                    {new Set(getProductsByCategory(cat).map((p) => p.partType)).size} part types <ArrowRight className="h-3 w-3" />
                  </p>
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            {CATEGORIES.filter((c) => !FEATURED_CATEGORIES.includes(c)).map((cat) => (
              <Link
                key={cat}
                href={`/category/${CATEGORY_SLUGS[cat]}`}
                className="flex items-center gap-2 rounded-full border border-zinc-200 bg-white py-1.5 pl-1.5 pr-4 text-sm font-semibold text-zinc-800 hover:border-brand-600 hover:text-brand-700"
              >
                <PartIcon category={cat} iconName={CATEGORY_ICON_NAMES[cat]} className="h-7 w-7 rounded-full" iconClassName="h-3.5 w-3.5" />
                {cat}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Specialized sourcing divisions */}
      <section className="bg-zinc-100 py-16">
        <div className="container-site">
          <p className="eyebrow">Specialized sourcing</p>
          <h2 className="h-display mt-1 text-4xl text-zinc-900">Beyond the everyday parts counter</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {DIVISIONS.map((d) => (
              <article key={d.title} className="card overflow-hidden">
                <div className="relative aspect-[16/10]">
                  <Image src={d.image} alt={d.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
                </div>
                <div className="p-5">
                  <h3 className="font-display text-2xl font-bold uppercase text-zinc-900">{d.title}</h3>
                  <p className="mt-2 text-sm text-zinc-600">{d.text}</p>
                  <Link href={quoteHref({ name: d.part })} className="mt-4 inline-flex items-center gap-1 text-sm font-bold uppercase tracking-wide text-brand-700">
                    Request this part <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            <div className="flex flex-col justify-between gap-4 rounded-lg bg-ink p-6 text-white sm:flex-row sm:items-center">
              <div className="flex gap-4">
                <Building2 className="h-8 w-8 shrink-0 text-brand-500" />
                <div>
                  <h3 className="font-display text-2xl font-bold uppercase">Fleet &amp; commercial</h3>
                  <p className="mt-1 text-sm text-zinc-400">Repeat sourcing for shops, dealers and fleet operators.</p>
                </div>
              </div>
              <Link href="/fleet" className="btn-red shrink-0">Fleet sourcing</Link>
            </div>
            <div className="flex flex-col justify-between gap-4 rounded-lg border-2 border-brand-600 bg-white p-6 sm:flex-row sm:items-center">
              <div className="flex gap-4">
                <ScanLine className="h-8 w-8 shrink-0 text-brand-600" />
                <div>
                  <h3 className="font-display text-2xl font-bold uppercase text-zinc-900">Not sure what fits?</h3>
                  <p className="mt-1 text-sm text-zinc-600">Send your VIN and we&apos;ll identify the correct part.</p>
                </div>
              </div>
              <Link href="/fitment" className="btn-dark shrink-0">Fitment help</Link>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16">
        <div className="container-site">
          <p className="eyebrow text-center">How it works</p>
          <h2 className="h-display mt-1 text-center text-4xl text-zinc-900">From request to delivery</h2>
          <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map(({ icon: Icon, title, text }, i) => (
              <li key={title} className="relative rounded-lg border border-zinc-200 p-6">
                <span className="absolute right-5 top-4 font-display text-5xl font-extrabold text-zinc-100">{i + 1}</span>
                <Icon className="relative h-8 w-8 text-brand-600" />
                <h3 className="relative mt-4 font-display text-xl font-bold uppercase text-zinc-900">{title}</h3>
                <p className="relative mt-2 text-sm text-zinc-600">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <AvailabilityRequest />

      {/* Shop by make */}
      <section className="py-16">
        <div className="container-site">
          <p className="eyebrow">Shop by</p>
          <h2 className="h-display mt-1 text-4xl text-zinc-900">Vehicle make</h2>
          <div className="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-6">
            {MAKES.map((m) => (
              <Link
                key={m.slug}
                href={`/make/${m.slug}`}
                className="rounded-md border border-zinc-200 px-4 py-3 text-center text-sm font-bold text-zinc-800 transition-colors hover:border-ink hover:bg-ink hover:text-white"
              >
                {m.name}
              </Link>
            ))}
          </div>
          <h3 className="mt-12 font-display text-xl font-bold uppercase text-zinc-900">Brands we source</h3>
          <div className="mt-4 flex flex-wrap gap-2">
            {BRANDS.map((b) => (
              <Link key={b} href={`/brand/${brandSlug(b)}`} className="rounded-md bg-zinc-100 px-4 py-2 text-sm font-semibold text-zinc-700 hover:bg-zinc-200">
                {b}
              </Link>
            ))}
          </div>
          <p className="mt-3 text-xs text-zinc-500">
            Brand names are trademarks of their respective owners and are used only to identify the parts we can source.
            RockAutoTec is not affiliated with or endorsed by these manufacturers.
          </p>
        </div>
      </section>

      {/* Payment & trust */}
      <section className="bg-ink py-14 text-white">
        <div className="container-site grid gap-8 lg:grid-cols-3">
          <div>
            <h2 className="h-display text-3xl">Secure, human-verified payments</h2>
            <p className="mt-3 text-sm text-zinc-400">
              No card forms on our website. After you accept a quote, a RockAutoTec team member arranges payment
              through our payment provider and confirms your order only after the payment is verified.
            </p>
          </div>
          <ul className="grid gap-4 sm:grid-cols-3 lg:col-span-2">
            {[
              { icon: Lock, title: "No card data stored", text: "We never ask for card numbers by web form, email or text, and we don't store card data." },
              { icon: CreditCard, title: "Provider-processed", text: "Card payments are processed by our payment provider, which is responsible for card security." },
              { icon: ShieldCheck, title: "Verified before shipping", text: "Orders are confirmed only after staff verify the payment with the provider." },
            ].map(({ icon: Icon, title, text }) => (
              <li key={title} className="rounded-lg border border-white/10 p-5">
                <Icon className="h-6 w-6 text-brand-500" />
                <h3 className="mt-3 font-bold">{title}</h3>
                <p className="mt-1 text-sm text-zinc-400">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-brand-600 py-12">
        <div className="container-site flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="h-display text-3xl text-white sm:text-4xl">Need a part today?</h2>
            <p className="mt-1 text-brand-100">Talk to a parts specialist — have your VIN ready.</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a href={BUSINESS.phoneTel} className="btn-dark !px-6 !py-4">
              <Phone className="h-4 w-4" /> {BUSINESS.phoneDisplay}
            </a>
            <Link href={quoteHref({ name: "" })} className="btn-outline !border-white !px-6 !py-4">
              Request a Quote
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
