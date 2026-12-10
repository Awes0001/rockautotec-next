import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import PolicyPage from "@/components/policy-page";
import SmsTermsContent from "@/components/sms-terms-content";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "SMS Terms & Conditions",
    description: "Optional Elite Enterprizes texts for customer care and order updates. Message frequency varies; msg & data rates may apply. Reply STOP to opt out.",
    path: "/sms-terms",
  }),
};

export default function SmsTermsPage() {
  return (
    <PolicyPage
      path="/sms-terms"
      updated="December 7, 2026"
      title="SMS Terms & Conditions"
      intro="How Elite Enterprizes (RockAutoTec LLC) uses text messages, how to opt in and out, and how we keep records of your choice. These terms are also part of our Terms & Conditions."
      sections={[{ id: "sms-terms", label: "SMS Terms" }]}
    >
      <SmsTermsContent headingLevel="h2" />
    </PolicyPage>
  );
}
