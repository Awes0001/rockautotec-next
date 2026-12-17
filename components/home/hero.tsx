import Image from "next/image";
import Link from "next/link";
import { FileText, Phone } from "lucide-react";
import { BUSINESS } from "@/lib/business";
import { quoteHref } from "@/lib/quote";
import { HERO } from "@/lib/home-content";

/**
 * Homepage hero. One real workshop photo (a car on a two-post lift with a wheel off), not a
 * slideshow of showroom cars: it shows the kind of job our parts are for. The copy says what
 * actually happens when someone asks us for a part, step by step, in plain words.
 *
 * The <h1> is the line that says what the business does in the words people search for.
 */
export default function HomeHero() {
  return (
    <section aria-labelledby="home-hero-title" className="border-b border-zinc-200 bg-white">
      <div className="container-site grid gap-8 py-8 sm:py-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:items-center lg:gap-12 lg:py-14">
        <div>
          <h1 id="home-hero-title" className="text-[15px] font-semibold text-zinc-600">
            {HERO.eyebrow}
          </h1>
          <p className="h-display mt-3 text-[40px] leading-[0.95] text-zinc-900 sm:text-[56px] xl:text-[64px]">
            {HERO.titleTop}
            <br />
            {HERO.titleAccent}
          </p>
          <p className="mt-4 max-w-[34rem] text-[17px] leading-relaxed text-zinc-700">{HERO.intro}</p>

          <ol className="mt-6 max-w-[34rem] divide-y divide-zinc-200 border-y border-zinc-200">
            {HERO.steps.map((step, i) => (
              <li key={step.title} className="flex gap-4 py-3">
                <span className="w-5 shrink-0 font-display text-xl font-bold leading-6 text-brand-600">{i + 1}</span>
                <span className="text-[15px] leading-6 text-zinc-700">
                  <strong className="font-semibold text-zinc-900">{step.title}</strong> {step.text}
                </span>
              </li>
            ))}
          </ol>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href={BUSINESS.phoneTel} className="btn-red !justify-start !gap-3 !px-5 !py-3.5 text-left">
              <Phone className="h-5 w-5 shrink-0" />
              <span className="leading-tight">
                <span className="block whitespace-nowrap text-[15px]">Call {BUSINESS.phoneDisplay}</span>
                <span className="block text-[11px] font-semibold normal-case tracking-normal text-white">Talk to a parts specialist</span>
              </span>
            </a>
            <Link href={quoteHref({ name: "" })} className="btn-light !justify-start !gap-3 !px-5 !py-3.5 text-left">
              <FileText className="h-5 w-5 shrink-0 text-brand-600" />
              <span className="leading-tight">
                <span className="block text-[15px]">Request a quote</span>
                <span className="block text-[11px] font-semibold normal-case tracking-normal text-zinc-500">Send the part and your vehicle</span>
              </span>
            </Link>
          </div>
        </div>

        <figure className="relative">
          <div className="relative aspect-[4/3] overflow-hidden rounded-md bg-zinc-200 lg:aspect-[5/4]">
            <Image
              src={HERO.image.src}
              alt={HERO.image.alt}
              fill
              priority
              sizes="(min-width: 1024px) 54vw, 100vw"
              className="object-cover"
              style={{ objectPosition: "35% 60%" }}
            />
          </div>
          <figcaption className="mt-2 text-xs text-zinc-500">{HERO.image.caption}</figcaption>
        </figure>
      </div>
    </section>
  );
}
