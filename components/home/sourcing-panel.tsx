import Link from "next/link";
import { Phone, ShieldCheck } from "lucide-react";
import { BUSINESS } from "@/lib/business";
import { SOURCING_PANEL } from "@/lib/home-content";

/** Authentic Parts Sourcing: how parts are sourced, the trademark note and links to the governing policies. */
export default function SourcingPanel() {
  return (
    <section aria-labelledby="sourcing-title" className="bg-surface py-12 sm:py-14">
      <div className="container-site">
        <div className="panel grid gap-8 p-6 sm:p-8 md:grid-cols-2 lg:p-10">
          <div>
            <p className="eyebrow">{SOURCING_PANEL.eyebrow}</p>
            <h2 id="sourcing-title" className="section-title mt-2 !text-3xl sm:!text-4xl">{SOURCING_PANEL.title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-700 sm:text-base">{SOURCING_PANEL.text}</p>
          </div>
          <div className="flex flex-col justify-center gap-4 border-t border-zinc-200 pt-6 md:border-l md:border-t-0 md:pl-8 md:pt-0">
            <p className="flex gap-2 text-sm text-zinc-600">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
              {SOURCING_PANEL.trademarkNote}
            </p>
            <p className="text-sm text-zinc-600">
              Shipping, returns and warranty terms are set out in our{" "}
              <Link href="/shipping" className="font-semibold text-brand-700 underline underline-offset-2">Shipping</Link>,{" "}
              <Link href="/returns" className="font-semibold text-brand-700 underline underline-offset-2">Returns</Link> and{" "}
              <Link href="/warranty" className="font-semibold text-brand-700 underline underline-offset-2">Warranty</Link> policies.
            </p>
            <a href={BUSINESS.phoneTel} className="flex w-fit items-center gap-2 font-display text-xl font-bold uppercase tracking-wide text-brand-700 hover:text-brand-600">
              <Phone className="h-5 w-5" /> Speak to a specialist · {BUSINESS.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
