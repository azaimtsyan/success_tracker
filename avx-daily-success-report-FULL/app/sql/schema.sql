-- AVX Daily Success Report — Supabase schema (v2, with per-user auth)
-- Run this once in the Supabase SQL editor for your project.
-- If you ran the v1 schema before (no user_id column), drop the old
-- table first: drop table if exists daily_entries;

create table if not exists daily_entries (
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  date date not null,
  status text not null check (status in ('yes','no')),
  reasons text[] default '{}',
  notes text default '',
  updated_at timestamptz default now(),
  primary key (user_id, date)
);

alter table daily_entries enable row level security;

-- Each signed-in user can only ever see/write their own rows.
create policy "individuals manage own rows" on daily_entries
  for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- Helpful index for date-range queries (year/quarter views).
create index if not exists daily_entries_user_date_idx on daily_entries (user_id, date);
