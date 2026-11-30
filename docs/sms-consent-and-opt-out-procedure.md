# SMS Consent & Opt-Out Procedure (internal — RingCentral / TCR)

## Opt-in

- **Website:** the SMS checkbox is optional, unchecked by default and separate from accepting a quote.
  A ticked box is stored as **Pending confirmation** — not consent yet.
- **Confirmation (double opt-in):** send the single confirmation text shown on *Dashboard → SMS consent*
  from RingCentral. Only when the customer replies **YES**, record it with *Record a YES reply* (reply text,
  time received in Central Time, optional RingCentral reference, and tick that you checked it in RingCentral).
- **Verbal:** read the on-screen script word for word on a call and record it only if the customer clearly agrees.
- Until a number shows **Opted in**, send nothing except the one confirmation text.

## What we may send

Customer care, order updates, delivery notifications and replies to the customer's questions only.
No marketing messages. Do not claim the campaign is "approved" or "registered" until RingCentral/TCR
actually confirms it.

## Opt-out (STOP)

- RingCentral handles the STOP keyword automatically. In addition, every STOP (or "stop texting me",
  "unsubscribe", etc., by text, phone or email) must be logged on *Dashboard → SMS consent* as **Opted out**
  the same business day.
- After an opt-out, send nothing further except a single opt-out confirmation (RingCentral sends this).
- A number can only be opted back in by a new opt-in (web form + YES reply, or verbal on a call).

## HELP

Reply with the business name, the support number 1-844-408-3004 and email support@rockautotec.com, and
"Reply STOP to opt out."

## Records

The consent ledger keeps every opt-in, confirmation and opt-out with time, method, wording version, IP (web),
the agent who recorded it and the YES-reply evidence. Never delete or edit ledger entries; add a new entry instead.

## Known gap

STOP replies are not yet synced automatically from RingCentral into the ledger (manual logging above).
A RingCentral webhook integration can automate this later.
