import type { Metadata } from "next";
import QuoteFlowRedirect from "@/components/quote-flow-redirect";

export const metadata: Metadata = { title: "Cart", robots: { index: false } };

export default function CartPage() {
  return <QuoteFlowRedirect source="cart" />;
}
