import { BUSINESS_PHONE_DISPLAY, BUSINESS_PHONE_TEL } from "@/lib/quote";

export const BUSINESS = {
  legalName: "RockAutoTec LLC",
  name: "RockAutoTec",
  phoneDisplay: BUSINESS_PHONE_DISPLAY,
  phoneTel: BUSINESS_PHONE_TEL,
  phoneE164: "+18444083004",
  email: "support@rockautotec.com",
  siteUrl: "https://www.rockautotec.com",
  /** Official profiles (schema.org sameAs and footer links). Add a profile only once it exists. */
  socialProfiles: [
    { name: "Facebook", url: "https://www.facebook.com/profile.php?id=61597425954780" },
  ],
} as const;

/** Policy pages are dated so customers can tell which version applied to their order. */
export const POLICIES_UPDATED = "November 28, 2026";
