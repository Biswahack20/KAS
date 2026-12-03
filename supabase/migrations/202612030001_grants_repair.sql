-- Kinetic Apex Studios — Final Security-Reviewed Grants & Policy Hardening
-- Idempotent: safe to run repeatedly without disabling RLS.

-- 1. Schema usage for PostgREST API roles
grant usage on schema public to anon, authenticated, service_role;

-- 2. Function permissions
-- is_admin() is evaluated by RLS policies during anon and authenticated SELECTs.
revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated, service_role;

revoke all on function public.set_updated_at() from public;
grant execute on function public.set_updated_at() to service_role;

-- 3. Drop unnecessary direct public INSERT policies on private submission tables
-- All contact & career submissions flow through validated server actions (service_role).
drop policy if exists "Public submit contact inquiry" on public.contact_inquiries;
drop policy if exists "Public submit job application" on public.job_applications;

-- 4. Tighten admin_users self-read policy to active admins only, scoped to authenticated
drop policy if exists "Read own admin record" on public.admin_users;
create policy "Read own admin record" on public.admin_users
  for select to authenticated
  using (auth.uid() = user_id and is_active = true);

-- 5. Revoke all anonymous access on private & admin tables
revoke all on table
  public.admin_users,
  public.contact_inquiries,
  public.job_applications
from public, anon;

-- 6. Public read-only catalog & site tables for anon (row visibility controlled by RLS)
revoke all on table
  public.projects,
  public.services,
  public.process_steps,
  public.studio_metrics,
  public.insights,
  public.job_positions,
  public.site_settings
from public, anon;

grant select on table
  public.projects,
  public.services,
  public.process_steps,
  public.studio_metrics,
  public.insights,
  public.job_positions,
  public.site_settings
to anon;

-- 7. Authenticated role permissions (strictly bounded by RLS)
revoke all on table
  public.admin_users,
  public.contact_inquiries,
  public.job_applications,
  public.projects,
  public.services,
  public.process_steps,
  public.studio_metrics,
  public.insights,
  public.job_positions,
  public.site_settings
from authenticated;

-- Authenticated users can only check their own active admin_users row
grant select on table public.admin_users to authenticated;

-- Authenticated admins can triage private submissions (no client INSERT needed)
grant select, update, delete on table
  public.contact_inquiries,
  public.job_applications
to authenticated;

-- Authenticated admins can manage public catalog tables (non-admins blocked by RLS)
grant select, insert, update, delete on table
  public.projects,
  public.services,
  public.process_steps,
  public.studio_metrics,
  public.insights,
  public.job_positions,
  public.site_settings
to authenticated;

-- No sequences exist in public (all PKs use UUID or text); revoke all sequence access from non-service roles
revoke all on all sequences in schema public from public, anon, authenticated;

-- 8. Privileged server-side role (used by admin client & server actions)
grant all privileges on all tables in schema public to service_role;
grant all privileges on all sequences in schema public to service_role;
grant execute on all functions in schema public to service_role;

-- 9. Default privileges for future tables & sequences created by postgres
alter default privileges in schema public
  grant all on tables to service_role;
alter default privileges in schema public
  grant all on sequences to service_role;
