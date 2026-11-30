# Payment Verification & Refund Procedure (internal — Payment Agents)

The website never collects card data. Payments and refunds are handled by authorized Payment Agents
through the payment provider's own systems, and then recorded in the dashboard.

## Taking payment

1. A customer accepts a quotation → the order appears as **Pending review / Payment pending**.
2. Contact the customer using the phone/email on the order. Take payment only through the payment
   provider's secure tools (for example a payment link sent by the provider, or the provider's virtual
   terminal). Card details are entered **directly into the provider's system** — never written down,
   typed into notes, emails, chats, spreadsheets or our dashboard, and never repeated back in full.
3. Never ask the customer to email or text card details. If they send them anyway, do not use them:
   delete the message, tell the customer, and take payment through the provider instead.
4. In the provider's portal, confirm the transaction is **approved/settled** for the correct amount.
5. In the dashboard → Order → *Record verified payment*: amount, provider, provider transaction reference,
   date, and tick "I verified this in the provider's system". The dashboard refuses card-like numbers and
   duplicate references, and an order can only be confirmed once the full amount is verified.
6. Confirm the order → the customer is emailed automatically.

## Refunds

1. Confirm the refund is due under the Refund / Return & Replacement / Warranty policy (and the amount,
   including any disclosed restocking fee).
2. Issue the refund **in the provider's portal to the original payment method**. Never refund to a
   different card, by cash, or by other means.
3. Record it in the dashboard as a refund with the provider's refund reference.
4. Email the customer the amount, date and reference (target: within the policy's refund timing).

## Rules

- No fake or manual "paid" status: an order is paid only when a verified provider transaction is recorded.
- Do not claim PCI certification, processor approval or "bank-level security" in customer communications
  unless the owner has confirmed it in writing.
- Payment provider: confirm which provider (Kurv or other) and the exact payment method (payment link vs.
  virtual terminal) with the owner — this determines the PCI self-assessment the business must complete.
