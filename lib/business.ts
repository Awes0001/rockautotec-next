import { BUSINESS_PHONE_DISPLAY, BUSINESS_PHONE_TEL, BUSINESS_SMS_HREF } from "@/lib/quote";

export const BUSINESS = {
  /** Legal entity. Stays until the Wyoming name amendment is accepted; then update here (see docs/rebrand-elite-enterprizes.md). */
  legalName: "RockAutoTec LLC",
  /** Public-facing brand (exact spelling). */
  name: "Elite Enterprizes",
  /** Previous public brand, for search continuity (schema.org alternateName) and legal "formerly" notes only. */
  formerName: "RockAutoTec",
  /** One-line identity statement used wherever the legal entity must be named next to the brand. */
  identityLine: "Elite Enterprizes is a brand name used by RockAutoTec LLC, a Wyoming limited liability company.",
  phoneDisplay: BUSINESS_PHONE_DISPLAY,
  phoneTel: BUSINESS_PHONE_TEL,
  phoneE164: "+18444083004",
  /** Text link for the same number (owner confirmed Dec 27, 2026 that texts reach the team and are answered). */
  smsHref: BUSINESS_SMS_HREF,
  /**
   * Internal inbox for staff notifications (lib/server/email.ts). Not displayed on the website since
   * Dec 10, 2026 (owner decision); customers reach us by phone and the website forms.
   */
  email: "support@rockautotec.com",
  siteUrl: "https://www.rockautotec.com",
  /** Official profiles (schema.org sameAs and footer links). Add a profile only once it exists. */
  socialProfiles: [
    { name: "Facebook", url: "https://www.facebook.com/profile.php?id=61597425954780" },
    { name: "LinkedIn", url: "https://www.linkedin.com/company/109883104/" },
  ],
  /**
   * Registered office (Wyoming registered agent). Kept for records only: not displayed on the website
   * since Dec 10, 2026 (owner decision). It is not a store,
   * warehouse or pickup point, so it is never used as a LocalBusiness/storefront address or for
   * map/directory listings.
   */
  registeredOffice: {
    street: "30 N. Gould St.",
    city: "Sheridan",
    region: "WY",
    postalCode: "82801",
    country: "US",
  },
} as const;

/** Policy pages are dated so customers can tell which version applied to their order. */
export const POLICIES_UPDATED = "November 28, 2026";
