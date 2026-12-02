// Policy figures used across the Shipping, Return & Replacement, Refund, Warranty and Terms pages.
//
// Keeping them here means every page states the same numbers. Values marked
// "OWNER TO CONFIRM" are operational commitments the business must confirm before launch
// (see docs/owner-confirmations.md). Changing a value here updates every policy page.

export const POLICY = {
  // Processing and transit times are NOT published as fixed figures: there are no supplier dispatch
  // records yet to support a general estimate, so each quotation states its own expected dispatch
  // and delivery timeline (see app/shipping/page.tsx). Add a general estimate only once supplier
  // dispatch data supports it.
  /** Calendar days after delivery to report a wrong, damaged or missing part. OWNER TO CONFIRM. */
  reportIssueDays: 7,
  /** Calendar days after delivery to report a part that doesn't fit because of our fitment error
   *  (Fitment Guarantee and Returns pages). Confirmed by the owner, December 2026. */
  fitmentReportDays: 7,
  /** Days after delivery to request a change-of-mind return (RMA). OWNER TO CONFIRM. */
  returnWindowDays: 30,
  /** Days to ship an authorized return back after the RMA is issued. OWNER TO CONFIRM. */
  rmaShipBackDays: 14,
  /** Maximum restocking fee for change-of-mind returns; the exact fee is shown in the quotation. OWNER TO CONFIRM. */
  maxRestockingFeePercent: 20,
  /** Business days to issue an approved refund after the return is inspected. OWNER TO CONFIRM. */
  refundIssueDays: 5,
  /** Days after an unresolved delivery exception before we open a carrier claim/trace. OWNER TO CONFIRM. */
  carrierTraceDays: 5,
  /** Target first response to emails/messages, in business hours. OWNER TO CONFIRM. */
  responseTarget: "1 business day",
  /** Target resolution of a written escalation. OWNER TO CONFIRM. */
  escalationTarget: "5 business days",
  /** Customer service hours. null = not yet confirmed (pages then say "during business hours"). OWNER TO CONFIRM. */
  businessHours: null as string | null,
  /** Registered business mailing address. null = not yet provided; never invent one. OWNER TO PROVIDE. */
  mailingAddress: null as string | null,
  /** Carriers named in the shipping policy (examples, not a promise that every order uses each). */
  carriers: ["FedEx", "UPS", "USPS"],
} as const;

/** Text used where hours are referenced, honest while hours are unconfirmed. */
export const HOURS_TEXT = POLICY.businessHours ?? "during business hours";
