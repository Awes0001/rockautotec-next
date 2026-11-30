-- 0003: customer reviews.
--
-- Additive only: creates one new table and its indexes. Nothing existing is changed, so it is safe
-- to apply to a database that already contains 0001 and 0002 data.
--
-- Rules enforced here and in lib/server/reviews.ts:
--   * Every review starts as 'pending' and is published only after a staff member approves it.
--   * verified_purchase can only be true when the review is linked to a real order (order_id).
--     The server links an order only when the order number and email match an order that is paid
--     and has shipped or been delivered.
--   * The reviewer's email is stored for verification and follow-up only and is never published;
--     only display_name (first name + last initial) is shown.

create table customer_reviews (
  id                 uuid primary key default gen_random_uuid(),
  display_name       text not null,
  email              text not null,
  rating             smallint not null check (rating between 1 and 5),
  title              text,
  body               text not null,
  vehicle            text,
  part_purchased     text,
  order_number       text,
  order_id           uuid references orders (id) on delete set null,
  verified_purchase  boolean not null default false,
  consent_to_publish boolean not null check (consent_to_publish),
  status             text not null default 'pending'
                     check (status in ('pending', 'approved', 'rejected')),
  moderation_note    text,
  submitted_ip       text,
  submitted_at       timestamptz not null default now(),
  reviewed_at        timestamptz,
  reviewed_by        uuid references staff_users (id) on delete set null,
  constraint customer_reviews_verified_requires_order check (not verified_purchase or order_id is not null)
);

create index customer_reviews_public_idx on customer_reviews (status, submitted_at desc);
create index customer_reviews_order_idx on customer_reviews (order_id);
