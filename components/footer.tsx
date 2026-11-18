"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mail, Phone, ShieldCheck } from "lucide-react";
import { CATEGORIES, CATEGORY_SLUGS } from "@/lib/catalog";
import { BUSINESS } from "@/lib/business";
import { quoteHref } from "@/lib/quote";
import Logo from "@/components/logo";

const HELP_LINKS: [string, string][] = [
  ["Request a Quote", quoteHref({ name: "" })],
  ["Order Status", "/orders"],
  ["Fitment Help", "/fitment"],
  ["Fleet & Commercial", "/fleet"],
  ["Contact Us", "/contact"],
  ["About RockAutoTec", "/about"],
];

const POLICY_LINKS: [string, string][] = [
  ["Shipping Policy", "/shipping"],
  ["Returns & Refunds", "/returns"],
  ["Warranty Policy", "/warranty"],
  ["Fitment Guarantee", "/fitment#guarantee"],
  ["Privacy Policy", "/privacy"],
  ["Terms & Conditions", "/terms"],
  ["SMS Terms", "/terms#sms-terms"],
];

export default function Footer() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;

  return (
    <footer className="bg-ink text-zinc-400">
      <div className="container-site grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo inverted />
          <p className="mt-4 max-w-sm text-sm leading-relaxed">
            {BUSINESS.legalName} sources OEM and aftermarket auto parts for mechanics, repair shops, fleets and
            vehicle owners across the United States. Every order is quoted individually after fitment is checked.
          </p>
          <ul className="mt-5 space-y-2 text-sm">
            <li>
              <a href={BUSINESS.phoneTel} className="flex items-center gap-2 font-semibold text-white hover:text-brand-500">
                <Phone className="h-4 w-4 text-brand-500" /> {BUSINESS.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${BUSINESS.email}`} className="flex items-center gap-2 hover:text-white">
                <Mail className="h-4 w-4 text-brand-500" /> {BUSINESS.email}
              </a>
            </li>
          </ul>
        </div>

        <nav aria-label="Parts categories" className="lg:col-span-3">
          <h2 className="font-display text-sm font-bold uppercase tracking-widest text-white">Parts Categories</h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
            {CATEGORIES.map((c) => (
              <li key={c}>
                <Link href={`/category/${CATEGORY_SLUGS[c]}`} className="hover:text-white">{c}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Customer help" className="lg:col-span-2">
          <h2 className="font-display text-sm font-bold uppercase tracking-widest text-white">Customer Help</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {HELP_LINKS.map(([label, href]) => (
              <li key={label}><Link href={href} className="hover:text-white">{label}</Link></li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Policies" className="lg:col-span-3">
          <h2 className="font-display text-sm font-bold uppercase tracking-widest text-white">Policies</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {POLICY_LINKS.map(([label, href]) => (
              <li key={label}><Link href={href} className="hover:text-white">{label}</Link></li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="border-t border-white/10">
        <div className="container-site flex flex-col gap-3 py-5 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {BUSINESS.legalName}. All rights reserved.</p>
          <p className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-zinc-500" />
            We never request card numbers by web form, email or text. Payments are processed by our payment provider.
          </p>
        </div>
      </div>
    </footer>
  );
}
