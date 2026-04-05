-- WealthGuard: Profiles Table & Security Configuration
-- This migration creates the user profiles table with RLS policies
-- and a trigger to automatically sync with Supabase Auth users

-- 1. Enable pgvector extension (if needed for future ML features)
create extension if not exists "uuid-ossp";

-- 2. Create profiles table
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  avatar_url text,
  preferred_language text default 'en' check (preferred_language in ('en', 'ar')),
  theme text default 'dark' check (theme in ('dark', 'light')),
  is_premium boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now()),
  updated_at timestamp with time zone default timezone('utc'::text, now())
);

-- 3. Create function to handle profile updates and track changes
create or replace function public.handle_updated_at()
returns trigger as $$
begin
  new.updated_at = timezone('utc'::text, now());
  return new;
end;
$$ language plpgsql security definer;

-- 4. Create trigger for updated_at column
drop trigger if exists on_profiles_updated on public.profiles;
create trigger on_profiles_updated
  before update on public.profiles
  for each row
  execute function public.handle_updated_at();

-- 5. Create function to automatically create a profile on user signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, full_name)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1))
  );
  return new;
end;
$$ language plpgsql security definer;

-- 6. Create trigger for new user signup
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row
  execute function public.handle_new_user();

-- 7. Enable Row-Level Security
alter table public.profiles enable row level security;

-- 8. RLS Policy: Users can read their own profile
create policy "Users can read own profile"
  on public.profiles
  for select
  using (auth.uid() = id);

-- 9. RLS Policy: Users can update their own profile
create policy "Users can update own profile"
  on public.profiles
  for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- 10. RLS Policy: Users can insert their own profile (for direct inserts)
create policy "Users can insert own profile"
  on public.profiles
  for insert
  with check (auth.uid() = id);

-- 11. RLS Policy: Users cannot delete their own profile (data preservation)
-- Note: Deletion happens via auth.users cascade, not direct deletion

-- 12. Create indexes for performance
create index if not exists profiles_id_idx on public.profiles(id);
create index if not exists profiles_created_at_idx on public.profiles(created_at desc);
create index if not exists profiles_is_premium_idx on public.profiles(is_premium);

-- 13. Set up table permissions
grant usage on schema public to postgres, anon, authenticated, service_role;
grant all privileges on public.profiles to postgres, service_role;
grant select, update on public.profiles to authenticated;

comment on table public.profiles is 'User profile information synced with Supabase Auth';
comment on column public.profiles.id is 'User ID (referenced from auth.users)';
comment on column public.profiles.full_name is 'User full name';
comment on column public.profiles.avatar_url is 'Avatar image URL';
comment on column public.profiles.preferred_language is 'User language preference (en or ar)';
comment on column public.profiles.theme is 'User theme preference (dark or light)';
comment on column public.profiles.is_premium is 'Premium subscription status';
comment on column public.profiles.updated_at is 'Last profile update timestamp';
