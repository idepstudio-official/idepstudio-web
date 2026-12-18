-- IDEP Studio — Initial PostgreSQL Schema, RLS Policies & Storage Buckets
-- Blueprint Section 14, 15, 22

create extension if not exists "pgcrypto";

-- 1. PROFILES (Admin role mapping linked to Supabase Auth)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  role text not null default 'user' check (role in ('admin', 'user')),
  created_at timestamptz not null default now()
);

-- 2. CATEGORIES
create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  description text not null default '',
  icon text not null default 'layers',
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- 3. APPLICATIONS
create table if not exists public.applications (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  short_description text not null,
  full_description text not null default '',
  category_id uuid references public.categories(id) on delete set null,
  icon_url text,
  hero_image_url text,
  status text not null default 'in_development' check (status in ('available', 'in_development', 'unavailable')),
  platform text not null default 'Android',
  minimum_os text not null default 'Android 8.0+',
  release_year integer not null default 2026,
  store_url text,
  is_featured boolean not null default false,
  is_published boolean not null default false,
  sort_order integer not null default 0,
  seo_title text,
  seo_description text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_applications_slug on public.applications(slug);
create index if not exists idx_applications_published on public.applications(is_published, sort_order);
create index if not exists idx_applications_category on public.applications(category_id);

-- 4. APPLICATION SCREENSHOTS
create table if not exists public.application_screenshots (
  id uuid primary key default gen_random_uuid(),
  application_id uuid not null references public.applications(id) on delete cascade,
  image_url text not null,
  alt_text text not null default '',
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create index if not exists idx_screenshots_app on public.application_screenshots(application_id, sort_order);

-- 5. APPLICATION VERSIONS
create table if not exists public.application_versions (
  id uuid primary key default gen_random_uuid(),
  application_id uuid not null references public.applications(id) on delete cascade,
  version_number text not null,
  changelog text not null default '',
  file_path text,
  file_size text,
  release_date date not null default current_date,
  is_latest boolean not null default false,
  is_available boolean not null default true,
  created_at timestamptz not null default now(),
  unique (application_id, version_number)
);

create index if not exists idx_versions_app on public.application_versions(application_id, release_date desc);

-- 6. DOWNLOAD EVENTS
create table if not exists public.download_events (
  id uuid primary key default gen_random_uuid(),
  application_id uuid not null references public.applications(id) on delete cascade,
  version_id uuid references public.application_versions(id) on delete set null,
  source text not null default 'web',
  downloaded_at timestamptz not null default now()
);

create index if not exists idx_downloads_app on public.download_events(application_id, downloaded_at desc);

-- 7. CONTACT MESSAGES
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  sender_name text not null,
  sender_email text not null,
  subject text not null,
  message text not null,
  status text not null default 'unread' check (status in ('unread', 'read', 'archived')),
  created_at timestamptz not null default now()
);

create index if not exists idx_messages_status on public.contact_messages(status, created_at desc);

-- 8. SITE SETTINGS
create table if not exists public.site_settings (
  id uuid primary key default gen_random_uuid(),
  setting_key text not null unique,
  setting_value jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- UPDATED_AT TRIGGER
create or replace function public.handle_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_applications_updated_at on public.applications;
create trigger trg_applications_updated_at
  before update on public.applications
  for each row execute function public.handle_updated_at();

drop trigger if exists trg_site_settings_updated_at on public.site_settings;
create trigger trg_site_settings_updated_at
  before update on public.site_settings
  for each row execute function public.handle_updated_at();

-- HELPER: ADMIN CHECK
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.profiles
    where id = auth.uid()
      and role = 'admin'
  );
$$;

-- ENABLE ROW LEVEL SECURITY
alter table public.profiles enable row level security;
alter table public.categories enable row level security;
alter table public.applications enable row level security;
alter table public.application_screenshots enable row level security;
alter table public.application_versions enable row level security;
alter table public.download_events enable row level security;
alter table public.contact_messages enable row level security;
alter table public.site_settings enable row level security;

-- RLS POLICIES: PROFILES
create policy "Users can read own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Admins can manage profiles"
  on public.profiles for all
  using (public.is_admin());

-- RLS POLICIES: CATEGORIES
create policy "Public can read categories"
  on public.categories for select
  using (true);

create policy "Admins can mutate categories"
  on public.categories for all
  using (public.is_admin());

-- RLS POLICIES: APPLICATIONS
create policy "Public can read published applications"
  on public.applications for select
  using (is_published = true or public.is_admin());

create policy "Admins can mutate applications"
  on public.applications for all
  using (public.is_admin());

-- RLS POLICIES: SCREENSHOTS
create policy "Public can read screenshots of published apps"
  on public.application_screenshots for select
  using (
    exists (
      select 1 from public.applications a
      where a.id = application_id and (a.is_published = true or public.is_admin())
    )
  );

create policy "Admins can mutate screenshots"
  on public.application_screenshots for all
  using (public.is_admin());

-- RLS POLICIES: VERSIONS
create policy "Public can read available versions of published apps"
  on public.application_versions for select
  using (
    (is_available = true and exists (
      select 1 from public.applications a
      where a.id = application_id and a.is_published = true
    ))
    or public.is_admin()
  );

create policy "Admins can mutate versions"
  on public.application_versions for all
  using (public.is_admin());

-- RLS POLICIES: DOWNLOAD EVENTS (Service Role inserts, Admin reads)
create policy "Admins can read download events"
  on public.download_events for select
  using (public.is_admin());

create policy "Admins can manage download events"
  on public.download_events for all
  using (public.is_admin());

-- RLS POLICIES: CONTACT MESSAGES
create policy "Public can submit contact messages"
  on public.contact_messages for insert
  with check (status = 'unread');

create policy "Admins can read and manage contact messages"
  on public.contact_messages for all
  using (public.is_admin());

-- RLS POLICIES: SITE SETTINGS
create policy "Public can read site settings"
  on public.site_settings for select
  using (true);

create policy "Admins can mutate site settings"
  on public.site_settings for all
  using (public.is_admin());

-- STORAGE BUCKETS
insert into storage.buckets (id, name, public)
values ('public-assets', 'public-assets', true)
on conflict (id) do nothing;

insert into storage.buckets (id, name, public)
values ('private-apks', 'private-apks', false)
on conflict (id) do nothing;

-- STORAGE POLICIES: public-assets (Public read, Admin write)
create policy "Public can view public-assets"
  on storage.objects for select
  using (bucket_id = 'public-assets');

create policy "Admins can upload public-assets"
  on storage.objects for insert
  with check (bucket_id = 'public-assets' and public.is_admin());

create policy "Admins can update public-assets"
  on storage.objects for update
  using (bucket_id = 'public-assets' and public.is_admin());

create policy "Admins can delete public-assets"
  on storage.objects for delete
  using (bucket_id = 'public-assets' and public.is_admin());

-- STORAGE POLICIES: private-apks (NO public access, Admin only)
create policy "Admins can manage private-apks"
  on storage.objects for all
  using (bucket_id = 'private-apks' and public.is_admin())
  with check (bucket_id = 'private-apks' and public.is_admin());
