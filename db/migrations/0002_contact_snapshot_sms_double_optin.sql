-- 0002: request contact snapshot and SMS double opt-in.
--
-- 0001_initial.sql is left unchanged because it has already been applied to a
-- database (the local test database). Everything here is additive and safe to
-- run on a database that already contains 0001 data.

-- --- Requests keep the details exactly as the customer submitted them ---
-- Public forms no longer overwrite an existing customer's name or phone. The
-- submitted values are stored on the request so staff can compare them with
-- the customer record before acting on them.
alter table quote_requests
  add column contact_first_name text,
  add column contact_last_name  text,
  add column contact_phone      text;

create index quote_requests_customer_idx on quote_requests (customer_id);

-- --- SMS double opt-in ---
-- A box ticked on a website form only proves that someone typed the number.
-- Web opt-ins are therefore recorded as 'pending_confirmation'. The number
-- becomes 'opted_in' only after the customer replies YES to a single
-- confirmation text, and that reply is recorded as its own 'sms_reply' event
-- with the evidence below. Verbal consent recorded by staff on a call is
-- unchanged.
alter table sms_consent_events drop constraint sms_consent_events_status_check;
alter table sms_consent_events add constraint sms_consent_events_status_check
  check (status in ('pending_confirmation', 'opted_in', 'opted_out'));

alter table sms_consent_events drop constraint sms_consent_events_method_check;
alter table sms_consent_events add constraint sms_consent_events_method_check
  check (method in ('web_form', 'verbal', 'sms_keyword', 'sms_reply', 'staff_update'));

alter table sms_consent_events
  -- The pending web opt-in this reply confirms.
  add column confirms_event_id uuid references sms_consent_events (id),
  -- The customer's reply exactly as shown in RingCentral, e.g. "YES".
  add column reply_text        text,
  -- When RingCentral received the reply (as shown in the message history).
  add column reply_received_at timestamptz,
  -- Optional RingCentral message/conversation reference.
  add column reply_reference   text;

-- A confirmation must carry its evidence and point at the opt-in it confirms.
alter table sms_consent_events add constraint sms_reply_requires_evidence check (
  method <> 'sms_reply' or (
    status = 'opted_in'
    and confirms_event_id is not null
    and reply_text is not null
    and reply_received_at is not null
    and recorded_by is not null
  )
);

-- New web-form opt-ins can never be 'opted_in' directly. NOT VALID applies the
-- rule to every new row without rewriting rows recorded before this migration
-- (those only exist in test databases created before double opt-in).
alter table sms_consent_events add constraint sms_web_optin_requires_confirmation
  check (method <> 'web_form' or status <> 'opted_in') not valid;

create unique index sms_consent_one_confirmation_per_optin
  on sms_consent_events (confirms_event_id) where confirms_event_id is not null;
