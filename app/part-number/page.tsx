import type { Metadata } from "next";
import Link from "next/link";
import CantFindPart from "@/components/cant-find-part";
import PageHero from "@/components/page-hero";
import PartNumberChecker from "@/components/part-number-checker";
import { PART_NUMBER_FORMATS } from "@/lib/part-number";
import { jsonLdString, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "OEM Part Number Search by Car Make",
    description:
      "Have an OEM part number? Check which car maker's format it follows, see how to read it, and send it for a quote on OEM and aftermarket options.",
    path: "/part-number",
  }),
};

const FAQS = [
  {
    q: "Can you find a part from the number alone?",
    a: "Often, yes. The number tells us which part to look up, and your VIN tells us whether it is the right one for your vehicle. Send both and the quote will show the exact brand and number we found.",
  },
  {
    q: "The dealer says my number is discontinued. Can you still help?",
    a: "Send it to us. A number can be replaced by a newer one, and some discontinued parts are still held by other suppliers or made by aftermarket brands. We check and tell you honestly if we can't source it.",
  },
  {
    q: "Is the number on my old part always the part number?",
    a: "No. Metal parts often carry a casting number, and many parts show the supplier's own code. A photo of every label and marking helps us tell them apart.",
  },
  {
    q: "Do left and right parts have different numbers?",
    a: "Usually. Mirrors, headlights, calipers and control arms are normally sold under a separate number for each side, and the two numbers are often close together.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function PartNumberPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(faqJsonLd) }} />
      <PageHero
        title="Search by OEM part number"
        eyebrow="Part number help"
        description="Type the number from your old part or the dealer's quote. We'll show whose style it follows, and a specialist can look it up against your VIN."
        crumbs={[{ label: "All categories", href: "/parts" }, { label: "Part number search" }]}
        path="/part-number"
      />

      <section className="container-site grid gap-10 py-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,360px)]">
        <div className="min-w-0">
          <PartNumberChecker />

          <h2 className="h-display mt-10 text-2xl text-zinc-900 sm:text-3xl">Part number formats by car maker</h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-700 sm:text-base">
            Each maker writes its numbers in its own way. In the patterns below, 0 stands for a digit, A for a letter and X for
            either one. Dashes and spaces are only there to make a number easier to read.
          </p>
          <div className="mt-4 overflow-x-auto rounded-xl border border-zinc-200 bg-white" tabIndex={0} role="region" aria-label="Part number formats">
            <table className="w-full min-w-[620px] text-left text-sm">
              <thead className="bg-surface text-xs uppercase tracking-wide text-zinc-600">
                <tr>
                  <th scope="col" className="px-4 py-3">Maker</th>
                  <th scope="col" className="px-4 py-3">Pattern</th>
                  <th scope="col" className="px-4 py-3">How to read it</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200">
                {PART_NUMBER_FORMATS.map((f) => (
                  <tr key={f.id} className="align-top">
                    <th scope="row" className="px-4 py-3 font-semibold text-zinc-900">{f.maker}</th>
                    <td className="whitespace-nowrap px-4 py-3 font-mono text-zinc-900">{f.pattern}</td>
                    <td className="px-4 py-3 leading-relaxed text-zinc-700">{f.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-zinc-600">
            These are the usual styles. Older, accessory and hardware parts can follow different ones. Car maker names are used only
            to identify parts; Elite Enterprizes is not affiliated with them.
          </p>

          <h2 className="h-display mt-10 text-2xl text-zinc-900 sm:text-3xl">Why the VIN still matters</h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-700 sm:text-base">
            A number copied from an old part only proves what was fitted last time, and that may have been the wrong part. Makers also
            replace numbers over the years, so the one on your part may no longer be the one that is sold. Checking the number
            against your VIN catches both problems. Our{" "}
            <Link href="/guides/oem-part-number-lookup" className="font-semibold text-brand-700 underline">guide to part number lookups</Link>{" "}
            covers casting numbers and replaced numbers in more detail.
          </p>

          <h2 className="h-display mt-10 text-2xl text-zinc-900 sm:text-3xl" id="faq">Common questions</h2>
          <dl className="mt-3 divide-y divide-zinc-200 rounded-xl border border-zinc-200 bg-white">
            {FAQS.map((f) => (
              <div key={f.q} className="p-4">
                <dt className="font-semibold text-zinc-900">{f.q}</dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-zinc-700 sm:text-base">{f.a}</dd>
              </div>
            ))}
          </dl>
        </div>

        <aside className="space-y-5">
          <div className="panel p-5">
            <h2 className="font-display text-xl font-bold uppercase text-zinc-900">Where to find the number</h2>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-zinc-700">
              <li>A label, tag or stamping on the old part</li>
              <li>The dealer&apos;s quote, invoice or repair order</li>
              <li>The box from the last replacement</li>
              <li>The maker&apos;s parts diagram for your VIN</li>
            </ul>
          </div>
          <div className="panel p-5">
            <h2 className="font-display text-xl font-bold uppercase text-zinc-900">Send with it</h2>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-zinc-700">
              <li>Your 17-character VIN</li>
              <li>Which side or position the part fits</li>
              <li>A photo of every marking on the old part</li>
              <li>Whether an aftermarket or used part is OK</li>
            </ul>
          </div>
        </aside>
      </section>

      <div className="container-site pb-12">
        <CantFindPart />
      </div>
    </>
  );
}
