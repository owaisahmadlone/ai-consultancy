-- Synaptiq - Supabase schema for the project request intake form.
-- Run this in the Supabase SQL editor (or via the CLI) to provision the table.
--
-- Security model: the public website only needs to INSERT leads using the
-- anon key. We enable Row Level Security and add an insert-only policy so the
-- browser can create rows but can never read, update, or delete them. Read
-- access happens only from the Supabase dashboard or a trusted service role.

create extension if not exists "pgcrypto";

create table if not exists public.project_requests (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),

  services text[] not null,
  description text not null,
  goal text not null,
  current_stack text,
  data_availability text not null,
  project_type text not null,
  budget text not null,
  timeline text not null,

  name text not null,
  email text not null,
  company text,
  role text,
  website text,

  status text not null default 'new'
);

alter table public.project_requests enable row level security;

-- Allow anonymous + authenticated visitors to submit (INSERT only).
drop policy if exists "Allow public inserts" on public.project_requests;
create policy "Allow public inserts"
  on public.project_requests
  for insert
  to anon, authenticated
  with check (true);

-- No SELECT/UPDATE/DELETE policies are defined on purpose, so leads are
-- write-only from the browser. Use the dashboard or a service role to read them.

create index if not exists project_requests_created_at_idx
  on public.project_requests (created_at desc);
