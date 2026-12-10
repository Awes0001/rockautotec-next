"use client";

import { usePathname } from "next/navigation";
import Script from "next/script";
import { GoogleAnalytics, GoogleTagManager } from "@next/third-parties/google";
import { CLARITY_ID, GA4_ID, GTM_ID } from "@/lib/analytics-events";

/**
 * Google Analytics, Google Ads, Google Tag Manager and Microsoft Clarity tags for public pages. Not loaded on private
 * quotation links (their URL contains the customer's secret token) or on the
 * staff dashboard, so neither ever reaches a third party.
 */
export default function Analytics() {
  const pathname = usePathname() ?? "";
  if (pathname.startsWith("/quote/") || pathname.startsWith("/admin")) return null;
  // Clarity session recording is skipped when the browser sends a Global Privacy Control signal.
  const gpc = typeof navigator !== "undefined" && (navigator as { globalPrivacyControl?: unknown }).globalPrivacyControl === true;
  return (
    <>
      <GoogleTagManager gtmId={GTM_ID} />
      <GoogleAnalytics gaId={GA4_ID} />
      <Script src="https://www.googletagmanager.com/gtag/js?id=AW-18132637023" strategy="afterInteractive" />
      <Script id="google-ads-tag" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){window.dataLayer.push(arguments);}
          window.gtag = window.gtag || gtag;
          window.gtag('js', new Date());
          window.gtag('config', 'AW-18132637023');
        `}
      </Script>
      {!gpc && (
        <Script id="microsoft-clarity" strategy="lazyOnload">
          {`
            (function(c,l,a,r,i,t,y){
              c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
              t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
              y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "${CLARITY_ID}");
          `}
        </Script>
      )}
    </>
  );
}
