-- Run this in Supabase Dashboard > SQL Editor.
create table if not exists public.plumbing_bookings (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null,
  email text not null,
  phone text not null,
  street_address text not null,
  city text not null,
  region_postal text not null,
  service text not null,
  message text not null default '',
  status text not null default 'new' check (status in ('new','contacted','scheduled','completed','cancelled')),
  created_at timestamptz not null default now()
);

alter table public.plumbing_bookings enable row level security;

-- Public visitors can submit a booking; they cannot read or modify bookings.
drop policy if exists "Public can submit plumbing bookings" on public.plumbing_bookings;
create policy "Public can submit plumbing bookings"
on public.plumbing_bookings for insert
to anon
with check (
  length(trim(customer_name)) between 2 and 120
  and length(trim(email)) between 5 and 254
  and length(trim(phone)) between 7 and 40
  and length(trim(street_address)) between 4 and 250
  and length(trim(city)) between 2 and 120
  and length(trim(region_postal)) between 2 and 120
  and length(trim(service)) between 2 and 120
  and length(message) <= 3000
);

-- No SELECT policy is intentionally created for anonymous visitors.
