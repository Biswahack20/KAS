-- Kinetic Apex Studios — Supabase PostgreSQL Schema & RLS Policies
-- Execute in Supabase SQL Editor when provisioning the database in Phase 4.

create extension if not exists "pgcrypto";

-- Helper: admin role check via Supabase Auth user app_metadata
create or replace function public.is_admin()
returns boolean
language sql
stable
as $$
  select coalesce((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin', false);
$$;

-- 1. Projects (Case Studies)
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  category text not null,
  client_name text,
  summary text not null,
  challenge text,
  solution text,
  impact text,
  thumbnail_url text not null,
  gallery_urls text[] not null default '{}',
  tech_stack text[] not null default '{}',
  live_url text,
  featured boolean not null default false,
  display_order int not null default 0,
  status text not null default 'published' check (status in ('draft', 'published')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. Services
create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  short_description text not null,
  full_description text,
  icon_key text not null,
  deliverables text[] not null default '{}',
  display_order int not null default 0,
  is_active boolean not null default true
);

-- 3. Process Steps (01 - 05)
create table if not exists public.process_steps (
  id uuid primary key default gen_random_uuid(),
  step_number text not null,
  title text not null,
  description text not null,
  icon_key text not null,
  display_order int not null default 0
);

-- 4. Studio Metrics (KPIs)
create table if not exists public.studio_metrics (
  id uuid primary key default gen_random_uuid(),
  label text not null,
  value text not null,
  display_order int not null default 0
);

-- 5. Insights (Articles)
create table if not exists public.insights (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  excerpt text not null,
  content text not null,
  cover_image_url text,
  author_name text not null default 'Kinetic Apex Team',
  tags text[] not null default '{}',
  status text not null default 'draft' check (status in ('draft', 'published')),
  published_at timestamptz,
  created_at timestamptz not null default now()
);

-- 6. Job Positions
create table if not exists public.job_positions (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  department text not null,
  location text not null default 'Remote / Hybrid',
  employment_type text not null default 'Full-Time',
  description text not null,
  requirements text[] not null default '{}',
  is_open boolean not null default true,
  display_order int not null default 0,
  created_at timestamptz not null default now()
);

-- 7. Job Applications
create table if not exists public.job_applications (
  id uuid primary key default gen_random_uuid(),
  job_id uuid references public.job_positions(id) on delete set null,
  applicant_name text not null,
  email text not null,
  portfolio_url text,
  resume_path text not null,
  cover_note text,
  status text not null default 'new' check (status in ('new', 'shortlisted', 'rejected', 'hired')),
  created_at timestamptz not null default now()
);

-- 8. Contact Inquiries
create table if not exists public.contact_inquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  company text,
  service_interest text,
  budget_range text,
  message text not null,
  status text not null default 'new' check (status in ('new', 'reviewed', 'archived')),
  created_at timestamptz not null default now()
);

-- 9. Site Settings (Singleton)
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

-- Enable RLS
alter table public.projects enable row level security;
alter table public.services enable row level security;
alter table public.process_steps enable row level security;
alter table public.studio_metrics enable row level security;
alter table public.insights enable row level security;
alter table public.job_positions enable row level security;
alter table public.job_applications enable row level security;
alter table public.contact_inquiries enable row level security;
alter table public.site_settings enable row level security;

-- Public Read Policies
create policy "Public read published projects" on public.projects
  for select using (status = 'published' or public.is_admin());

create policy "Public read active services" on public.services
  for select using (is_active = true or public.is_admin());

create policy "Public read process steps" on public.process_steps
  for select using (true);

create policy "Public read studio metrics" on public.studio_metrics
  for select using (true);

create policy "Public read published insights" on public.insights
  for select using (status = 'published' or public.is_admin());

create policy "Public read open jobs" on public.job_positions
  for select using (is_open = true or public.is_admin());

create policy "Public read site settings" on public.site_settings
  for select using (true);

-- Public Insert Policies (Forms)
create policy "Public submit job application" on public.job_applications
  for insert with check (true);

create policy "Public submit contact inquiry" on public.contact_inquiries
  for insert with check (true);

-- Admin Full Access Policies
create policy "Admin manage projects" on public.projects
  for all using (public.is_admin()) with check (public.is_admin());

create policy "Admin manage services" on public.services
  for all using (public.is_admin()) with check (public.is_admin());

create policy "Admin manage process_steps" on public.process_steps
  for all using (public.is_admin()) with check (public.is_admin());

create policy "Admin manage studio_metrics" on public.studio_metrics
  for all using (public.is_admin()) with check (public.is_admin());

create policy "Admin manage insights" on public.insights
  for all using (public.is_admin()) with check (public.is_admin());

create policy "Admin manage job_positions" on public.job_positions
  for all using (public.is_admin()) with check (public.is_admin());

create policy "Admin manage job_applications" on public.job_applications
  for all using (public.is_admin()) with check (public.is_admin());

create policy "Admin manage contact_inquiries" on public.contact_inquiries
  for all using (public.is_admin()) with check (public.is_admin());

create policy "Admin manage site_settings" on public.site_settings
  for all using (public.is_admin()) with check (public.is_admin());

-- Storage Buckets
insert into storage.buckets (id, name, public)
values
  ('project-media', 'project-media', true),
  ('insights-media', 'insights-media', true),
  ('resumes', 'resumes', false)
on conflict (id) do nothing;
