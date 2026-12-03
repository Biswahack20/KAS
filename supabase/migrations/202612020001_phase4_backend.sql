-- Kinetic Apex Studios — Phase 4 Repeatable Database Migration
-- Safe and idempotent: works on both an empty database and a Phase 1 schema.
-- Apply in Supabase SQL Editor or via Supabase CLI (`supabase db push`).

create extension if not exists "pgcrypto";

-- 1. Administrator Authorization Table (Database-Backed RBAC)
-- Public users cannot insert/modify rows here; admins must be provisioned via SQL Editor or service_role.
create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text unique not null,
  role text not null default 'admin' check (role in ('admin', 'super_admin')),
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.admin_users
    where user_id = auth.uid()
      and is_active = true
  );
$$;

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- 2. Projects
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  category text not null,
  filter_group text not null default 'Technology' check (filter_group in ('Technology', 'AI & Knowledge', 'Systems & Web')),
  client_name text,
  summary text not null,
  overview text,
  challenge text,
  solution text,
  impact text,
  architecture_highlights text[] not null default '{}',
  thumbnail_url text not null,
  gallery_urls text[] not null default '{}',
  tech_stack text[] not null default '{}',
  live_url text,
  year text not null default '2025',
  featured boolean not null default false,
  display_order int not null default 0,
  status text not null default 'published' check (status in ('draft', 'published')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.projects
  add column if not exists filter_group text not null default 'Technology',
  add column if not exists overview text,
  add column if not exists architecture_highlights text[] not null default '{}',
  add column if not exists year text not null default '2025';

-- 3. Services
create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  short_description text not null,
  full_description text,
  icon_key text not null,
  deliverables text[] not null default '{}',
  capabilities text[] not null default '{}',
  display_order int not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.services
  add column if not exists capabilities text[] not null default '{}',
  add column if not exists created_at timestamptz not null default now(),
  add column if not exists updated_at timestamptz not null default now();

-- 4. Process Steps
create table if not exists public.process_steps (
  id uuid primary key default gen_random_uuid(),
  step_number text not null,
  title text not null,
  description text not null,
  icon_key text not null,
  display_order int not null default 0
);

-- 5. Studio Metrics
create table if not exists public.studio_metrics (
  id uuid primary key default gen_random_uuid(),
  label text not null,
  value text not null,
  display_order int not null default 0
);

-- 6. Insights (Articles)
create table if not exists public.insights (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  topic text not null default 'Engineering' check (topic in ('Engineering', 'Applied AI', 'Architecture', 'Design Systems')),
  read_time text not null default '5 min read',
  excerpt text not null,
  content text not null default '',
  sections jsonb not null default '[]'::jsonb,
  cover_image_url text,
  author_name text not null default 'Kinetic Apex Team',
  tags text[] not null default '{}',
  status text not null default 'draft' check (status in ('draft', 'published')),
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.insights
  add column if not exists topic text not null default 'Engineering',
  add column if not exists read_time text not null default '5 min read',
  add column if not exists sections jsonb not null default '[]'::jsonb,
  add column if not exists updated_at timestamptz not null default now();

-- 7. Job Positions
create table if not exists public.job_positions (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  department text not null,
  location text not null default 'Remote / Hybrid',
  employment_type text not null default 'Full-Time',
  description text not null,
  responsibilities text[] not null default '{}',
  requirements text[] not null default '{}',
  is_open boolean not null default true,
  display_order int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.job_positions
  add column if not exists responsibilities text[] not null default '{}',
  add column if not exists updated_at timestamptz not null default now();

-- 8. Job Applications (resume_path nullable for optional resume uploads)
create table if not exists public.job_applications (
  id uuid primary key default gen_random_uuid(),
  job_id uuid references public.job_positions(id) on delete set null,
  job_slug text,
  job_title_snapshot text,
  applicant_name text not null,
  email text not null,
  portfolio_url text,
  resume_path text,
  resume_filename text,
  resume_mime_type text,
  resume_size_bytes int,
  cover_note text,
  submission_fingerprint text,
  ip_hash text,
  status text not null default 'new' check (status in ('new', 'shortlisted', 'rejected', 'hired')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.job_applications
  alter column resume_path drop not null;

alter table public.job_applications
  add column if not exists job_slug text,
  add column if not exists job_title_snapshot text,
  add column if not exists resume_filename text,
  add column if not exists resume_mime_type text,
  add column if not exists resume_size_bytes int,
  add column if not exists submission_fingerprint text,
  add column if not exists ip_hash text,
  add column if not exists updated_at timestamptz not null default now();

-- 9. Contact Inquiries
create table if not exists public.contact_inquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  company text,
  service_interest text,
  budget_range text,
  message text not null,
  submission_fingerprint text,
  ip_hash text,
  status text not null default 'new' check (status in ('new', 'reviewed', 'archived')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.contact_inquiries
  add column if not exists submission_fingerprint text,
  add column if not exists ip_hash text,
  add column if not exists updated_at timestamptz not null default now();

-- 10. Site Settings
create table if not exists public.site_settings (
  id text primary key default 'default',
  hero_eyebrow text not null default '// INNOVATION STUDIO',
  hero_headline text not null default 'WE BUILD WHAT''S NEXT.',
  hero_subheadline text not null default 'A digital-first technology studio combining software engineering, AI and innovation.',
  showreel_url text,
  cta_eyebrow text not null default '// HAVE A PROJECT IN MIND?',
  cta_headline text not null default 'Let''s Build Something Great.',
  cta_subheadline text not null default 'Share your idea with us and let''s create together.',
  social_links jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- Indexes
create index if not exists idx_projects_public_order on public.projects (status, featured desc, display_order asc);
create index if not exists idx_services_public_order on public.services (is_active, display_order asc);
create index if not exists idx_insights_public_order on public.insights (status, published_at desc);
create index if not exists idx_jobs_public_order on public.job_positions (is_open, display_order asc);
create index if not exists idx_applications_admin on public.job_applications (job_id, status, created_at desc);
create index if not exists idx_applications_dedupe on public.job_applications (submission_fingerprint, created_at desc);
create index if not exists idx_applications_rate on public.job_applications (ip_hash, created_at desc);
create index if not exists idx_inquiries_admin on public.contact_inquiries (status, created_at desc);
create index if not exists idx_inquiries_dedupe on public.contact_inquiries (submission_fingerprint, created_at desc);
create index if not exists idx_inquiries_rate on public.contact_inquiries (ip_hash, created_at desc);

-- Updated_at Triggers
drop trigger if exists trg_admin_users_updated_at on public.admin_users;
create trigger trg_admin_users_updated_at before update on public.admin_users
  for each row execute function public.set_updated_at();

drop trigger if exists trg_projects_updated_at on public.projects;
create trigger trg_projects_updated_at before update on public.projects
  for each row execute function public.set_updated_at();

drop trigger if exists trg_services_updated_at on public.services;
create trigger trg_services_updated_at before update on public.services
  for each row execute function public.set_updated_at();

drop trigger if exists trg_insights_updated_at on public.insights;
create trigger trg_insights_updated_at before update on public.insights
  for each row execute function public.set_updated_at();

drop trigger if exists trg_job_positions_updated_at on public.job_positions;
create trigger trg_job_positions_updated_at before update on public.job_positions
  for each row execute function public.set_updated_at();

drop trigger if exists trg_job_applications_updated_at on public.job_applications;
create trigger trg_job_applications_updated_at before update on public.job_applications
  for each row execute function public.set_updated_at();

drop trigger if exists trg_contact_inquiries_updated_at on public.contact_inquiries;
create trigger trg_contact_inquiries_updated_at before update on public.contact_inquiries
  for each row execute function public.set_updated_at();

drop trigger if exists trg_site_settings_updated_at on public.site_settings;
create trigger trg_site_settings_updated_at before update on public.site_settings
  for each row execute function public.set_updated_at();

-- Enable Row Level Security
alter table public.admin_users enable row level security;
alter table public.projects enable row level security;
alter table public.services enable row level security;
alter table public.process_steps enable row level security;
alter table public.studio_metrics enable row level security;
alter table public.insights enable row level security;
alter table public.job_positions enable row level security;
alter table public.job_applications enable row level security;
alter table public.contact_inquiries enable row level security;
alter table public.site_settings enable row level security;

-- Admin Users RLS (users may only verify their own membership; zero client writes)
drop policy if exists "Read own admin record" on public.admin_users;
create policy "Read own admin record" on public.admin_users
  for select using (auth.uid() = user_id);

-- Public Read Policies
drop policy if exists "Public read published projects" on public.projects;
create policy "Public read published projects" on public.projects
  for select using (status = 'published' or public.is_admin());

drop policy if exists "Public read active services" on public.services;
create policy "Public read active services" on public.services
  for select using (is_active = true or public.is_admin());

drop policy if exists "Public read process steps" on public.process_steps;
create policy "Public read process steps" on public.process_steps
  for select using (true);

drop policy if exists "Public read studio metrics" on public.studio_metrics;
create policy "Public read studio metrics" on public.studio_metrics
  for select using (true);

drop policy if exists "Public read published insights" on public.insights;
create policy "Public read published insights" on public.insights
  for select using (status = 'published' or public.is_admin());

drop policy if exists "Public read open jobs" on public.job_positions;
create policy "Public read open jobs" on public.job_positions
  for select using (is_open = true or public.is_admin());

drop policy if exists "Public read site settings" on public.site_settings;
create policy "Public read site settings" on public.site_settings
  for select using (true);

-- Public Insert Policies (tightly constrained to non-empty valid payload inserts; zero public SELECT)
drop policy if exists "Public submit job application" on public.job_applications;
create policy "Public submit job application" on public.job_applications
  for insert with check (
    char_length(trim(applicant_name)) >= 2
    and char_length(trim(email)) >= 5
    and status = 'new'
  );

drop policy if exists "Public submit contact inquiry" on public.contact_inquiries;
create policy "Public submit contact inquiry" on public.contact_inquiries
  for insert with check (
    char_length(trim(name)) >= 2
    and char_length(trim(email)) >= 5
    and char_length(trim(message)) >= 10
    and status = 'new'
  );

-- Admin Full Access Policies
drop policy if exists "Admin manage projects" on public.projects;
create policy "Admin manage projects" on public.projects
  for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Admin manage services" on public.services;
create policy "Admin manage services" on public.services
  for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Admin manage process_steps" on public.process_steps;
create policy "Admin manage process_steps" on public.process_steps
  for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Admin manage studio_metrics" on public.studio_metrics;
create policy "Admin manage studio_metrics" on public.studio_metrics
  for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Admin manage insights" on public.insights;
create policy "Admin manage insights" on public.insights
  for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Admin manage job_positions" on public.job_positions;
create policy "Admin manage job_positions" on public.job_positions
  for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Admin manage job_applications" on public.job_applications;
create policy "Admin manage job_applications" on public.job_applications
  for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Admin manage contact_inquiries" on public.contact_inquiries;
create policy "Admin manage contact_inquiries" on public.contact_inquiries
  for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Admin manage site_settings" on public.site_settings;
create policy "Admin manage site_settings" on public.site_settings
  for all using (public.is_admin()) with check (public.is_admin());

-- Storage Buckets & Limits (5 MB max, strict MIME allowlists)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  (
    'project-media',
    'project-media',
    true,
    5242880,
    array['image/jpeg', 'image/png', 'image/webp', 'image/svg+xml']
  ),
  (
    'insights-media',
    'insights-media',
    true,
    5242880,
    array['image/jpeg', 'image/png', 'image/webp', 'image/svg+xml']
  ),
  (
    'resumes',
    'resumes',
    false,
    5242880,
    array[
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    ]
  )
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

-- Storage Object RLS Policies
drop policy if exists "Public read published media" on storage.objects;
create policy "Public read published media" on storage.objects
  for select using (bucket_id in ('project-media', 'insights-media'));

drop policy if exists "Admin manage media buckets" on storage.objects;
create policy "Admin manage media buckets" on storage.objects
  for all
  using (bucket_id in ('project-media', 'insights-media') and public.is_admin())
  with check (bucket_id in ('project-media', 'insights-media') and public.is_admin());

drop policy if exists "Admin read and delete private resumes" on storage.objects;
create policy "Admin read and delete private resumes" on storage.objects
  for select using (bucket_id = 'resumes' and public.is_admin());

drop policy if exists "Admin delete private resumes" on storage.objects;
create policy "Admin delete private resumes" on storage.objects
  for delete using (bucket_id = 'resumes' and public.is_admin());
