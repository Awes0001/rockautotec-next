import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ExternalLink, FileText, Phone } from "lucide-react";
import { BUSINESS } from "@/lib/business";
import { quoteHref } from "@/lib/quote";
import { GUIDES, GUIDES_BY_SLUG, formatGuideDate } from "@/lib/guides";
import { absoluteUrl, jsonLdString, pageMetadata } from "@/lib/seo";
import PageHero from "@/components/page-hero";

/** Buying and fitment guide, e.g. /guides/oem-vs-aftermarket-parts. Content: lib/guides.ts. */
type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const guide = GUIDES_BY_SLUG[slug];
  if (!guide) return { title: "Guide not found", robots: { index: false } };
  return pageMetadata({ title: guide.title, description: guide.description, path: `/guides/${guide.slug}` });
}

export default async function GuidePage({ params }: Props) {
  const { slug } = await params;
  const guide = GUIDES_BY_SLUG[slug];
  if (!guide) notFound();
  const path = `/guides/${guide.slug}`;
  const related = guide.related.map((s) => GUIDES_BY_SLUG[s]).filter(Boolean);

  // Article markup: author and publisher are the business (shown on the page), with visible dates.
  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.h1,
    description: guide.description,
    datePublished: guide.published,
    dateModified: guide.updated,
    mainEntityOfPage: absoluteUrl(path),
    image: absoluteUrl("/images/hero-performance-garage.webp"),
    author: { "@id": `${BUSINESS.siteUrl}/#organization` },
    publisher: { "@id": `${BUSINESS.siteUrl}/#organization` },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(article) }} />
      <PageHero
        title={guide.h1}
        eyebrow="Parts guide"
        description={guide.lede}
        crumbs={[{ label: "Guides", href: "/guides" }, { label: guide.h1 }]}
        path={path}
      >
        <p className="mt-4 text-xs text-zinc-500">
          By the Elite Enterprizes parts team · Published <time dateTime={guide.published}>{formatGuideDate(guide.published)}</time>
          {guide.updated !== guide.published && (
            <> · Updated <time dateTime={guide.updated}>{formatGuideDate(guide.updated)}</time></>
          )}
        </p>
      </PageHero>

      <section className="container-site grid gap-10 py-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,340px)]">
        <article className="max-w-3xl">
          {guide.sections.map((s) => (
            <div key={s.heading} className="mb-8">
              <h2 className="h-display text-2xl text-zinc-900 sm:text-3xl">{s.heading}</h2>
              <div className="mt-3 space-y-3 text-sm leading-relaxed text-zinc-700 sm:text-base">
                {s.paragraphs.map((p) => <p key={p}>{p}</p>)}
                {s.bullets && (
                  <ul className="list-disc space-y-2 pl-5">
                    {s.bullets.map((b) => <li key={b}>{b}</li>)}
                  </ul>
                )}
              </div>
            </div>
          ))}

          {guide.sources && (
            <div className="mt-2 border-t border-zinc-200 pt-5">
              <h2 className="text-xs font-bold uppercase tracking-wider text-zinc-500">Sources</h2>
              <ul className="mt-2 space-y-1.5 text-sm">
                {guide.sources.map((s) => (
                  <li key={s.href}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-brand-700 underline">
                      {s.label} <ExternalLink className="h-3 w-3" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </article>

        <aside className="space-y-5">
          <div className="panel p-5">
            <h2 className="font-display text-xl font-bold uppercase text-zinc-900">What to send for a quote</h2>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-zinc-700">
              {guide.quoteDetails.map((d) => <li key={d}>{d}</li>)}
            </ul>
            <Link href={quoteHref({ name: "" })} className="btn-red mt-4 w-full !py-3">
              <FileText className="h-4 w-4" /> Request a quote
            </Link>
            <a href={BUSINESS.phoneTel} className="btn-light mt-2 w-full !py-3">
              <Phone className="h-4 w-4" /> {BUSINESS.phoneDisplay}
            </a>
          </div>

          <nav aria-label="Related pages" className="panel p-5">
            <h2 className="text-xs font-bold uppercase tracking-wider text-zinc-500">Related pages</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {guide.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="group inline-flex items-center gap-1.5 font-semibold text-zinc-800 hover:text-brand-700">
                    {l.label} <ArrowRight className="h-3.5 w-3.5 text-brand-600 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </aside>
      </section>

      {related.length > 0 && (
        <section className="border-t border-zinc-200 bg-surface py-10" aria-labelledby="more-guides">
          <div className="container-site">
            <h2 id="more-guides" className="h-display text-2xl text-zinc-900 sm:text-3xl">More guides</h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link href={`/guides/${r.slug}`} className="group block h-full rounded-lg border border-zinc-200 bg-white p-4 hover:border-navy-900">
                    <span className="block font-bold text-zinc-900 group-hover:text-brand-700">{r.h1}</span>
                    <span className="mt-1 block text-sm text-zinc-600">{r.description}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/guides" className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:underline">
              All parts guides <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      )}
    </>
  );
}
