"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FileText, Home, LayoutGrid, Package, Phone } from "lucide-react";
import { BUSINESS } from "@/lib/business";
import { quoteHref } from "@/lib/quote";

/**
 * Bottom tab bar on small screens: Home, Parts, a raised Call button in the centre,
 * Request a quote and Order status. Call stays the primary action for a call-first business.
 */
export default function MobileCallBar() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin") || pathname?.startsWith("/quote/")) return null;

  const item = (href: string, label: string, Icon: typeof Home, active: boolean) => (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`flex flex-col items-center justify-center gap-0.5 py-2 text-[10px] font-bold uppercase tracking-wide ${
        active ? "text-brand-700" : "text-zinc-600 hover:text-zinc-900"
      }`}
    >
      <Icon className="h-5 w-5" />
      {label}
    </Link>
  );

  return (
    <>
    {/* Spacer so the fixed bar never covers the end of the page. */}
    <div aria-hidden="true" className="h-[calc(4.25rem+env(safe-area-inset-bottom))] lg:hidden print:hidden" />
    <nav
      aria-label="Quick actions"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-zinc-200 bg-white/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_16px_rgba(15,23,42,0.08)] backdrop-blur lg:hidden print:hidden"
    >
      <div className="grid grid-cols-5 items-end">
        {item("/", "Home", Home, pathname === "/")}
        {item("/parts", "Parts", LayoutGrid, pathname === "/parts" || pathname?.startsWith("/category/") === true)}
        <a
          href={BUSINESS.phoneTel}
          aria-label={`Call ${BUSINESS.phoneDisplay}`}
          className="flex flex-col items-center gap-0.5 pb-2 text-[10px] font-bold uppercase tracking-wide text-brand-700"
        >
          <span className="-mt-5 flex h-14 w-14 items-center justify-center rounded-full bg-brand-600 text-white shadow-lg shadow-brand-600/30 ring-4 ring-white">
            <Phone className="h-6 w-6" />
          </span>
          Call
        </a>
        {item(quoteHref({ name: "" }), "Request", FileText, false)}
        {item("/orders", "Orders", Package, pathname === "/orders")}
      </div>
    </nav>
    </>
  );
}
