import Link from "next/link";
import { FileText, Phone } from "lucide-react";
import { BUSINESS } from "@/lib/business";
import { quoteHref } from "@/lib/quote";
import { HERO, HERO_RAIL, HERO_SLIDES } from "@/lib/home-content";
import HeroStage from "@/components/home/hero-slideshow";

/**
 * Homepage hero — Reference 1: cinematic vehicle photography filling the hero, headline on the left
 * ("Precision performance. Real parts."), Call Now and Request Parts buttons.
 *
 * The small line above the tagline is the page's <h1>: it says what the business does in the words
 * people search for. The large tagline is visual branding, so it's a paragraph.
 */
export default function HomeHero() {
  return (
    <HeroStage slides={HERO_SLIDES} rail={HERO_RAIL}>
      <h1 className="text-sm font-bold uppercase tracking-[0.2em] text-white lg:text-red-800">{HERO.eyebrow}</h1>
      <p className="hero-headline h-display mt-3 text-[44px] text-white sm:text-6xl lg:text-[76px] lg:text-zinc-900 xl:text-[84px]">
        {HERO.titleTop}
        <br />
        <span className="text-brand-500 lg:text-brand-600">{HERO.titleAccent}</span>
      </p>
      <p className="mt-3 font-display text-lg font-bold uppercase tracking-wide text-white/90 sm:text-xl lg:text-zinc-800">{HERO.subline}</p>
      <p className="hero-intro mt-3 max-w-lg text-[15px] leading-relaxed text-white/75 lg:text-zinc-600">{HERO.intro}</p>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <a href={BUSINESS.phoneTel} className="btn-red flex-auto !justify-start !gap-3 !px-5 !py-3.5 text-left shadow-lg shadow-brand-600/25">
          <Phone className="h-5 w-5 shrink-0" />
          <span className="leading-tight">
            <span className="block whitespace-nowrap text-[15px]">Call Now {BUSINESS.phoneDisplay}</span>
            <span className="block text-[11px] font-semibold normal-case tracking-normal text-white">Talk to a parts specialist</span>
          </span>
        </a>
        <Link href={quoteHref({ name: "" })} className="btn-light flex-auto !justify-start !gap-3 !border-white/20 !bg-white !px-5 !py-3.5 text-left shadow-lg lg:!border-zinc-200">
          <FileText className="h-5 w-5 shrink-0 text-brand-600" />
          <span className="leading-tight">
            <span className="block text-[15px]">Request Parts</span>
            <span className="block text-[11px] font-semibold normal-case tracking-normal text-zinc-500">Get help finding the right part</span>
          </span>
        </Link>
      </div>
    </HeroStage>
  );
}
