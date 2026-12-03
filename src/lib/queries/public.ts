import { cacheLife, cacheTag } from "next/cache";
import {
  FEATURED_PROJECTS,
  OPEN_ROLES,
  SERVICES_DATA,
  type FeaturedProject,
  type OpenRoleItem,
  type ServiceItem,
} from "@/data/homepage";
import {
  CAREER_ROLE_DETAILS,
  CASE_STUDIES,
  INSIGHTS_ARTICLES,
  SERVICE_DETAILS,
  type CareerRoleDetail,
  type CaseStudy,
  type InsightArticle,
  type ServiceDetail,
} from "@/data/studio";
import { isSupabaseConfigured } from "@/lib/env";
import { createSupabasePublicClient } from "@/lib/supabase/public";
import type {
  InsightPost,
  JobPosition,
  Project,
  Service,
} from "@/types/database";

function mapProjectToCaseStudy(row: Project): CaseStudy {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    category: row.category,
    filterGroup: row.filter_group ?? "Technology",
    summary: row.summary,
    overview: row.overview ?? row.summary,
    challenge: row.challenge ?? "",
    solution: row.solution ?? "",
    architectureHighlights: row.architecture_highlights ?? [],
    thumbnail: row.thumbnail_url,
    stack: row.tech_stack ?? [],
    year: row.year ?? "2025",
  };
}

function mapServiceIcon(iconKey: string): ServiceDetail["icon"] {
  if (iconKey === "cpu" || iconKey === "cube" || iconKey === "flask") {
    return iconKey;
  }
  return "code";
}

function mapServiceToDetail(row: Service): ServiceDetail {
  return {
    id: row.slug,
    title: row.title,
    tagline: row.short_description,
    description: row.full_description ?? row.short_description,
    icon: mapServiceIcon(row.icon_key),
    deliverables: row.deliverables ?? [],
    capabilities: row.capabilities ?? [],
  };
}

function mapInsightRow(row: InsightPost): InsightArticle {
  const sections = Array.isArray(row.sections) && row.sections.length > 0
    ? row.sections
    : row.content
      ? [{ heading: "Overview", body: [row.content] }]
      : [];

  return {
    slug: row.slug,
    title: row.title,
    topic: row.topic ?? "Engineering",
    publishedAt: row.published_at
      ? row.published_at.slice(0, 10)
      : row.created_at.slice(0, 10),
    readTime: row.read_time ?? "5 min read",
    author: row.author_name,
    excerpt: row.excerpt,
    sections,
  };
}

function mapJobRow(row: JobPosition): CareerRoleDetail {
  return {
    id: row.slug,
    title: row.title,
    team: row.department,
    type:
      row.employment_type === "Contract / Partner"
        ? "Contract / Partner"
        : "Full-Time",
    location: row.location,
    summary: row.description,
    responsibilities: row.responsibilities ?? [],
    requirements: row.requirements ?? [],
  };
}

export async function getPublishedProjects(): Promise<CaseStudy[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("projects");

  if (!isSupabaseConfigured()) return CASE_STUDIES;

  try {
    const supabase = createSupabasePublicClient();
    const { data, error } = await supabase
      .from("projects")
      .select("*")
      .eq("status", "published")
      .order("display_order", { ascending: true });

    if (error || !data || data.length === 0) return CASE_STUDIES;
    return (data as Project[]).map(mapProjectToCaseStudy);
  } catch {
    return CASE_STUDIES;
  }
}

export async function getFeaturedProjects(): Promise<FeaturedProject[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("projects");

  if (!isSupabaseConfigured()) return FEATURED_PROJECTS;

  try {
    const supabase = createSupabasePublicClient();
    const { data, error } = await supabase
      .from("projects")
      .select("*")
      .eq("status", "published")
      .eq("featured", true)
      .order("display_order", { ascending: true });

    if (error || !data || data.length === 0) return FEATURED_PROJECTS;

    return (data as Project[]).map((row) => ({
      id: row.slug,
      slug: row.slug,
      title: row.title,
      category: row.category,
      summary: row.summary,
      thumbnail: row.thumbnail_url,
      stack: row.tech_stack ?? [],
    }));
  } catch {
    return FEATURED_PROJECTS;
  }
}

export async function getProjectBySlug(slug: string): Promise<CaseStudy | null> {
  "use cache";
  cacheLife("minutes");
  cacheTag("projects");

  if (!isSupabaseConfigured()) {
    return CASE_STUDIES.find((p) => p.slug === slug) ?? null;
  }

  try {
    const supabase = createSupabasePublicClient();
    const { data, error } = await supabase
      .from("projects")
      .select("*")
      .eq("slug", slug)
      .eq("status", "published")
      .maybeSingle();

    if (error || !data) {
      return CASE_STUDIES.find((p) => p.slug === slug) ?? null;
    }
    return mapProjectToCaseStudy(data as Project);
  } catch {
    return CASE_STUDIES.find((p) => p.slug === slug) ?? null;
  }
}

export async function getActiveServices(): Promise<ServiceDetail[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("services");

  if (!isSupabaseConfigured()) return SERVICE_DETAILS;

  try {
    const supabase = createSupabasePublicClient();
    const { data, error } = await supabase
      .from("services")
      .select("*")
      .eq("is_active", true)
      .order("display_order", { ascending: true });

    if (error || !data || data.length === 0) return SERVICE_DETAILS;
    return (data as Service[]).map(mapServiceToDetail);
  } catch {
    return SERVICE_DETAILS;
  }
}

export async function getHomepageServices(): Promise<ServiceItem[]> {
  const details = await getActiveServices();
  if (details.length === 0) return SERVICES_DATA;
  return details.slice(0, 4).map((s) => ({
    id: s.id,
    title: s.title,
    description: s.tagline,
    icon: s.icon,
    href: `/services#${s.id}`,
  }));
}

export async function getPublishedInsights(): Promise<InsightArticle[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("insights");

  if (!isSupabaseConfigured()) return INSIGHTS_ARTICLES;

  try {
    const supabase = createSupabasePublicClient();
    const { data, error } = await supabase
      .from("insights")
      .select("*")
      .eq("status", "published")
      .order("published_at", { ascending: false });

    if (error || !data || data.length === 0) return INSIGHTS_ARTICLES;
    return (data as InsightPost[]).map(mapInsightRow);
  } catch {
    return INSIGHTS_ARTICLES;
  }
}

export async function getInsightBySlug(
  slug: string
): Promise<InsightArticle | null> {
  "use cache";
  cacheLife("minutes");
  cacheTag("insights");

  if (!isSupabaseConfigured()) {
    return INSIGHTS_ARTICLES.find((a) => a.slug === slug) ?? null;
  }

  try {
    const supabase = createSupabasePublicClient();
    const { data, error } = await supabase
      .from("insights")
      .select("*")
      .eq("slug", slug)
      .eq("status", "published")
      .maybeSingle();

    if (error || !data) {
      return INSIGHTS_ARTICLES.find((a) => a.slug === slug) ?? null;
    }
    return mapInsightRow(data as InsightPost);
  } catch {
    return INSIGHTS_ARTICLES.find((a) => a.slug === slug) ?? null;
  }
}

export async function getOpenJobs(): Promise<CareerRoleDetail[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("jobs");

  if (!isSupabaseConfigured()) return CAREER_ROLE_DETAILS;

  try {
    const supabase = createSupabasePublicClient();
    const { data, error } = await supabase
      .from("job_positions")
      .select("*")
      .eq("is_open", true)
      .order("display_order", { ascending: true });

    if (error || !data || data.length === 0) return CAREER_ROLE_DETAILS;
    return (data as JobPosition[]).map(mapJobRow);
  } catch {
    return CAREER_ROLE_DETAILS;
  }
}

export async function getHomepageOpenRoles(): Promise<OpenRoleItem[]> {
  const jobs = await getOpenJobs();
  if (jobs.length === 0) return OPEN_ROLES;
  return jobs.map((j) => ({
    id: j.id,
    title: j.title,
    team: j.team,
    type: j.type,
    location: j.location,
    summary: j.summary,
  }));
}
