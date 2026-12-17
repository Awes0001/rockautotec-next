import type { Metadata } from "next";
import HomeHero from "@/components/home/hero";
import SearchStrip from "@/components/home/search-strip";
import MakeMarquee from "@/components/home/make-marquee";
import VehicleMakes from "@/components/home/vehicle-makes";
import CategoryGrid from "@/components/home/category-grid";
import FeatureBanners from "@/components/home/feature-banners";
import OemAftermarket from "@/components/home/oem-aftermarket";
import TrustCards from "@/components/home/trust-cards";
import SourcingPanel from "@/components/home/sourcing-panel";
import AvailabilityRequest from "@/components/availability-request";
import CustomerReviews from "@/components/home/customer-reviews";
import PartsCarousel from "@/components/home/parts-carousel";
import BuyingGuides from "@/components/home/buying-guides";

export const metadata: Metadata = { alternates: { canonical: "/" } };

// Approved reviews appear within a few minutes (moderation also revalidates "/" immediately).
export const revalidate = 300;

/**
 * Homepage layout:
 * workshop hero with the three steps → vehicle finder → sliding make logos → vehicle-make photo carousel →
 * all 16 parts categories (photo cards) → luxury / muscle / classic showcase + hard-to-find CTA → OEM & aftermarket → trust cards → technical sourcing
 * request form → authentic sourcing panel.
 */
export default function HomePage() {
  return (
    <div className="flex flex-col" data-home-page="">
      <HomeHero />
      <SearchStrip />
      <MakeMarquee />
      <VehicleMakes />
      <CategoryGrid />
      <PartsCarousel />
      <FeatureBanners />
      <OemAftermarket />
      <BuyingGuides />
      <TrustCards />
      <CustomerReviews />
      <AvailabilityRequest />
      <SourcingPanel />
    </div>
  );
}
