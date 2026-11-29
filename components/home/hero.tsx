import Image from "next/image";
import Link from "next/link";
import { FileText, Phone, Wrench } from "lucide-react";
import { BUSINESS } from "@/lib/business";
import { quoteHref } from "@/lib/quote";
import { HERO } from "@/lib/home-content";

/**
 * Hero: Reference 1 headline treatment (black / red condensed type, sub-line, two-line call
 * and request buttons) on the light sourcing-desk layout with a framed workshop photo.
 */
export default function HomeHero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-surface-2 via-surface to-white">
      <div className="container-site grid gap-8 pb-24 pt-8 sm:pt-12 lg:grid-cols-12 lg:items-center lg:gap-12 lg:pb-28 lg:pt-14">
        {/* Photo first on mobile, right column on desktop. */}
        <div className="lg:order-2 lg:col-span-6">
          <figure className="relative overflow-hidden rounded-xl bg-zinc-200 shadow-[0_20px_50px_rgba(15,23,42,0.22)] ring-1 ring-black/5">
            <div className="relative aspect-[16/10] lg:aspect-[4/3]">
              <Image
                src={HERO.image.src}
                alt={HERO.image.alt}
                fill
                priority
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <figcaption className="absolute left-3 top-3">
              <span className="tag">{HERO.image.caption}</span>
            </figcaption>
          </figure>
        </div>

        <div className="lg:order-1 lg:col-span-6">
          <p className="tag-red">
            <Wrench className="h-3 w-3" /> {HERO.eyebrow}
          </p>
          <h1 className="h-display mt-4 text-[44px] text-zinc-900 sm:text-6xl lg:text-7xl">
            {HERO.titleTop}
            <br />
            <span className="text-brand-600">{HERO.titleAccent}</span>
          </h1>
          <p className="mt-3 font-display text-lg font-bold uppercase tracking-wide text-zinc-800 sm:text-xl">{HERO.subline}</p>
          <p className="mt-3 max-w-xl text-base text-zinc-600 sm:text-lg">{HERO.intro}</p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a href={BUSINESS.phoneTel} className="btn-red !justify-start !gap-3 !px-5 !py-3 text-left">
              <Phone className="h-5 w-5 shrink-0" />
              <span className="leading-tight">
                <span className="block text-[15px]">Call Now {BUSINESS.phoneDisplay}</span>
                <span className="block text-[11px] font-semibold normal-case tracking-normal text-white/85">Talk to a parts specialist</span>
              </span>
            </a>
            <Link href={quoteHref({ name: "" })} className="btn-light !justify-start !gap-3 !px-5 !py-3 text-left">
              <FileText className="h-5 w-5 shrink-0 text-brand-600" />
              <span className="leading-tight">
                <span className="block text-[15px]">Request Parts</span>
                <span className="block text-[11px] font-semibold normal-case tracking-normal text-zinc-500">Get help finding the right part</span>
              </span>
            </Link>
          </div>

          <ul className="mt-6 grid max-w-xl grid-cols-3 gap-2 sm:gap-3">
            {HERO.facts.map((f) => (
              <li key={f.title} className="fact-tile">
                <p className="font-display text-sm font-bold uppercase leading-tight text-zinc-900 sm:text-base">{f.title}</p>
                <p className="mt-0.5 text-[11px] leading-snug text-zinc-500 sm:text-xs">{f.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
