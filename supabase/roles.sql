-- =============================================================
-- Design Hub dashboard — user roles (run after setup.sql)
--   admin  : edits everything and manages users
--   editor : edits only the dashboard pages listed in `pages`
-- Page ids: home, projects, services, testimonials, team, texts, settings
-- =============================================================

alter table public.admins add column if not exists role  text   not null default 'admin';
alter table public.admins add column if not exists pages text[] not null default '{}';
alter table public.admins drop constraint if exists admins_role_check;
alter table public.admins add constraint admins_role_check check (role in ('admin', 'editor'));

-- Which dashboard page a content row belongs to.
create or replace function public.content_page(k text) returns text
language sql immutable as $$
  select case k
    when 'images'   then 'home'
    when 'sections' then 'home'
    when 'founders' then 'team'
    else k
  end
$$;

-- May the signed-in user write this content row?
create or replace function public.can_edit(k text) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.admins a
    where a.email = auth.jwt() ->> 'email'
      and (a.role = 'admin' or public.content_page(k) = any (a.pages))
  )
$$;

drop policy if exists "content: admins write" on public.site_content;
create policy "content: admins write" on public.site_content
  for all to authenticated
  using (public.can_edit(key))
  with check (public.can_edit(key));
