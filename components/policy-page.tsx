import Link from "next/link";
import { Phone } from "lucide-react";
import { BUSINESS, POLICIES_UPDATED } from "@/lib/business";
import PageHero from "@/components/page-hero";

/** Shared layout for legal and policy pages: hero, sticky table of contents, long-form content. */
export default function PolicyPage({
  title,
  intro,
  sections,
  updated = POLICIES_UPDATED,
  path,
  children,
}: {
  title: string;
  intro: string;
  sections: { id: string; label: string }[];
  /** "Last updated" date for a policy revised on its own; otherwise the shared POLICIES_UPDATED. */
  updated?: string;
  /** This page's path, for the breadcrumb JSON-LD. */
  path?: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <PageHero title={title} eyebrow="Policies" description={intro} crumbs={[{ label: title }]} path={path} />
      <div className="container-site grid gap-10 py-12 lg:grid-cols-[240px_1fr]">
        <aside className="lg:sticky lg:top-40 lg:self-start">
          <nav aria-label="On this page" className="rounded-lg border border-zinc-200 p-4">
            <p className="text-xs font-bold uppercase tracking-wider text-zinc-500">On this page</p>
            <ol className="mt-3 space-y-1.5 text-sm">
              {sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="text-zinc-700 hover:text-brand-700">{s.label}</a>
                </li>
              ))}
            </ol>
          </nav>
          <div className="mt-4 rounded-lg bg-navy-900 p-4 text-sm text-zinc-300">
            <p className="font-bold text-white">Questions?</p>
            <a href={BUSINESS.phoneTel} className="mt-2 flex items-center gap-2 font-semibold text-white">
              <Phone className="h-4 w-4 text-brand-500" /> {BUSINESS.phoneDisplay}
            </a>
            <a href={`mailto:${BUSINESS.email}`} className="mt-1 block break-all hover:text-white">{BUSINESS.email}</a>
          </div>
        </aside>
        <article className="policy max-w-3xl">
          <p className="!mt-0 text-sm text-zinc-500">Last updated: {updated}</p>
          {children}
          <p className="!mt-12 border-t border-zinc-200 pt-6 text-sm text-zinc-500">
            Related policies: <Link href="/terms">Terms &amp; Conditions</Link> · <Link href="/sms-terms">SMS Terms</Link> ·{" "}
            <Link href="/privacy">Privacy Policy</Link> · <Link href="/shipping">Shipping</Link> ·{" "}
            <Link href="/returns">Return &amp; Replacement</Link> · <Link href="/refunds">Refunds</Link> · <Link href="/warranty">Warranty</Link> ·{" "}
            <Link href="/fitment#guarantee">Fitment Guarantee</Link> · <Link href="/contact#escalation">Contact &amp; escalation</Link>
          </p>
        </article>
      </div>
    </>
  );
}
