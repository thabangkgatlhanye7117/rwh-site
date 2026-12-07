-- RWH · Supabase schema. Run this once in the Supabase SQL Editor.
-- SECURITY MODEL: RLS is ON for every table. The website reads and writes through
-- server-side code using the service-role key (which bypasses RLS). The public
-- "anon" key can only read runs, marathons and marathon photos, and can NOT read
-- the members or email_log tables at all, so emails can never leak through the browser.

create extension if not exists "pgcrypto";

-- ───────── members ─────────
create table if not exists public.members (
  id                   uuid primary key default gen_random_uuid(),
  first_name           text not null check (char_length(first_name) between 1 and 40),
  email                text not null,
  photo_url            text,
  why_i_run            text check (why_i_run is null or char_length(why_i_run) <= 140),
  marketing_consent    boolean not null default false,
  marketing_consent_at timestamptz,
  display_consent      boolean not null default false,
  display_consent_at   timestamptz,
  status               text not null default 'pending' check (status in ('pending','approved','hidden')),
  unsubscribed_at      timestamptz,
  unsubscribe_token    text not null unique,
  created_at           timestamptz not null default now()
);
create unique index if not exists members_email_unique on public.members (lower(email));
create index if not exists members_public_idx on public.members (status, display_consent, created_at desc);

-- ───────── runs ─────────
create table if not exists public.runs (
  id            uuid primary key default gen_random_uuid(),
  run_date      timestamptz not null,           -- start date + time (enter in SAST, e.g. 2026-12-09 17:45+02)
  meeting_point text not null,
  maps_url      text,
  distance_km   numeric(5,1),
  pace_notes    text,
  notes         text,
  created_at    timestamptz not null default now()
);
create index if not exists runs_date_idx on public.runs (run_date);

-- ───────── marathons + gallery ─────────
create table if not exists public.marathons (
  id        uuid primary key default gen_random_uuid(),
  name      text not null,
  race_date date not null,
  location  text,
  info_url  text,
  notes     text
);
create index if not exists marathons_date_idx on public.marathons (race_date);

create table if not exists public.marathon_photos (
  id          uuid primary key default gen_random_uuid(),
  marathon_id uuid references public.marathons(id) on delete set null,
  image_url   text not null,
  caption     text,
  year        int,
  sort_order  int not null default 0
);

-- ───────── quote of the week ─────────
create table if not exists public.quote_of_week (
  id         uuid primary key default gen_random_uuid(),
  member_id  uuid references public.members(id) on delete set null,
  week_start date not null default current_date,
  quote      text not null check (char_length(quote) <= 140),  -- copied text, so it survives profile deletion
  is_active  boolean not null default true
);

-- ───────── email log (prevents duplicate sends) ─────────
create table if not exists public.email_log (
  id          uuid primary key default gen_random_uuid(),
  marathon_id uuid references public.marathons(id) on delete cascade,
  member_id   uuid references public.members(id) on delete cascade,
  kind        text not null check (kind in ('21d','7d','welcome')),
  sent_at     timestamptz not null default now(),
  unique (marathon_id, member_id, kind)
);

-- ───────── row level security ─────────
alter table public.members         enable row level security;
alter table public.email_log       enable row level security;
alter table public.quote_of_week   enable row level security;
alter table public.runs            enable row level security;
alter table public.marathons       enable row level security;
alter table public.marathon_photos enable row level security;

-- members, email_log, quote_of_week: NO policies on purpose. Only the server (service role) can touch them.
-- runs / marathons / photos: safe to read publicly.
drop policy if exists "public read runs" on public.runs;
create policy "public read runs" on public.runs for select to anon, authenticated using (true);
drop policy if exists "public read marathons" on public.marathons;
create policy "public read marathons" on public.marathons for select to anon, authenticated using (true);
drop policy if exists "public read marathon photos" on public.marathon_photos;
create policy "public read marathon photos" on public.marathon_photos for select to anon, authenticated using (true);

-- ───────── storage buckets ─────────
-- member-photos: written only by the server (service role). Public read, with random UUID file names.
-- marathon-photos: you upload gallery images here via the Supabase dashboard.
insert into storage.buckets (id, name, public)
values ('member-photos', 'member-photos', true), ('marathon-photos', 'marathon-photos', true)
on conflict (id) do nothing;
-- No insert/update/delete policies on storage.objects for anon: uploads from the browser are blocked.

-- ───────── optional: example data (delete if you do not want it) ─────────
-- insert into public.runs (run_date, meeting_point, distance_km, pace_notes)
-- values ('2026-12-09 17:45+02', 'Meeting point, Meadowlands Zone 2', 6, 'Easy pace, all levels');
-- insert into public.marathons (name, race_date, location, info_url)
-- values ('Example Marathon', '2027-02-21', 'City', 'https://example.com');
