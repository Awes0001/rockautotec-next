"use client";

import { usePathname } from "next/navigation";
import { Phone } from "lucide-react";
import { BUSINESS } from "@/lib/business";

/**
 * Desktop call button, fixed in the empty side margin so it never covers cards or photos; the number slides out
 * on hover or keyboard focus. Narrower windows have no free margin and use the sticky header's call button;
 * phones use the bottom tab bar.
 */
export default function FloatingCall() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin") || pathname?.startsWith("/quote/")) return null;
  return (
    <a
      href={BUSINESS.phoneTel}
      aria-label={`Call a specialist: ${BUSINESS.phoneDisplay}`}
      className="group fixed bottom-6 right-3 z-40 hidden items-center rounded-full bg-navy-900 p-1.5 text-white shadow-[0_10px_30px_rgba(15,23,42,0.35)] ring-1 ring-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 min-[1340px]:flex"
    >
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-600">
        <Phone className="h-4 w-4" />
      </span>
      <span className="max-w-0 overflow-hidden whitespace-nowrap leading-tight transition-[max-width] duration-300 group-hover:max-w-48 group-focus-visible:max-w-48 motion-reduce:transition-none">
        <span className="block pl-3 pr-4 text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-400">Talk to a specialist</span>
        <span className="block pl-3 pr-4 font-display text-base font-bold tracking-wide">{BUSINESS.phoneDisplay}</span>
      </span>
    </a>
  );
}
