import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { ClipboardCheck, Phone, ScanLine, ShieldCheck } from "lucide-react";
import { BUSINESS } from "@/lib/business";
import { quoteHref } from "@/lib/quote";
import PageHero from "@/components/page-hero";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "About RockAutoTec",
    description: "RockAutoTec LLC is a US-focused OEM and aftermarket auto parts sourcing company serving mechanics, repair shops, fleets and vehicle owners.",
    path: "/about",
  }),
};

const PRINCIPLES = [
  { icon: ScanLine, title: "Fitment first", text: "We check the part against your vehicle — ideally your VIN — before we quote it." },
  { icon: ClipboardCheck, title: "Clear, itemized quotes", text: "You see the part, quantity, shipping, tax and total before you commit to anything." },
  { icon: ShieldCheck, title: "Safe payments", text: "No card forms on our site. Staff verify every payment with our provider before an order is confirmed." },
  { icon: Phone, title: "People you can call", text: "Questions, order updates, returns and warranty claims go through a real specialist." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About RockAutoTec"
        eyebrow="Who we are"
        description={`${BUSINESS.legalName} sources OEM and aftermarket auto parts for mechanics, repair shops, fleet buyers and vehicle owners across the United States.`}
        crumbs={[{ label: "About" }]}
        path="/about"
      />
      <section className="container-site grid items-center gap-10 py-14 lg:grid-cols-2">
        <div>
          <h2 className="h-display text-4xl text-zinc-900">A sourcing desk, not a warehouse shelf</h2>
          <p className="mt-4 text-zinc-700">
            Finding the right part is often harder than buying it. Fitment varies by trim, engine and production date,
            and the best source changes from week to week. RockAutoTec works the other way around from a typical
            online store: you tell us what you need and what you drive, and we find the correct part from our network
            of suppliers and distributors and quote it to you individually.
          </p>
          <p className="mt-4 text-zinc-700">
            That approach suits everyday repairs, hard-to-find components for luxury and classic vehicles, and repeat
            orders for shops and fleets alike. Parts usually ship directly from the supplier to you.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a href={BUSINESS.phoneTel} className="btn-red"><Phone className="h-4 w-4" /> {BUSINESS.phoneDisplay}</a>
            <Link href={quoteHref({ name: "" })} className="btn-outline">Request a Quote</Link>
          </div>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
          <Image src="/images/classic-camaro.webp" alt="Classic blue muscle car with its hood open" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
        </div>
      </section>
      <section className="bg-zinc-100 py-14">
        <div className="container-site">
          <h2 className="h-display text-3xl text-zinc-900">How we work</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PRINCIPLES.map(({ icon: Icon, title, text }) => (
              <div key={title} className="card p-6">
                <Icon className="h-7 w-7 text-brand-600" />
                <h3 className="mt-3 font-display text-xl font-bold uppercase text-zinc-900">{title}</h3>
                <p className="mt-2 text-sm text-zinc-600">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="container-site grid gap-10 py-14 lg:grid-cols-2">
        <div>
          <h2 className="h-display text-3xl text-zinc-900">Who we help</h2>
          <p className="mt-4 text-zinc-700">
            Independent mechanics and repair shops use us when a part is hard to pin down or a usual source has run
            out. Fleet managers send several vehicles at once and get one itemized quote. Vehicle owners come to us for
            a repair they are doing themselves, or for a classic or discontinued part that ordinary online stores no
            longer list.
          </p>
          <p className="mt-4 text-zinc-700">
            Every request starts the same way: the part you need and the vehicle it is for. A VIN is the most reliable
            way to confirm fitment, because it shows the engine, trim and production details that a make and model
            alone can miss.
          </p>
        </div>
        <div>
          <h2 className="h-display text-3xl text-zinc-900">Company details</h2>
          <p className="mt-4 text-zinc-700">
            {BUSINESS.legalName} is a Wyoming limited liability company. We work by phone, email and online quote
            requests, and we do not run a retail store or a pickup counter.
          </p>
          <p className="mt-4 text-zinc-700">
            Our registered office is {BUSINESS.registeredOffice.street}, {BUSINESS.registeredOffice.city},{" "}
            {BUSINESS.registeredOffice.region} {BUSINESS.registeredOffice.postalCode}. It is the address of our registered
            agent, used for legal notices only, and is not a store or pickup location.
          </p>
          <p className="mt-4 text-zinc-700">
            Reach a specialist at <a href={BUSINESS.phoneTel} className="font-semibold text-brand-700 underline">{BUSINESS.phoneDisplay}</a>{" "}
            or <a href={`mailto:${BUSINESS.email}`} className="font-semibold text-brand-700 underline">{BUSINESS.email}</a>, or see{" "}
            <Link href="/contact" className="font-semibold text-brand-700 underline">all contact options</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
