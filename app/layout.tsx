import type { Metadata, Viewport } from "next";
import { DEFAULT_SHARE_IMAGE } from "@/lib/seo";
import localFont from "next/font/local";
import Analytics from "@/components/analytics";
import { GTM_ID } from "@/lib/analytics-events";
import "./globals.css";
import Navbar from "@/components/navbar";
import { MAKES } from "@/lib/makes";
import ReviewTrustBar from "@/components/review-trust-bar";
import Footer from "@/components/footer";
import MobileCallBar from "@/components/mobile-call-bar";
import FloatingCall from "@/components/floating-call";
import CallTracker from "@/components/call-tracker";
import EngagementTracker from "@/components/engagement-tracker";
import AttributionTracker from "@/components/attribution-tracker";
import { BUSINESS } from "@/lib/business";
import SupportAssistant from "@/components/support-assistant";
import { readAiFlags } from "@/lib/ai/config";

// Self-hosted (app/fonts, OFL-licensed) so builds and visitors never depend on Google Fonts.
const sourceSans = localFont({
  src: [
    { path: "./fonts/source-sans-3-latin-wght-normal.woff2", weight: "200 900", style: "normal" },
    { path: "./fonts/source-sans-3-latin-wght-italic.woff2", weight: "200 900", style: "italic" },
  ],
  variable: "--font-sans-body",
  display: "swap",
});
const barlow = localFont({
  src: [
    { path: "./fonts/barlow-condensed-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "./fonts/barlow-condensed-latin-700-normal.woff2", weight: "700", style: "normal" },
    { path: "./fonts/barlow-condensed-latin-800-normal.woff2", weight: "800", style: "normal" },
  ],
  variable: "--font-barlow",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#e10600",
};

// Site default (homepage and any page without its own description). Kept under 160 characters.
const DESCRIPTION =
  "OEM and aftermarket auto parts for US cars, trucks and fleets. Send your VIN or vehicle details and we confirm fitment, price and availability in a quote.";

export const metadata: Metadata = {
  metadataBase: new URL(BUSINESS.siteUrl),
  verification: {
    google: "6f-b1Uzp7mBP59yrUZFaVrZyCnaIN8CT7vIAyEJr6qk",
  },
  title: {
    default: "Elite Enterprizes — OEM & Aftermarket Auto Parts Sourcing",
    template: "%s | Elite Enterprizes",
  },
  description: DESCRIPTION,
  applicationName: "Elite Enterprizes",
  authors: [{ name: BUSINESS.legalName }],
  creator: BUSINESS.legalName,
  publisher: BUSINESS.legalName,
  category: "Automotive",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: BUSINESS.siteUrl,
    siteName: "Elite Enterprizes",
    title: "Elite Enterprizes — OEM & Aftermarket Auto Parts Sourcing",
    description: DESCRIPTION,
    images: [DEFAULT_SHARE_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Elite Enterprizes — OEM & Aftermarket Auto Parts Sourcing",
    description: DESCRIPTION,
    images: [DEFAULT_SHARE_IMAGE.url],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
};

// Organization, not AutoPartsStore: AutoPartsStore is a LocalBusiness (a physical store with a public
// address and opening hours). Elite Enterprizes is a remote sourcing business with no public storefront, so
// only facts shown on the site are stated here: name, legal name, website, phone and email.
const organizationJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${BUSINESS.siteUrl}/#organization`,
      name: BUSINESS.name,
      legalName: BUSINESS.legalName,
      alternateName: BUSINESS.formerName,
      url: BUSINESS.siteUrl,
      telephone: BUSINESS.phoneE164,
      sameAs: BUSINESS.socialProfiles.map((p) => p.url),
      areaServed: { "@type": "Country", name: "United States" },
      contactPoint: {
        "@type": "ContactPoint",
        telephone: BUSINESS.phoneE164,
        contactType: "sales",
        areaServed: "US",
        availableLanguage: "English",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${BUSINESS.siteUrl}/#website`,
      name: BUSINESS.name,
      url: BUSINESS.siteUrl,
      inLanguage: "en-US",
      publisher: { "@id": `${BUSINESS.siteUrl}/#organization` },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`scroll-smooth ${sourceSans.variable} ${barlow.variable}`}>
      <head>
        {/* Google Tag Manager, in <head> as the Google Ads team asked. Skipped on private quotation
            links (/quote/…, the URL holds the customer's token) and the staff dashboard. Inline on
            purpose so it is in the initial HTML <head>. */}
        {/* eslint-disable-next-line @next/next/next-script-for-ga */}
        <script
          id="gtm-head"
          dangerouslySetInnerHTML={{
            __html: `if(!/^\\/(quote|admin)(\\/|$)/.test(location.pathname)){(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');}`,
          }}
        />
      </head>
      <body className="min-h-screen bg-white font-sans text-zinc-900 antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-brand-600 focus:px-4 focus:py-2 focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        <ReviewTrustBar />
        <Navbar makes={MAKES.map(({ name, slug }) => ({ name, slug }))} />
        <CallTracker />
        <EngagementTracker />
        <AttributionTracker />
        <main id="main-content">
          {children}
        </main>
        <Footer />
        <MobileCallBar />
        <FloatingCall />
        {/* Off unless AI_SUPPORT_ASSISTANT=on (lib/ai/config.ts); with the flag off nothing is rendered or loaded. */}
        {readAiFlags(process.env).supportAssistant && <SupportAssistant />}

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />

        <Analytics />
      </body>
    </html>
  );
}
