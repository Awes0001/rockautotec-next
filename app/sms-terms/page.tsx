import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import PolicyPage from "@/components/policy-page";
import SmsTermsContent from "@/components/sms-terms-content";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "SMS Terms & Conditions",
    description: "Optional RockAutoTec texts for customer care and order updates. Message frequency varies; msg & data rates may apply. Reply STOP to opt out, HELP for help.",
    path: "/sms-terms",
  }),
};

export default function SmsTermsPage() {
  return (
    <PolicyPage
      path="/sms-terms"
      title="SMS Terms & Conditions"
      intro="How RockAutoTec LLC uses text messages, how to opt in and out, and how we keep records of your choice. These terms are also part of our Terms & Conditions."
      sections={[{ id: "sms-terms", label: "SMS Terms" }]}
    >
      <div id="sms-terms" className="scroll-mt-32" />
      <SmsTermsContent headingLevel="none" />
    </PolicyPage>
  );
}
