import type { Metadata } from "next";
import PolicyPage from "@/components/policy-page";
import SmsTermsContent from "@/components/sms-terms-content";

export const metadata: Metadata = {
  title: "SMS Terms & Conditions",
  description:
    "RockAutoTec SMS Terms: optional text messages for customer care, order and delivery updates. Message frequency varies, message and data rates may apply. Reply STOP to opt out, HELP for help.",
  alternates: { canonical: "/sms-terms" },
};

export default function SmsTermsPage() {
  return (
    <PolicyPage
      title="SMS Terms & Conditions"
      intro="How RockAutoTec LLC uses text messages, how to opt in and out, and how we keep records of your choice. These terms are also part of our Terms & Conditions."
      sections={[{ id: "sms-terms", label: "SMS Terms" }]}
    >
      <div id="sms-terms" className="scroll-mt-32" />
      <SmsTermsContent headingLevel="none" />
    </PolicyPage>
  );
}
