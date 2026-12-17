"use client";

import { Children, useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

/**
 * Horizontal photo carousel used by the vehicle-make and parts sliders.
 * - Native scroll-snap track: swipe on touch screens, never wider than its container (no page overflow).
 * - Arrows step one "page" (the cards that fit); pagination dots jump to a page and show position.
 * - Auto-advances and loops; pauses on hover, keyboard focus or touch, when the tab is hidden, and
 *   never auto-advances for visitors who prefer reduced motion.
 */
export default function SnapCarousel({
  id,
  eyebrow,
  title,
  ariaLabel,
  itemClassName,
  intervalMs = 0,
  className = "",
  children,
}: {
  id: string;
  eyebrow?: string;
  title: ReactNode;
  ariaLabel: string;
  itemClassName: string;
  intervalMs?: number;
  className?: string;
  children: ReactNode;
}) {
  const track = useRef<HTMLUListElement>(null);
  const [pages, setPages] = useState(1);
  const [page, setPage] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const items = Children.toArray(children);

  const measure = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const n = Math.max(1, Math.ceil((el.scrollWidth - 4) / el.clientWidth));
    setPages(n);
    const max = el.scrollWidth - el.clientWidth;
    setPage(max <= 0 ? 0 : Math.min(n - 1, Math.round((el.scrollLeft / max) * (n - 1))));
  }, []);

  useEffect(() => {
    measure();
    const el = track.current;
    if (!el) return;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    el.addEventListener("scroll", measure, { passive: true });
    return () => {
      ro.disconnect();
      el.removeEventListener("scroll", measure);
    };
  }, [measure]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const goTo = useCallback(
    (p: number) => {
      const el = track.current;
      if (!el) return;
      const target = ((p % pages) + pages) % pages;
      const max = el.scrollWidth - el.clientWidth;
      el.scrollTo({ left: pages <= 1 ? 0 : (max * target) / (pages - 1), behavior: "smooth" });
    },
    [pages]
  );

  useEffect(() => {
    // Auto-advance only when a caller asks for it (intervalMs > 0); the homepage rows stay put.
    if (intervalMs <= 0 || paused || reducedMotion || pages <= 1) return;
    const t = window.setInterval(() => {
      if (document.visibilityState === "visible") goTo(page + 1);
    }, intervalMs);
    return () => window.clearInterval(t);
  }, [paused, reducedMotion, pages, page, goTo, intervalMs]);

  const arrow =
    "flex h-10 w-10 items-center justify-center rounded-full border border-zinc-300 bg-white text-zinc-900 shadow-sm transition hover:border-brand-600 hover:text-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600";

  return (
    <section aria-labelledby={`${id}-title`} className={className}>
      <div className="container-site flex items-end justify-between gap-4">
        <div className="min-w-0">
          {eyebrow && <p className="eyebrow mb-2">{eyebrow}</p>}
          <h2 id={`${id}-title`} className="section-title">{title}</h2>
        </div>
        <div className="flex shrink-0 gap-2">
          <button type="button" className={arrow} onClick={() => goTo(page - 1)} aria-label="Previous" aria-controls={`${id}-track`}>
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button type="button" className={arrow} onClick={() => goTo(page + 1)} aria-label="Next" aria-controls={`${id}-track`}>
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
      <div
        className="container-site mt-5"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocusCapture={() => setPaused(true)}
        onBlurCapture={() => setPaused(false)}
        onTouchStart={() => setPaused(true)}
      >
        <ul
          id={`${id}-track`}
          ref={track}
          aria-label={ariaLabel}
          className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-4 pb-2 [scrollbar-width:none] sm:mx-0 sm:px-0 [&::-webkit-scrollbar]:hidden"
        >
          {items.map((child, i) => (
            <li key={i} className={`shrink-0 snap-start ${itemClassName}`}>{child}</li>
          ))}
        </ul>
        {pages > 12 && (
          /* Many pages (e.g. phones): a progress bar and counter instead of a wall of dots. */
          <div className="mx-auto mt-4 flex max-w-xs items-center gap-3">
            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-zinc-200" aria-hidden="true">
              <div className="h-full rounded-full bg-brand-600 transition-[width] duration-300" style={{ width: `${((page + 1) / pages) * 100}%` }} />
            </div>
            <span className="text-xs font-semibold tabular-nums text-zinc-500" aria-live="off">{page + 1} / {pages}</span>
          </div>
        )}
        {pages > 1 && pages <= 12 && (
          <div className="mt-4 flex flex-wrap items-center justify-center gap-1.5" role="group" aria-label="Choose page">
            {Array.from({ length: pages }, (_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Page ${i + 1} of ${pages}`}
                aria-current={i === page ? "true" : undefined}
                className="group flex h-6 items-center px-0.5"
              >
                <span className={`block h-1.5 rounded-full transition-all duration-300 ${i === page ? "w-7 bg-brand-600" : "w-2.5 bg-zinc-300 group-hover:bg-zinc-500"}`} />
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
