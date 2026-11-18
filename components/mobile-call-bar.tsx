"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FileText, Phone } from "lucide-react";
import { BUSINESS } from "@/lib/business";
import { quoteHref } from "@/lib/quote";

/** Sticky call / quote actions on small screens — the primary conversion paths for a call-first business. */
export default function MobileCallBar() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin") || pathname?.startsWith("/quote/")) return null;
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-zinc-200 bg-white p-2 shadow-[0_-4px_16px_rgba(0,0,0,0.08)] lg:hidden">
      <a href={BUSINESS.phoneTel} className="btn-red mr-1 !py-3">
        <Phone className="h-4 w-4" /> Call Now
      </a>
      <Link href={quoteHref({ name: "" })} className="btn-dark ml-1 !py-3">
        <FileText className="h-4 w-4" /> Get a Quote
      </Link>
    </div>
  );
}
