-- Run this SQL in your Supabase SQL Editor to create the bookings table.
create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  booking_ref text not null unique,
  submitted_ist text not null,
  session_mode text not null,
  session_type text not null,
  session_fee text not null,
  topic text not null,
  language text not null,
  name text not null,
  preferred_time text not null,
  city text not null,
  email text not null,
  question text,
  receipt_link text not null,
  receipt_file_id text not null,
  receipt_file_name text not null,
  receipt_mime_type text not null,
  receipt_size_bytes integer not null,
  supabase_storage_path text,
  status text not null default 'Pending'
);

alter table public.bookings enable row level security;

-- Keep public anon access locked down; server route uses SUPABASE_SERVICE_ROLE_KEY.
create policy "No public access to bookings"
  on public.bookings
  for all
  using (false)
  with check (false);
