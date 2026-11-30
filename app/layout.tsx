import type { Metadata, Viewport } from "next";
import { Barlow_Condensed, Inter } from "next/font/google";
import Analytics from "@/components/analytics";
import "./globals.css";
import Navbar from "@/components/navbar";
import ReviewTrustBar from "@/components/review-trust-bar";
import Footer from "@/components/footer";
import MobileCallBar from "@/components/mobile-call-bar";
import FloatingCall from "@/components/floating-call";
import CallTracker from "@/components/call-tracker";
import { BUSINESS } from "@/lib/business";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const barlow = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-barlow",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#e10600",
};

const DESCRIPTION =
  "RockAutoTec sources OEM and aftermarket auto parts for mechanics, repair shops, fleets and vehicle owners across the US. Every part is VIN-checked and quoted individually — call 1-844-408-3004 or request a quote.";

export const metadata: Metadata = {
  metadataBase: new URL(BUSINESS.siteUrl),
  title: {
    default: "RockAutoTec — OEM & Aftermarket Auto Parts Sourcing",
    template: "%s | RockAutoTec",
  },
  description: DESCRIPTION,
  applicationName: "RockAutoTec",
  authors: [{ name: BUSINESS.legalName }],
  creator: BUSINESS.legalName,
  publisher: BUSINESS.legalName,
  category: "Automotive",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: BUSINESS.siteUrl,
    siteName: "RockAutoTec",
    title: "RockAutoTec — OEM & Aftermarket Auto Parts Sourcing",
    description: DESCRIPTION,
    images: [{ url: "/images/hero-performance-garage.webp", width: 1600, height: 1067, alt: "Performance car in a workshop garage" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "RockAutoTec — OEM & Aftermarket Auto Parts Sourcing",
    description: DESCRIPTION,
    images: ["/images/hero-performance-garage.webp"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "AutoPartsStore",
  name: BUSINESS.name,
  legalName: BUSINESS.legalName,
  url: BUSINESS.siteUrl,
  telephone: BUSINESS.phoneE164,
  email: BUSINESS.email,
  areaServed: "US",
  contactPoint: {
    "@type": "ContactPoint",
    telephone: BUSINESS.phoneE164,
    email: BUSINESS.email,
    contactType: "sales",
    areaServed: "US",
    availableLanguage: "English",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`scroll-smooth ${inter.variable} ${barlow.variable}`}>
      <body className="min-h-screen bg-white font-sans text-zinc-900 antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-brand-600 focus:px-4 focus:py-2 focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        <ReviewTrustBar />
        <Navbar />
        <CallTracker />
        <main id="main-content">
          {children}
        </main>
        <Footer />
        <MobileCallBar />
        <FloatingCall />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />

        <Analytics />
      </body>
    </html>
  );
}
