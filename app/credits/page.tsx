import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import PageHero from "@/components/page-hero";
import { HERO_IMAGES, MAKE_LOGO_CREDITS, PART_PHOTO_CREDITS, VEHICLE_PHOTO_CREDITS, type ImageCredit } from "@/lib/image-credits";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Photo Credits",
    description: "Sources, photographers and licenses for the photographs and logos used on the Elite Enterprizes website.",
    path: "/credits",
  }),
};

function CreditTable({ rows }: { rows: ImageCredit[] }) {
  return (
    <div className="mt-4 overflow-x-auto rounded-lg border border-zinc-200">
      <table className="w-full min-w-[640px] text-left text-sm">
        <thead className="bg-surface text-xs uppercase tracking-wider text-zinc-500">
          <tr>
            <th scope="col" className="px-4 py-3">File</th>
            <th scope="col" className="px-4 py-3">Original</th>
            <th scope="col" className="px-4 py-3">Author</th>
            <th scope="col" className="px-4 py-3">License</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-200 bg-white">
          {rows.map((r) => (
            <tr key={r.file}>
              <td className="px-4 py-2.5 font-mono text-xs text-zinc-700">{r.file.split("/").pop()}</td>
              <td className="px-4 py-2.5">
                <a href={r.source} className="text-brand-700 underline" rel="noopener noreferrer" target="_blank">{r.title}</a>
                {r.via && <span className="ml-1 text-xs text-zinc-500">({r.via})</span>}
              </td>
              <td className="px-4 py-2.5 text-zinc-700">{r.author}</td>
              <td className="px-4 py-2.5 text-zinc-700">
                {r.licenseUrl ? <a href={r.licenseUrl} className="underline" rel="noopener noreferrer" target="_blank">{r.license}</a> : r.license}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function CreditsPage() {
  return (
    <>
      <PageHero
        title="Photo credits"
        eyebrow="Image sources"
        description="We use genuine photographs licensed for commercial use — no AI-generated images. Part photos are representative of the part type; the exact brand, part number and fitment are confirmed in your quotation."
        crumbs={[{ label: "Photo credits" }]}
      />
      <section className="container-site space-y-10 py-10 text-sm text-zinc-700">
        <div>
          <h2 className="section-title">Homepage photos</h2>
          <p className="mt-2 max-w-3xl">
            From Pexels (Pexels License) and Unsplash (Unsplash License). Vehicles are shown as examples of what we source parts for; makes, models and
            badges are trademarks of their owners and no affiliation or endorsement is implied.
          </p>
          <CreditTable rows={HERO_IMAGES} />
        </div>
        <div>
          <h2 className="section-title">Vehicle make photos</h2>
          <p className="mt-2 max-w-3xl">
            From Wikimedia Commons (quality-reviewed images). Photos were cropped and resized; CC BY-SA versions are shared
            under the same license. Vehicles are shown as examples of each make; Elite Enterprizes is not affiliated with or
            endorsed by any vehicle manufacturer.
          </p>
          <CreditTable rows={VEHICLE_PHOTO_CREDITS} />
        </div>
        <div>
          <h2 className="section-title">Part photos</h2>
          <p className="mt-2 max-w-3xl">
            From Wikimedia Commons and Flickr (found via Openverse). Photos were cropped and resized; where a license is
            CC BY-SA, our cropped version is shared under the same license.
          </p>
          <CreditTable rows={PART_PHOTO_CREDITS} />
        </div>
        <div>
          <h2 className="section-title">Vehicle make logos</h2>
          <p className="mt-2 max-w-3xl">
            From Wikimedia Commons. These logos are trademarks of their owners. They are shown only to identify the vehicle
            make you are shopping for; Elite Enterprizes is not affiliated with or endorsed by any vehicle manufacturer.
          </p>
          <CreditTable rows={MAKE_LOGO_CREDITS} />
        </div>
        <div>
          <h2 className="section-title">Other photos</h2>
          <p className="mt-2 max-w-3xl">
            The remaining photos are from Pexels (
            <a href="https://www.pexels.com/license/" className="text-brand-700 underline" rel="noopener noreferrer" target="_blank">Pexels License</a>
            ) and Unsplash (
            <a href="https://unsplash.com/license" className="text-brand-700 underline" rel="noopener noreferrer" target="_blank">Unsplash License</a>
            ), which allow commercial use without attribution; each source is listed in{" "}
            <a href="/images/CREDITS.md" className="text-brand-700 underline">our image credits file</a>. People in these photos are not
            Elite Enterprizes staff and do not endorse Elite Enterprizes.
          </p>
        </div>
      </section>
    </>
  );
}
