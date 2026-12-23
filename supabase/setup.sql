-- =============================================================
-- Design Hub dashboard — Supabase setup
-- Run once in Supabase → SQL Editor → New query → Run, then run roles.sql.
-- Before running: replace YOUR_EMAIL@example.com (last line) with the
-- email you will log in to the dashboard with.
-- =============================================================

-- 1) Site content: one row per section (projects, services, texts, …)
create table if not exists public.site_content (
  key        text primary key,
  data       jsonb not null,
  updated_at timestamptz not null default now()
);

-- 2) Who may edit: emails listed here
create table if not exists public.admins (
  email text primary key
);

alter table public.site_content enable row level security;
alter table public.admins enable row level security;

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admins where email = auth.jwt() ->> 'email')
$$;

drop policy if exists "content: public read" on public.site_content;
create policy "content: public read" on public.site_content
  for select using (true);

drop policy if exists "content: admins write" on public.site_content;
create policy "content: admins write" on public.site_content
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "admins: read self" on public.admins;
create policy "admins: read self" on public.admins
  for select to authenticated using (email = auth.jwt() ->> 'email');

-- 3) Public bucket for uploaded images and videos
insert into storage.buckets (id, name, public)
values ('media', 'media', true)
on conflict (id) do update set public = true;

drop policy if exists "media: public read" on storage.objects;
create policy "media: public read" on storage.objects
  for select using (bucket_id = 'media');

drop policy if exists "media: admins insert" on storage.objects;
create policy "media: admins insert" on storage.objects
  for insert to authenticated with check (bucket_id = 'media' and public.is_admin());

drop policy if exists "media: admins update" on storage.objects;
create policy "media: admins update" on storage.objects
  for update to authenticated using (bucket_id = 'media' and public.is_admin());

drop policy if exists "media: admins delete" on storage.objects;
create policy "media: admins delete" on storage.objects
  for delete to authenticated using (bucket_id = 'media' and public.is_admin());

-- 4) Your admin email (change this!)
insert into public.admins (email) values ('YOUR_EMAIL@example.com')
on conflict do nothing;
