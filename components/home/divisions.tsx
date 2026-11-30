import Image from "next/image";
import Link from "next/link";
import { ArrowRight, FileText, Phone } from "lucide-react";
import { BUSINESS } from "@/lib/business";
import { quoteHref } from "@/lib/quote";
import { DIVISIONS, type Division } from "@/lib/home-content";

/** Specialized Assembly Divisions: four photo cards, each with a call action and a pre-filled quote request. */
export default function Divisions() {
  return (
    <section aria-labelledby="divisions-title" className="bg-white pb-14 pt-8 sm:pb-16 sm:pt-10">
      <div className="container-site">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="eyebrow">What we source</p>
            <h2 id="divisions-title" className="section-title mt-2">Specialized Assembly Divisions</h2>
            <p className="mt-3 text-zinc-600">
              Tell us the part and the vehicle. Each request is reviewed by a specialist and quoted individually.
            </p>
          </div>
          <Link href="/parts" className="text-xs font-bold uppercase tracking-wide text-brand-700 hover:text-brand-600">
            All parts categories <ArrowRight className="inline h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {DIVISIONS.map((d) => (
            <DivisionCard key={d.title} d={d} />
          ))}
        </div>
      </div>
    </section>
  );
}

function DivisionCard({ d }: { d: Division }) {
  return (
    <article className="panel flex flex-col overflow-hidden">
      <div className="relative aspect-[4/3] bg-zinc-100">
        <Image src={d.image} alt={d.alt} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
        <span className="tag absolute left-3 top-3">{d.tag}</span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-xl font-bold uppercase leading-tight text-zinc-900">{d.title}</h3>
        <p className="mt-2 text-sm text-zinc-600">{d.text}</p>
        <ul className="mt-3 flex flex-wrap gap-1.5">
          {d.chips.map((c) => (
            <li key={c} className="chip">{c}</li>
          ))}
        </ul>
        <div className="mt-auto grid gap-2 pt-5">
          <a href={BUSINESS.phoneTel} className="btn-red !py-2.5 !text-xs">
            <Phone className="h-3.5 w-3.5" /> Call {BUSINESS.phoneDisplay}
          </a>
          <Link href={quoteHref({ name: d.quotePart })} className="btn-light !py-2.5 !text-xs">
            <FileText className="h-3.5 w-3.5" /> Request this part
          </Link>
          {/* Always rendered so the buttons line up across all four cards. */}
          <Link href={d.href ?? "/parts"} className="pt-1 text-center text-xs font-semibold text-zinc-600 underline-offset-2 hover:text-zinc-900 hover:underline">
            {d.href ? `Browse ${d.tag.toLowerCase()}` : "Browse all categories"}
          </Link>
        </div>
      </div>
    </article>
  );
}
