import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const STEPS = [
  {
    title: "We check your VIN",
    text: "Send your VIN, or the year, make and model. A specialist checks the part against your vehicle.",
    image: "/images/hero-performance-garage.webp",
    alt: "Black sports car parked outside a garage",
  },
  {
    title: "You get an itemized quote",
    text: "The part, brand, shipping and any tax, line by line, in a private link. Asking is free.",
    image: "/images/parts/headlight-switch.webp",
    alt: "Hand holding a headlight switch",
  },
  {
    title: "You approve, then pay",
    text: "Nothing is charged until you accept and our team arranges payment. Then your part ships with tracking.",
    image: "/images/engine-chrome-v8.webp",
    alt: "Chrome V8 engine fitted in a classic car",
  },
] as const;

/** How an order works, in three photo cards. The full walkthrough is on /how-it-works. */
export default function OrderSteps() {
  return (
    <section aria-labelledby="order-steps-title" className="border-y border-zinc-200 bg-surface py-10 sm:py-14">
      <div className="container-site">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 id="order-steps-title" className="section-title">How your order works</h2>
          <Link href="/how-it-works" className="text-xs font-bold uppercase tracking-wide text-brand-700 hover:text-brand-600">
            See every step <ArrowRight className="inline h-3.5 w-3.5" />
          </Link>
        </div>
        <ol className="mt-6 grid gap-4 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <li key={s.title} className="panel group overflow-hidden">
              <div className="relative aspect-[16/9] overflow-hidden bg-navy-900">
                <Image
                  src={s.image}
                  alt={s.alt}
                  fill
                  loading="lazy"
                  sizes="(min-width: 1280px) 395px, (min-width: 768px) 31vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none"
                />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
                <div className="absolute inset-x-4 bottom-4 flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-600 font-display text-xl font-extrabold text-white">{i + 1}</span>
                  <h3 className="font-display text-2xl font-extrabold uppercase leading-none text-white">{s.title}</h3>
                </div>
              </div>
              <p className="p-4 text-sm leading-relaxed text-zinc-600 sm:p-5">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
