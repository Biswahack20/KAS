export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: "code" | "cpu" | "cube" | "flask";
  href: string;
}

export interface FeaturedProject {
  id: string;
  slug: string;
  title: string;
  category: string;
  summary: string;
  thumbnail: string;
  stack: string[];
}

export interface ProcessStepItem {
  number: string;
  title: string;
  description: string;
  icon: "discover" | "strategize" | "design" | "engineer" | "launch";
}

export interface StudioMetricItem {
  value: string;
  label: string;
}

export interface OpenRoleItem {
  id: string;
  title: string;
  team: string;
  type: string;
  location: string;
  summary: string;
}

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "Studio", href: "/studio" },
  { label: "Insights", href: "/insights" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
] as const;

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: "software-development",
    title: "Software Development",
    description: "Build scalable products.",
    icon: "code",
    href: "/services#software-development",
  },
  {
    id: "ai-machine-learning",
    title: "AI & Machine Learning",
    description: "Turn data into intelligence.",
    icon: "cpu",
    href: "/services#ai-machine-learning",
  },
  {
    id: "product-engineering",
    title: "Product Engineering",
    description: "Design. Develop. Scale.",
    icon: "cube",
    href: "/services#product-engineering",
  },
  {
    id: "research-innovation",
    title: "Research & Innovation",
    description: "Explore. Experiment. Evolve.",
    icon: "flask",
    href: "/services#research-innovation",
  },
];

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: "talvex",
    slug: "talvex",
    title: "TALVEX",
    category: "Technology Studio",
    summary:
      "Futuristic digital presence and interactive web platform engineered for a deep-tech engineering collective.",
    thumbnail: "/images/projects/talvex.svg",
    stack: ["Next.js", "TypeScript", "WebGL", "Tailwind CSS"],
  },
  {
    id: "thinkwires",
    slug: "thinkwires",
    title: "ThinkWires",
    category: "Secure Knowledge Hub",
    summary:
      "Encrypted collaborative knowledge workspace with semantic search and real-time team synchronization.",
    thumbnail: "/images/projects/thinkwires.svg",
    stack: ["React", "PostgreSQL", "Vector Search", "Zero-Trust Auth"],
  },
  {
    id: "decisioniq",
    slug: "decisioniq",
    title: "DecisionIQ",
    category: "AI Decision Advisor",
    summary:
      "Intelligent decision-support platform transforming enterprise operational telemetry into actionable forecasts.",
    thumbnail: "/images/projects/decisioniq.svg",
    stack: ["Python", "Next.js", "LLM Workflows", "Analytics"],
  },
  {
    id: "sharma-ji-ki-tapri",
    slug: "sharma-ji-ki-tapri",
    title: "Sharma Ji Ki Tapri",
    category: "Web App • POS System",
    summary:
      "High-speed ordering and point-of-sale web application crafted for modern hospitality operations.",
    thumbnail: "/images/projects/sharma-ji-ki-tapri.svg",
    stack: ["Next.js", "Supabase", "Realtime Orders", "PWA"],
  },
  {
    id: "aquaworld",
    slug: "aquaworld",
    title: "AquaWorld",
    category: "Visitor Management System",
    summary:
      "End-to-end digital ticketing, capacity orchestration, and visitor flow portal for large-scale marine venues.",
    thumbnail: "/images/projects/aquaworld.jpg",
    stack: ["TypeScript", "QR Check-in", "Cloud Queueing", "Admin Suite"],
  },
];

export const STUDIO_METRICS: StudioMetricItem[] = [
  { value: "50+", label: "Projects Delivered" },
  { value: "20+", label: "Happy Clients" },
  { value: "100%", label: "Commitment" },
  { value: "∞", label: "Innovation" },
];

export const PROCESS_STEPS: ProcessStepItem[] = [
  {
    number: "01",
    title: "Discover",
    description: "Understand goals and explore ideas.",
    icon: "discover",
  },
  {
    number: "02",
    title: "Strategize",
    description: "Plan for success.",
    icon: "strategize",
  },
  {
    number: "03",
    title: "Design",
    description: "Craft exceptional experiences.",
    icon: "design",
  },
  {
    number: "04",
    title: "Engineer",
    description: "Build with precision.",
    icon: "engineer",
  },
  {
    number: "05",
    title: "Launch & Evolve",
    description: "Scale and grow together.",
    icon: "launch",
  },
];

export const OPEN_ROLES: OpenRoleItem[] = [
  {
    id: "frontend-developer",
    title: "Frontend Developer",
    team: "Product Engineering",
    type: "Full-Time",
    location: "Remote / Hybrid",
    summary:
      "Craft fluid, high-craft web interfaces with Next.js, TypeScript, Tailwind CSS, and Framer Motion.",
  },
  {
    id: "backend-developer",
    title: "Backend Developer",
    team: "Platform & Infrastructure",
    type: "Full-Time",
    location: "Remote / Hybrid",
    summary:
      "Architect resilient APIs, PostgreSQL schemas, and real-time cloud services built for scale.",
  },
  {
    id: "full-stack-developer",
    title: "Full-Stack Developer",
    team: "Core Studio",
    type: "Full-Time",
    location: "Remote / Hybrid",
    summary:
      "Own end-to-end digital products from architecture and database modeling through polished UI delivery.",
  },
  {
    id: "ai-ml-developer",
    title: "AI / ML Developer",
    team: "Applied Intelligence",
    type: "Full-Time",
    location: "Remote / Hybrid",
    summary:
      "Build production LLM workflows, retrieval systems, and intelligent automation pipelines.",
  },
  {
    id: "ui-ux-designer",
    title: "UI/UX Designer",
    team: "Design Systems",
    type: "Full-Time",
    location: "Remote / Hybrid",
    summary:
      "Shape dark-mode digital identities, interactive prototypes, and high-precision design systems.",
  },
  {
    id: "open-collaboration",
    title: "Open Collaboration",
    team: "Studio Network",
    type: "Contract / Partner",
    location: "Global",
    summary:
      "Are you a creative technologist, 3D artist, or systems architect? Pitch how we can build together.",
  },
];
