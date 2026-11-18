import type { Metadata } from "next";
import QuoteFlowRedirect from "@/components/quote-flow-redirect";

export const metadata: Metadata = { title: "Checkout", robots: { index: false } };

export default function CheckoutPage() {
  return <QuoteFlowRedirect source="checkout" />;
}
