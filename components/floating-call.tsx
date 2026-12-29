"use client";

import { usePathname } from "next/navigation";
import { Phone } from "lucide-react";
import { BUSINESS } from "@/lib/business";

/** Desktop "Talk to a specialist" call button, fixed bottom-right. Phones use the bottom tab bar instead. */
export default function FloatingCall() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin") || pathname?.startsWith("/quote/")) return null;
  // The homepage header stays on screen with the same number, so a second button only covered the content.
  if (pathname === "/") return null;
  return (
    <a
      href={BUSINESS.phoneTel}
      className="fixed bottom-6 right-6 z-40 hidden items-center gap-3 rounded-full bg-navy-900 py-2 pl-2 pr-5 text-white shadow-[0_10px_30px_rgba(15,23,42,0.35)] ring-1 ring-white/10 transition-transform hover:-translate-y-0.5 lg:flex print:hidden"
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-600">
        <Phone className="h-4 w-4" />
      </span>
      <span className="leading-tight">
        <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-400">Talk to a specialist</span>
        <span className="block font-display text-base font-bold tracking-wide">{BUSINESS.phoneDisplay}</span>
      </span>
    </a>
  );
}
