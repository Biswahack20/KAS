export type PublishStatus = "draft" | "published";
export type InquiryStatus = "new" | "reviewed" | "archived";
export type ApplicationStatus = "new" | "shortlisted" | "rejected" | "hired";

export interface Project {
  id: string;
  slug: string;
  title: string;
  category: string;
  client_name: string | null;
  summary: string;
  challenge: string | null;
  solution: string | null;
  impact: string | null;
  thumbnail_url: string;
  gallery_urls: string[];
  tech_stack: string[];
  live_url: string | null;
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
  display_order: number;
  is_active: boolean;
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

export interface InsightPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  cover_image_url: string | null;
  author_name: string;
  tags: string[];
  status: PublishStatus;
  published_at: string | null;
  created_at: string;
}

export interface JobPosition {
  id: string;
  slug: string;
  title: string;
  department: string;
  location: string;
  employment_type: string;
  description: string;
  requirements: string[];
  is_open: boolean;
  display_order: number;
  created_at: string;
}

export interface JobApplication {
  id: string;
  job_id: string | null;
  applicant_name: string;
  email: string;
  portfolio_url: string | null;
  resume_path: string;
  cover_note: string | null;
  status: ApplicationStatus;
  created_at: string;
}

export interface ContactInquiry {
  id: string;
  name: string;
  email: string;
  company: string | null;
  service_interest: string | null;
  budget_range: string | null;
  message: string;
  status: InquiryStatus;
  created_at: string;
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
