create table if not exists valentine_pages (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  theme text not null,
  to_name text not null,
  from_name text not null,
  message text not null,
  paid boolean not null default false,
  razorpay_order_id text,
  razorpay_payment_id text,
  created_at timestamptz not null default now()
);

create index if not exists idx_valentine_pages_slug on valentine_pages (slug);
