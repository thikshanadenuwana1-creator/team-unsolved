-- TEAM UNSOLVED — Supabase schema and secure policies
-- This file is aligned with the corrected Supabase setup:
-- public.admin_users(user_id, active) and public.is_team_admin().
-- IMPORTANT: The live Supabase database has already been configured.
-- Do NOT run this file again on the live project unless you intentionally
-- review it as a migration. It is included as the corrected project schema.

create extension if not exists pgcrypto;

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  active boolean not null default true
);

create or replace function public.is_team_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.admin_users au
    where au.user_id = (select auth.uid())
      and au.active = true
  );
$$;

create table if not exists public.applications (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  nickname text not null,
  tiktok_username text not null,
  age integer not null check (age between 5 and 120),
  dob date not null,
  tiktok_url text not null,
  preferred_role text check (preferred_role in ('leader', 'member')),
  admin_name text,
  logo_name text,
  status text not null default 'pending'
    check (status in ('pending', 'accepted', 'rejected')),
  final_role text check (final_role in ('leader', 'member')),
  created_at timestamptz not null default now()
);

create table if not exists public.profiles (
  id uuid primary key default gen_random_uuid(),
  application_id uuid references public.applications(id) on delete cascade,
  display_name text not null,
  role text not null check (role in ('leader', 'member')),
  logo_url text,
  public_note text,
  published boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.settings (
  key text primary key,
  value text
);

insert into public.settings (key, value) values
  ('group_link_1', ''),
  ('group_link_2', '')
on conflict (key) do nothing;

alter table public.admin_users enable row level security;
alter table public.applications enable row level security;
alter table public.profiles enable row level security;
alter table public.settings enable row level security;

-- Remove the old permissive policy names shipped in the original ZIP.
drop policy if exists "anyone can submit an application" on public.applications;
drop policy if exists "admins can read applications" on public.applications;
drop policy if exists "admins can update applications" on public.applications;
drop policy if exists "public reads published profiles" on public.profiles;
drop policy if exists "admins read all profiles" on public.profiles;
drop policy if exists "admins manage profiles" on public.profiles;
drop policy if exists "admins update profiles" on public.profiles;
drop policy if exists "admins delete profiles" on public.profiles;
drop policy if exists "public reads settings" on public.settings;
drop policy if exists "admins write settings" on public.settings;
drop policy if exists "admins update settings" on public.settings;
drop policy if exists "admins read own admin record" on public.admin_users;

create policy "admins read own admin record"
  on public.admin_users for select to authenticated
  using (user_id = (select auth.uid()));

create policy "public can submit applications"
  on public.applications for insert to anon, authenticated
  with check (status = 'pending' and final_role is null);

create policy "team admins read applications"
  on public.applications for select to authenticated
  using ((select public.is_team_admin()));

create policy "team admins update applications"
  on public.applications for update to authenticated
  using ((select public.is_team_admin()))
  with check ((select public.is_team_admin()));

create policy "public reads published profiles"
  on public.profiles for select to anon
  using (published = true);

create policy "team admins read profiles"
  on public.profiles for select to authenticated
  using ((select public.is_team_admin()));

create policy "team admins insert profiles"
  on public.profiles for insert to authenticated
  with check ((select public.is_team_admin()));

create policy "team admins update profiles"
  on public.profiles for update to authenticated
  using ((select public.is_team_admin()))
  with check ((select public.is_team_admin()));

create policy "team admins delete profiles"
  on public.profiles for delete to authenticated
  using ((select public.is_team_admin()));

create policy "public reads settings"
  on public.settings for select to anon, authenticated
  using (true);

create policy "team admins insert settings"
  on public.settings for insert to authenticated
  with check ((select public.is_team_admin()));

create policy "team admins update settings"
  on public.settings for update to authenticated
  using ((select public.is_team_admin()))
  with check ((select public.is_team_admin()));

insert into storage.buckets (id, name, public)
values ('logos', 'logos', true)
on conflict (id) do nothing;

drop policy if exists "public can view logos" on storage.objects;
drop policy if exists "admins can upload logos" on storage.objects;
drop policy if exists "admins can delete logos" on storage.objects;

create policy "public can view team logos"
  on storage.objects for select to anon, authenticated
  using (bucket_id = 'logos');

create policy "team admins upload logos"
  on storage.objects for insert to authenticated
  with check (bucket_id = 'logos' and (select public.is_team_admin()));

create policy "team admins update logos"
  on storage.objects for update to authenticated
  using (bucket_id = 'logos' and (select public.is_team_admin()))
  with check (bucket_id = 'logos' and (select public.is_team_admin()));

create policy "team admins delete logos"
  on storage.objects for delete to authenticated
  using (bucket_id = 'logos' and (select public.is_team_admin()));
