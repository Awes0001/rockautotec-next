"use client";

import Image from "next/image";
import { useCallback, useEffect, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight, ClipboardCheck, Pause, Phone, Play, ScanLine, Truck } from "lucide-react";
import type { HeroSlide } from "@/lib/home-content";

const INTERVAL_MS = 6500;
const RAIL_ICONS = { scan: ScanLine, quote: ClipboardCheck, phone: Phone, truck: Truck } as const;

/**
 * Cinematic homepage hero (Reference 1).
 * Desktop: the vehicle photo fills the right ~70% of the hero and fades into the light left side
 * where the headline sits; a service rail floats on the right. Mobile: full-width photo with the
 * headline on a dark panel below it (an adapted layout, not a shrunken desktop).
 * Auto-advances with cross-fades; arrows, indicators and pause; pauses on hover/focus, when the tab
 * is hidden, and never auto-advances for visitors who prefer reduced motion.
 */
export default function HeroStage({
  slides,
  rail,
  children,
}: {
  slides: HeroSlide[];
  rail: readonly { icon: keyof typeof RAIL_ICONS; title: string; text: string }[];
  children: ReactNode;
}) {
  const [index, setIndex] = useState(0);
  const [loadedSlides, setLoadedSlides] = useState<Set<number>>(() => new Set([0]));
  const [paused, setPaused] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const count = slides.length;
  const go = useCallback((n: number) => {
    const next = ((n % count) + count) % count;
    setLoadedSlides((loaded) => {
      if (loaded.has(next)) return loaded;
      const updated = new Set(loaded);
      updated.add(next);
      return updated;
    });
    setIndex(next);
  }, [count]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Render only the active slide initially. Load the next slide after the first paint so
  // overlapping, invisible carousel images do not all compete with the LCP image.
  useEffect(() => {
    if (count <= 1) return;
    const next = (index + 1) % count;
    if (loadedSlides.has(next)) return;
    const id = window.setTimeout(() => {
      setLoadedSlides((loaded) => {
        if (loaded.has(next)) return loaded;
        const updated = new Set(loaded);
        updated.add(next);
        return updated;
      });
    }, 1800);
    return () => window.clearTimeout(id);
  }, [index, count, loadedSlides]);

  const running = !paused && !hovering && !reducedMotion && count > 1;
  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      if (document.visibilityState === "visible") go(index + 1);
    }, INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [running, count, index, go]);

  const current = slides[index];
  const arrow =
    "flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-zinc-900 shadow-lg ring-1 ring-black/5 backdrop-blur transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600";

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Vehicles we source parts for"
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(index + 1);
        if (e.key === "ArrowLeft") go(index - 1);
      }}
      className="relative overflow-hidden bg-navy-900 lg:bg-gradient-to-br lg:from-white lg:via-surface lg:to-surface-2"
    >
      {/* Photo stage */}
      <div className="hero-fade relative h-[240px] sm:h-[420px] lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[58%] xl:w-[66%]">
        {slides.map((s, i) => (
          <div
            key={s.src}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${count}: ${s.label}`}
            aria-hidden={i !== index}
            className={`absolute inset-0 transition-[opacity,transform] duration-[1400ms] ease-out motion-reduce:transition-none ${
              i === index ? "z-10 scale-100 opacity-100" : "z-0 scale-[1.06] opacity-0"
            }`}
          >
            {loadedSlides.has(i) && (
              <Image
                src={s.src}
                alt={s.alt}
                fill
                priority={i === 0}
                sizes="(min-width: 1280px) 66vw, (min-width: 1024px) 58vw, 100vw"
                className="object-cover"
                style={{ objectPosition: s.position }}
              />
            )}
          </div>
        ))}
        {/* Depth: darken edges so controls and the rail stay readable; mobile blends into the dark panel. */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-t from-navy-900 via-navy-900/10 to-black/20 lg:from-black/45 lg:via-transparent lg:to-black/10" />
        <span className="hero-tag absolute left-4 top-4 z-30 inline-flex items-center rounded bg-white/95 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-zinc-900 shadow lg:left-auto lg:right-6 lg:top-6">
          {current.label}
        </span>
      </div>

      {/* Service rail (desktop) */}
      <ul className="hero-rail absolute right-6 top-1/2 z-30 hidden -translate-y-1/2 flex-col gap-2 xl:flex">
        {rail.map((r) => {
          const Icon = RAIL_ICONS[r.icon];
          return (
            <li key={r.title} className="flex w-56 items-center gap-3 rounded-lg bg-navy-900/75 px-3 py-2.5 text-white shadow-lg ring-1 ring-white/10 backdrop-blur-md">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/25">
                <Icon className="h-4 w-4" />
              </span>
              <span className="leading-tight">
                <span className="block text-[13px] font-bold uppercase tracking-wide">{r.title}</span>
                <span className="block text-[11px] text-white/70">{r.text}</span>
              </span>
            </li>
          );
        })}
      </ul>

      {/* Headline and actions */}
      <div className="hero-body relative z-30 container-site pb-24 pt-2 sm:pb-28 lg:flex lg:min-h-[620px] lg:items-center lg:pb-32 lg:pt-10 xl:min-h-[660px]">
        <div className="lg:max-w-[500px] xl:max-w-[540px]">{children}</div>
      </div>

      {/* Controls */}
      <div className="hero-controls absolute inset-x-0 top-[184px] z-40 sm:top-[364px] lg:bottom-28 lg:top-auto">
        <div className="container-site flex items-center justify-end gap-3">
          <div className="mr-auto flex items-center gap-2 lg:mr-0" role="group" aria-label="Choose slide">
            {slides.map((s, i) => (
              <button
                key={s.src}
                type="button"
                onClick={() => go(i)}
                aria-label={`Show slide ${i + 1}: ${s.label}`}
                aria-current={i === index ? "true" : undefined}
                className="group flex h-11 min-w-10 items-center justify-center px-1"
              >
                <span className={`block h-1.5 rounded-full transition-all duration-300 ${i === index ? "w-8 bg-brand-600" : "w-3 bg-white/70 group-hover:bg-white"}`} />
              </button>
            ))}
          </div>
          {count > 1 && !reducedMotion && (
            <button type="button" onClick={() => setPaused((p) => !p)} className={arrow} aria-label={paused ? "Play slideshow" : "Pause slideshow"}>
              {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
            </button>
          )}
          <button type="button" onClick={() => go(index - 1)} className={arrow} aria-label="Previous slide">
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button type="button" onClick={() => go(index + 1)} className={arrow} aria-label="Next slide">
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
      <p className="sr-only" aria-live={running ? "off" : "polite"}>{current.label}</p>
    </section>
  );
}
