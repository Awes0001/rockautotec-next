import Image from "next/image";
import Link from "next/link";
import { BUSINESS } from "@/lib/business";
import { quoteHref } from "@/lib/quote";
import VehicleFinder from "@/components/home/vehicle-finder";

/**
 * First screen: one headline, one truck, one job. The black finder overlaps the photo on desktop; on phones
 * the photo is a short band above the headline so Year / Make / Model still fits without scrolling.
 * `#find-parts` is linked from the header, /parts and older pages: keep the id.
 */
export default function HomeHero() {
  return (
    <section id="find-parts" aria-labelledby="home-title" className="relative scroll-mt-32 bg-white">
      {/* The photo runs 48px under the finder, so the panel sits on the road and never hides the truck. */}
      <div className="relative">
        <div className="relative h-[150px] overflow-hidden bg-zinc-200 max-sm:[@media(max-height:700px)]:h-[96px] sm:h-[300px] lg:absolute lg:-bottom-12 lg:right-0 lg:top-0 lg:h-auto lg:w-[54%]">
          <Image
            src="/images/hero/hero-truck-f150.webp"
            alt="Blue pickup truck parked on a mountain road at sunset"
            fill
            priority
            sizes="(min-width: 1024px) 54vw, 100vw"
            className="object-cover object-[50%_78%] lg:object-[50%_100%]"
          />
        </div>
        <div className="container-site relative">
          <div className="hero-copy pb-5 pt-6 max-sm:[@media(max-height:700px)]:pb-4 max-sm:[@media(max-height:700px)]:pt-4 sm:pt-10 lg:flex lg:min-h-[340px] lg:max-w-[42%] lg:flex-col lg:justify-center lg:py-8 xl:min-h-[400px] 2xl:min-h-[500px]">
            <h1 id="home-title" className="hero-title h-display text-balance text-[40px] !leading-[0.92] text-zinc-950 sm:text-6xl lg:text-[64px] xl:text-[80px]">
              Auto parts, matched to your vehicle.
            </h1>
            <p className="mt-3 text-balance text-[15px] leading-relaxed text-zinc-600 sm:text-lg lg:mt-5">
              OEM and aftermarket. A specialist checks the fit before you pay.
            </p>
          </div>
        </div>
      </div>

      <div className="container-site relative">
        <div className="hero-finder -mx-4 bg-zinc-950 px-4 py-5 text-white sm:mx-0 sm:rounded-lg sm:p-7 lg:w-[86%] lg:p-8">
          <VehicleFinder />
          <div className="mt-4 flex flex-col gap-2 text-sm text-zinc-300 sm:flex-row sm:justify-between">
            <p>
              Older than 1990, or not listed?{" "}
              <Link href={quoteHref({ name: "" })} className="font-semibold text-white underline underline-offset-4 hover:no-underline">Send us the details</Link>
            </p>
            <p className="hidden lg:block">
              Rather talk?{" "}
              <a href={BUSINESS.phoneTel} className="font-semibold text-white underline underline-offset-4 hover:no-underline">{BUSINESS.phoneDisplay}</a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
