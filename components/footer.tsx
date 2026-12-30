"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MessageSquare, Phone, ShieldCheck, ExternalLink } from "lucide-react";
import { CATEGORIES, CATEGORY_SLUGS } from "@/lib/catalog-meta";
import { BUSINESS } from "@/lib/business";
import { quoteHref } from "@/lib/quote";
import Logo from "@/components/logo";

const HELP_LINKS: [string, string][] = [
  ["Request a Quote", quoteHref({ name: "" })],
  ["How Ordering Works", "/how-it-works"],
  ["Order Status", "/orders"],
  ["Fitment Help", "/fitment"],
  ["Part Number Search", "/part-number"],
  ["Parts Guides", "/guides"],
  ["Fleet & Commercial", "/fleet"],
  ["Contact Us", "/contact"],
  ["About Elite Enterprizes", "/about"],
  ["Customer Reviews", "/reviews"],
];

const POLICY_LINKS: [string, string][] = [
  ["Shipping Policy", "/shipping"],
  ["Return & Replacement Policy", "/returns"],
  ["Refund Policy", "/refunds"],
  ["Warranty Policy", "/warranty"],
  ["Fitment Guarantee", "/fitment#guarantee"],
  ["Privacy Policy", "/privacy"],
  ["Terms & Conditions", "/terms"],
  ["SMS Terms", "/sms-terms"],
  ["Contact & Escalation", "/contact#escalation"],
  ["Photo Credits", "/credits"],
];

export default function Footer() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;

  return (
    <footer className="border-t border-zinc-200 bg-white text-zinc-600">
      <div className="container-site grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo />
          <p className="mt-4 max-w-sm text-sm leading-relaxed">
            {BUSINESS.name} sources OEM and aftermarket auto parts for mechanics, repair shops, fleets and
            vehicle owners across the United States. Every order is quoted individually after fitment is checked.
          </p>
          <ul className="mt-5 space-y-2 text-sm">
            <li>
              <a href={BUSINESS.phoneTel} className="flex items-center gap-2 font-display text-lg font-bold uppercase tracking-wide text-brand-700 hover:text-brand-600">
                <Phone className="h-4 w-4" /> Call support · {BUSINESS.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={BUSINESS.smsHref} className="flex items-center gap-2 font-semibold text-zinc-800 hover:text-brand-700">
                <MessageSquare className="h-4 w-4 text-brand-600" /> Text us at {BUSINESS.phoneDisplay}
              </a>
            </li>
            {BUSINESS.socialProfiles.map((p) => (
              <li key={p.url}>
                <a href={p.url} target="_blank" rel="noopener noreferrer me" className="flex items-center gap-2 hover:text-zinc-900">
                  <ExternalLink className="h-4 w-4 text-brand-600" /> Follow us on {p.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Parts categories" className="lg:col-span-3">
          <h2 className="font-display text-sm font-bold uppercase tracking-widest text-zinc-900">Parts Categories</h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
            {CATEGORIES.map((c) => (
              <li key={c}>
                <Link href={`/category/${CATEGORY_SLUGS[c]}`} className="hover:text-brand-700">{c}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Customer help" className="lg:col-span-2">
          <h2 className="font-display text-sm font-bold uppercase tracking-widest text-zinc-900">Customer Help</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {HELP_LINKS.map(([label, href]) => (
              <li key={label}><Link href={href} className="hover:text-brand-700">{label}</Link></li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Policies" className="lg:col-span-3">
          <h2 className="font-display text-sm font-bold uppercase tracking-widest text-zinc-900">Policies</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {POLICY_LINKS.map(([label, href]) => (
              <li key={label}><Link href={href} className="hover:text-brand-700">{label}</Link></li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="border-t border-zinc-200 bg-surface">
        {/* Extra bottom space so the floating help and call buttons never cover this line. */}
        <div className="container-site flex flex-col gap-3 pt-5 pb-24 text-xs text-zinc-600 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {BUSINESS.name}. {BUSINESS.identityLine} All rights reserved.
          </p>
          <p className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-brand-600" />
            We never request card numbers by web form, email or text. Payments are processed by our payment provider.
          </p>
        </div>
      </div>
    </footer>
  );
}
