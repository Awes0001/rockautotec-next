-- RockAutoTec operations schema: staff auth, customers, SMS consent,
-- quote requests, customer quotations, order requests, manual payments,
-- and an append-only audit log.
--
-- Money is stored as integer cents. No card numbers, CVV, or other
-- cardholder data are ever stored — payments are collected by staff through
-- the payment provider and only a provider reference is recorded here.

create table staff_users (
  id              uuid primary key default gen_random_uuid(),
  email           text not null,
  full_name       text not null,
  password_hash   text not null,
  roles           text[] not null,
  active          boolean not null default true,
  failed_logins   integer not null default 0,
  locked_until    timestamptz,
  last_login_at   timestamptz,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now(),
  constraint staff_roles_valid check (
    cardinality(roles) > 0
    and roles <@ array['owner', 'sales', 'payment', 'shipping']::text[]
  )
);
create unique index staff_users_email_key on staff_users (lower(email));

create table staff_sessions (
  id           uuid primary key default gen_random_uuid(),
  staff_id     uuid not null references staff_users (id) on delete cascade,
  token_hash   text not null unique,
  created_at   timestamptz not null default now(),
  expires_at   timestamptz not null,
  revoked_at   timestamptz,
  ip           text,
  user_agent   text
);
create index staff_sessions_staff_idx on staff_sessions (staff_id);

create table customers (
  id          uuid primary key default gen_random_uuid(),
  first_name  text not null,
  last_name   text not null,
  email       text not null,
  phone       text,
  company     text,
  notes       text,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);
create unique index customers_email_key on customers (lower(email));

create table customer_vehicles (
  id           uuid primary key default gen_random_uuid(),
  customer_id  uuid not null references customers (id) on delete cascade,
  year         text,
  make         text,
  model        text,
  trim         text,
  engine       text,
  vin          text,
  created_at   timestamptz not null default now()
);
create index customer_vehicles_customer_idx on customer_vehicles (customer_id);

-- Append-only SMS consent ledger. A phone's current status is its most
-- recent row. Kept separate from ordinary contact details on purpose.
create table sms_consent_events (
  id              uuid primary key default gen_random_uuid(),
  phone_e164      text not null,
  customer_id     uuid references customers (id) on delete set null,
  status          text not null check (status in ('opted_in', 'opted_out')),
  method          text not null check (method in ('web_form', 'verbal', 'sms_keyword', 'staff_update')),
  source          text not null,
  consent_text    text,
  consent_version text,
  recorded_by     uuid references staff_users (id) on delete set null,
  ip              text,
  user_agent      text,
  notes           text,
  created_at      timestamptz not null default now()
);
create index sms_consent_phone_idx on sms_consent_events (phone_e164, created_at desc);

create table quote_requests (
  id              uuid primary key default gen_random_uuid(),
  reference       text not null unique,
  customer_id     uuid not null references customers (id),
  vehicle_id      uuid references customer_vehicles (id) on delete set null,
  part_requested  text not null,
  source          text not null,
  message         text,
  status          text not null default 'new'
                  check (status in ('new', 'in_progress', 'quoted', 'closed')),
  assigned_to     uuid references staff_users (id) on delete set null,
  ip              text,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);
create index quote_requests_status_idx on quote_requests (status, created_at desc);

create table quotes (
  id                   uuid primary key default gen_random_uuid(),
  quote_number         text not null unique,
  customer_id          uuid not null references customers (id),
  request_id           uuid references quote_requests (id) on delete set null,
  status               text not null default 'draft'
                       check (status in ('draft', 'sent', 'accepted', 'revoked')),
  version              integer not null default 1,
  token_hash           text unique,
  part_name            text not null,
  sku                  text,
  image_url            text,
  description          text,
  vehicle_year         text,
  vehicle_make         text,
  vehicle_model        text,
  vehicle_trim         text,
  vehicle_engine       text,
  vin                  text,
  vin_required         boolean not null default false,
  quantity             integer not null check (quantity between 1 and 999),
  unit_price_cents     integer not null check (unit_price_cents >= 0),
  shipping_cents       integer not null default 0 check (shipping_cents >= 0),
  tax_cents            integer not null default 0 check (tax_cents >= 0),
  discount_cents       integer not null default 0 check (discount_cents >= 0),
  total_cents          integer not null check (total_cents >= 0),
  expires_at           timestamptz not null,
  -- Internal only: never rendered on customer-facing pages or emails.
  internal_notes       text,
  supplier_cost_cents  integer check (supplier_cost_cents >= 0),
  created_by           uuid references staff_users (id) on delete set null,
  sent_at              timestamptz,
  accepted_at          timestamptz,
  revoked_at           timestamptz,
  created_at           timestamptz not null default now(),
  updated_at           timestamptz not null default now()
);
create index quotes_customer_idx on quotes (customer_id);
create index quotes_status_idx on quotes (status, created_at desc);

create table quote_versions (
  id          uuid primary key default gen_random_uuid(),
  quote_id    uuid not null references quotes (id) on delete cascade,
  version     integer not null,
  snapshot    jsonb not null,
  created_by  uuid references staff_users (id) on delete set null,
  created_at  timestamptz not null default now(),
  unique (quote_id, version)
);

create table orders (
  id                   uuid primary key default gen_random_uuid(),
  order_number         text not null unique,
  -- One order per quotation: the database rejects duplicate submissions.
  quote_id             uuid not null unique references quotes (id),
  quote_version        integer not null,
  customer_id          uuid not null references customers (id),
  status               text not null default 'pending_review'
                       check (status in ('pending_review', 'confirmed', 'processing',
                                         'shipped', 'delivered', 'cancelled')),
  payment_status       text not null default 'pending'
                       check (payment_status in ('pending', 'paid', 'refunded')),
  -- Snapshot of what the customer accepted; never recalculated.
  part_name            text not null,
  sku                  text,
  description          text,
  quantity             integer not null,
  unit_price_cents     integer not null,
  shipping_cents       integer not null,
  tax_cents            integer not null,
  discount_cents       integer not null,
  total_cents          integer not null,
  vehicle              jsonb not null,
  contact_phone        text not null,
  billing_address      jsonb not null,
  shipping_address     jsonb not null,
  customer_notes       text,
  tracking_carrier     text,
  tracking_number      text,
  shipped_at           timestamptz,
  delivered_at         timestamptz,
  confirmed_at         timestamptz,
  confirmed_by         uuid references staff_users (id) on delete set null,
  cancelled_at         timestamptz,
  cancel_reason        text,
  submitted_ip         text,
  created_at           timestamptz not null default now(),
  updated_at           timestamptz not null default now(),
  constraint orders_confirm_requires_payment check (
    status in ('pending_review', 'cancelled') or payment_status in ('paid', 'refunded')
  )
);
create index orders_customer_idx on orders (customer_id);
create index orders_status_idx on orders (status, created_at desc);

-- Manual payment verification records. Holds only the provider's transaction
-- reference — never card numbers, CVV, or expiry dates.
create table payments (
  id                  uuid primary key default gen_random_uuid(),
  order_id            uuid not null references orders (id),
  kind                text not null check (kind in ('payment', 'refund')),
  amount_cents        integer not null check (amount_cents > 0),
  provider            text not null,
  provider_reference  text not null,
  paid_at             timestamptz not null,
  verified_by         uuid not null references staff_users (id),
  notes               text,
  created_at          timestamptz not null default now()
);
create index payments_order_idx on payments (order_id);
create unique index payments_reference_key on payments (provider, provider_reference, kind);

create table audit_logs (
  id           bigint generated always as identity primary key,
  actor_type   text not null check (actor_type in ('staff', 'customer', 'system')),
  actor_id     uuid,
  actor_label  text,
  action       text not null,
  entity_type  text,
  entity_id    text,
  details      jsonb,
  ip           text,
  created_at   timestamptz not null default now()
);
create index audit_logs_created_idx on audit_logs (created_at desc);
create index audit_logs_entity_idx on audit_logs (entity_type, entity_id);

create table rate_limits (
  key           text primary key,
  window_start  timestamptz not null,
  hits          integer not null
);
