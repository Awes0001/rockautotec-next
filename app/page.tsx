import type { Metadata } from "next";
import HomeHero from "@/components/home/hero";
import SearchStrip from "@/components/home/search-strip";
import Divisions from "@/components/home/divisions";
import TrustCards from "@/components/home/trust-cards";
import FeatureSplit from "@/components/home/feature-split";
import SourcingPanel from "@/components/home/sourcing-panel";
import AvailabilityRequest from "@/components/availability-request";
import { FEATURES } from "@/lib/home-content";

export const metadata: Metadata = { alternates: { canonical: "/" } };

/**
 * Homepage — combined sourcing-desk layout.
 *
 * Desktop order: hero → vehicle search & makes → assembly divisions → trust cards →
 * luxury & exotic → classic muscle → technical sourcing request form → authentic sourcing panel.
 * On small screens the request form moves up to third place (after the search strip), as in the
 * approved mobile reference; the DOM keeps the desktop order.
 */
export default function HomePage() {
  return (
    <div className="flex flex-col">
      <div className="max-lg:order-[-3]">
        <HomeHero />
      </div>
      <div className="max-lg:order-[-2]">
        <SearchStrip />
      </div>
      <Divisions />
      <TrustCards />
      <div className="pt-6 sm:pt-8">
        <FeatureSplit f={FEATURES.luxury} imageSide="left" tone="red" />
        <FeatureSplit f={FEATURES.classic} imageSide="right" tone="navy" />
      </div>
      <div className="max-lg:order-[-1]">
        <AvailabilityRequest />
      </div>
      <SourcingPanel />
    </div>
  );
}
