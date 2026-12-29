import type { Metadata } from "next";
import HomeHero from "@/components/home/home-hero";
import ShopCategories from "@/components/home/shop-categories";
import ShopMakes from "@/components/home/shop-makes";
import OrderSteps from "@/components/home/order-steps";
import CustomerReviews from "@/components/home/customer-reviews";
import AvailabilityRequest from "@/components/availability-request";

export const metadata: Metadata = { alternates: { canonical: "/" } };

// Approved reviews come from the database at build time. On Cloudflare Workers (free plan) prerendered pages are
// served from static assets and cannot be regenerated at run time, so the page is fully static: newly approved
// reviews appear after the next deploy. This also keeps crawler visits from waking the Neon database.
export const revalidate = false;

/**
 * Homepage: six sections and one job, picking a vehicle or calling within a few seconds.
 * Everything that used to sit here lives on its own page now: part photos and all makes on /parts, sourcing,
 * OEM/aftermarket and luxury/classic on /about, guides on /guides, the full process on /how-it-works.
 * `data-home-page` scopes the homepage colours and button motion in globals.css.
 */
export default function HomePage() {
  return (
    <div className="flex flex-col" data-home-page="">
      <HomeHero />
      <ShopCategories />
      <ShopMakes />
      <OrderSteps />
      <CustomerReviews />
      <AvailabilityRequest />
    </div>
  );
}
