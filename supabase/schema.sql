create extension if not exists pgcrypto;

create table if not exists public.audits (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  lead_email_hash text not null,
  lead_email text not null,
  lead_name text not null,
  company text not null,
  company_size text not null,
  email_confirmed_at timestamptz,
  confirmation_token_hash text,
  request_fingerprint text not null,
  input jsonb not null,
  result jsonb not null,
  monthly_spend numeric not null default 0,
  annual_savings numeric not null default 0
);

create index if not exists audits_created_at_idx on public.audits (created_at desc);
create index if not exists audits_email_hash_idx on public.audits (lead_email_hash);
create index if not exists audits_confirmation_token_idx on public.audits (confirmation_token_hash);
create index if not exists audits_request_fingerprint_idx on public.audits (request_fingerprint);

alter table public.audits enable row level security;

create policy "Public audit results are readable by id"
on public.audits for select
using (true);

-- Inserts and updates are performed with SUPABASE_SERVICE_ROLE_KEY from server actions only.
