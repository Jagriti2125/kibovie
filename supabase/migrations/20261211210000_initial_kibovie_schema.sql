
-- ==========================================
-- KIBOVIE DATABASE FOUNDATION
-- Migration 001
-- ==========================================


-- 1. UPDATED-AT TIMESTAMP FUNCTION

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;


-- 2. PROFILES

create table if not exists public.profiles (
  id uuid primary key references auth.users(id)
    on delete cascade,

  full_name text,
  avatar_url text,
  preferred_name text,

  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);


-- 3. ONBOARDING RESPONSES

create table if not exists public.onboarding_responses (
  user_id uuid primary key references auth.users(id)
    on delete cascade,

  answers jsonb not null default '{}'::jsonb,

  current_step text not null default 'welcome',

  status text not null default 'in_progress'
    check (status in ('in_progress', 'completed')),

  started_at timestamptz not null default now(),
  completed_at timestamptz,

  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);


-- 4. LIFE BLUEPRINTS

create table if not exists public.life_blueprints (
  id uuid primary key default gen_random_uuid(),

  user_id uuid not null unique references auth.users(id)
    on delete cascade,

  content jsonb not null default '{}'::jsonb,

  status text not null default 'draft'
    check (status in ('draft', 'approved')),

  approved_at timestamptz,

  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);


-- 5. AUTOMATIC UPDATED-AT TRIGGERS

create trigger profiles_updated_at
before update on public.profiles
for each row execute function public.set_updated_at();

create trigger onboarding_updated_at
before update on public.onboarding_responses
for each row execute function public.set_updated_at();

create trigger blueprints_updated_at
before update on public.life_blueprints
for each row execute function public.set_updated_at();


-- 6. AUTOMATIC PROFILE CREATION AFTER SIGNUP

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, full_name)
  values (
    new.id,
    new.raw_user_meta_data ->> 'full_name'
  );

  return new;
end;
$$;

create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();


-- 7. ENABLE ROW LEVEL SECURITY

alter table public.profiles enable row level security;
alter table public.onboarding_responses enable row level security;
alter table public.life_blueprints enable row level security;


-- 8. PROFILE POLICIES

create policy "Users can view their own profile"
on public.profiles
for select to authenticated
using ((select auth.uid()) = id);

create policy "Users can update their own profile"
on public.profiles
for update to authenticated
using ((select auth.uid()) = id)
with check ((select auth.uid()) = id);


-- 9. ONBOARDING POLICIES

create policy "Users can view their own onboarding"
on public.onboarding_responses
for select to authenticated
using ((select auth.uid()) = user_id);

create policy "Users can create their own onboarding"
on public.onboarding_responses
for insert to authenticated
with check ((select auth.uid()) = user_id);

create policy "Users can update their own onboarding"
on public.onboarding_responses
for update to authenticated
using ((select auth.uid()) = user_id)
with check ((select auth.uid()) = user_id);


-- 10. LIFE BLUEPRINT POLICIES

create policy "Users can view their own blueprint"
on public.life_blueprints
for select to authenticated
using ((select auth.uid()) = user_id);

create policy "Users can create their own blueprint"
on public.life_blueprints
for insert to authenticated
with check ((select auth.uid()) = user_id);

create policy "Users can update their own blueprint"
on public.life_blueprints
for update to authenticated
using ((select auth.uid()) = user_id)
with check ((select auth.uid()) = user_id);


-- 11. TABLE PERMISSIONS

grant select, update on public.profiles to authenticated;

grant select, insert, update
on public.onboarding_responses to authenticated;

grant select, insert, update
on public.life_blueprints to authenticated;
