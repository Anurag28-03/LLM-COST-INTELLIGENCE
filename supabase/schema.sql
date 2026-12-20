create extension if not exists pgcrypto;
create table if not exists public.reports (
  id uuid primary key default gen_random_uuid(),
  workloads jsonb not null,
  result jsonb not null,
  created_at timestamptz not null default now()
);
create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  report_id uuid references public.reports(id) on delete set null,
  email text not null,
  company text,
  role text,
  spend_band text,
  created_at timestamptz not null default now()
);
alter table public.reports enable row level security;
alter table public.leads enable row level security;
-- No anonymous table policies. Access through server-side service role only.
