import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Building2, ClipboardList, Phone, ScanLine, Truck, Wrench } from "lucide-react";
import { BUSINESS } from "@/lib/business";
import PageHero from "@/components/page-hero";
import ContactForm from "@/components/contact-form";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Fleet & Commercial Parts Sourcing",
    description: "Parts sourcing for repair shops, dealerships and fleet operators — VIN-checked fitment, itemized quotes and one point of contact. Call 1-844-408-3004.",
    path: "/fleet",
  }),
};

const BENEFITS = [
  { icon: ScanLine, title: "VIN-checked fitment", text: "Send VINs or unit numbers and we confirm the correct part for each vehicle before quoting." },
  { icon: ClipboardList, title: "Itemized quotes", text: "Every quote lists part, quantity, shipping and tax, with internal PO references on request." },
  { icon: Phone, title: "One point of contact", text: "Talk to the same team for sourcing, order status, returns and warranty claims." },
  { icon: Truck, title: "Direct supplier shipping", text: "Parts ship from our supplier network to your shop or yard, with tracking on every order." },
];

export default function FleetPage() {
  return (
    <>
      <PageHero
        title="Fleet & commercial sourcing"
        eyebrow="For shops, dealers & fleets"
        description="Repeat parts sourcing for repair shops, dealerships and fleet operators. Volume pricing and account arrangements are discussed individually based on your needs."
        image="/images/engine-chrome-v8.webp"
        crumbs={[{ label: "Fleet & Commercial" }]}
        path="/fleet"
      >
        <a href={BUSINESS.phoneTel} className="btn-red mt-6"><Phone className="h-4 w-4" /> {BUSINESS.phoneDisplay}</a>
      </PageHero>

      <section className="container-site grid gap-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
        {BENEFITS.map(({ icon: Icon, title, text }) => (
          <div key={title} className="card p-6">
            <Icon className="h-7 w-7 text-brand-600" />
            <h2 className="mt-3 font-display text-xl font-bold uppercase text-zinc-900">{title}</h2>
            <p className="mt-2 text-sm text-zinc-600">{text}</p>
          </div>
        ))}
      </section>

      <section className="bg-zinc-100 py-14">
        <div className="container-site grid gap-10 lg:grid-cols-3">
          <div>
            <Building2 className="h-8 w-8 text-brand-600" />
            <h2 className="h-display mt-3 text-3xl text-zinc-900">Tell us about your operation</h2>
            <p className="mt-3 text-sm text-zinc-600">
              Share your fleet size, the makes and models you service, and the parts you buy most often. We&apos;ll
              follow up to discuss sourcing, pricing and how you&apos;d like to order and pay.
            </p>
            <p className="mt-4 flex items-start gap-2 text-sm text-zinc-600">
              <Wrench className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
              Any payment terms or volume pricing are agreed in writing for each account.
            </p>
          </div>
          <div className="lg:col-span-2">
            <ContactForm
              subjects={["Fleet / commercial inquiry", "Repair shop account", "Dealership sourcing", "Other"]}
              defaultSubject="Fleet / commercial inquiry"
              showCompany
              submitLabel="Send Inquiry"
            />
          </div>
        </div>
      </section>
    </>
  );
}
