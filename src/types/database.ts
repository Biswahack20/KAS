export type PublishStatus = "draft" | "published";
export type InquiryStatus = "new" | "reviewed" | "archived";
export type ApplicationStatus = "new" | "shortlisted" | "rejected" | "hired";
export type AdminRole = "admin" | "super_admin";
export type ProjectFilterGroup = "Technology" | "AI & Knowledge" | "Systems & Web";
export type InsightTopic =
  | "Engineering"
  | "Applied AI"
  | "Architecture"
  | "Design Systems";

export interface AdminUser {
  user_id: string;
  email: string;
  role: AdminRole;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  category: string;
  filter_group: ProjectFilterGroup;
  client_name: string | null;
  summary: string;
  overview: string | null;
  challenge: string | null;
  solution: string | null;
  impact: string | null;
  architecture_highlights: string[];
  thumbnail_url: string;
  gallery_urls: string[];
  tech_stack: string[];
  live_url: string | null;
  year: string;
  featured: boolean;
  display_order: number;
  status: PublishStatus;
  created_at: string;
  updated_at: string;
}

export interface Service {
  id: string;
  slug: string;
  title: string;
  short_description: string;
  full_description: string | null;
  icon_key: string;
  deliverables: string[];
  capabilities: string[];
  display_order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface ProcessStep {
  id: string;
  step_number: string;
  title: string;
  description: string;
  icon_key: string;
  display_order: number;
}

export interface StudioMetric {
  id: string;
  label: string;
  value: string;
  display_order: number;
}

export interface InsightSection {
  heading: string;
  body: string[];
}

export interface InsightPost {
  id: string;
  slug: string;
  title: string;
  topic: InsightTopic;
  read_time: string;
  excerpt: string;
  content: string;
  sections: InsightSection[];
  cover_image_url: string | null;
  author_name: string;
  tags: string[];
  status: PublishStatus;
  published_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface JobPosition {
  id: string;
  slug: string;
  title: string;
  department: string;
  location: string;
  employment_type: string;
  description: string;
  responsibilities: string[];
  requirements: string[];
  is_open: boolean;
  display_order: number;
  created_at: string;
  updated_at: string;
}

export interface JobApplication {
  id: string;
  job_id: string | null;
  job_slug: string | null;
  job_title_snapshot: string | null;
  applicant_name: string;
  email: string;
  portfolio_url: string | null;
  resume_path: string | null;
  resume_filename: string | null;
  resume_mime_type: string | null;
  resume_size_bytes: number | null;
  cover_note: string | null;
  submission_fingerprint: string | null;
  ip_hash: string | null;
  status: ApplicationStatus;
  created_at: string;
  updated_at: string;
}

export interface ContactInquiry {
  id: string;
  name: string;
  email: string;
  company: string | null;
  service_interest: string | null;
  budget_range: string | null;
  message: string;
  submission_fingerprint: string | null;
  ip_hash: string | null;
  status: InquiryStatus;
  created_at: string;
  updated_at: string;
}

export interface SiteSettings {
  id: string;
  hero_eyebrow: string;
  hero_headline: string;
  hero_subheadline: string;
  showreel_url: string | null;
  cta_eyebrow: string;
  cta_headline: string;
  cta_subheadline: string;
  social_links: {
    github?: string;
    linkedin?: string;
    x?: string;
    youtube?: string;
  };
  updated_at: string;
}
