export interface CaseStudy {
  id: string;
  slug: string;
  title: string;
  category: string;
  filterGroup: "Technology" | "AI & Knowledge" | "Systems & Web";
  summary: string;
  overview: string;
  challenge: string;
  solution: string;
  architectureHighlights: string[];
  thumbnail: string;
  stack: string[];
  year: string;
}

export interface ServiceDetail {
  id: string;
  title: string;
  tagline: string;
  description: string;
  icon: "code" | "cpu" | "cube" | "flask";
  deliverables: string[];
  capabilities: string[];
}

export interface InsightArticle {
  slug: string;
  title: string;
  topic: "Engineering" | "Applied AI" | "Architecture" | "Design Systems";
  publishedAt: string;
  readTime: string;
  author: string;
  excerpt: string;
  sections: {
    heading: string;
    body: string[];
  }[];
}

export interface CareerRoleDetail {
  id: string;
  title: string;
  team: string;
  type: "Full-Time" | "Contract / Partner";
  location: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "talvex",
    slug: "talvex",
    title: "TALVEX",
    category: "Technology Studio",
    filterGroup: "Technology",
    summary:
      "Futuristic digital presence and interactive web platform engineered for a deep-tech engineering collective.",
    overview:
      "TALVEX required an obsidian-grade web experience capable of expressing advanced engineering precision while maintaining instantaneous navigation and crisp typography across devices.",
    challenge:
      "Communicate multi-disciplinary R&D capabilities without overwhelming visitors or sacrificing Core Web Vitals behind heavy 3D assets.",
    solution:
      "Engineered a modular Next.js App Router architecture pairing GPU-accelerated motion choreography with lightweight dark-glass components and progressive media loading.",
    architectureHighlights: [
      "Server-rendered showcase routes with streaming suspense boundaries",
      "Reduced-motion-aware Framer Motion and CSS specular lighting system",
      "Modular CMS-ready case study and capability schemas",
    ],
    thumbnail: "/images/projects/talvex.svg",
    stack: ["Next.js", "TypeScript", "WebGL", "Tailwind CSS"],
    year: "2025",
  },
  {
    id: "thinkwires",
    slug: "thinkwires",
    title: "ThinkWires",
    category: "Secure Knowledge Hub",
    filterGroup: "AI & Knowledge",
    summary:
      "Encrypted collaborative knowledge workspace with semantic search and real-time team synchronization.",
    overview:
      "ThinkWires unifies fragmented engineering documentation, research notes, and technical decisions into a searchable, access-controlled knowledge graph.",
    challenge:
      "Teams needed sub-second semantic retrieval across dense technical records while preserving strict row-level isolation across workspaces.",
    solution:
      "Implemented hybrid lexical and vector indexing over PostgreSQL alongside role-scoped authentication and responsive keyboard-first navigation.",
    architectureHighlights: [
      "Row-Level Security policies enforcing tenant and workspace boundaries",
      "Hybrid full-text and vector similarity query pipeline",
      "Optimistic document editing with conflict-safe state syncing",
    ],
    thumbnail: "/images/projects/thinkwires.svg",
    stack: ["React", "PostgreSQL", "Vector Search", "Zero-Trust Auth"],
    year: "2025",
  },
  {
    id: "decisioniq",
    slug: "decisioniq",
    title: "DecisionIQ",
    category: "AI Decision Advisor",
    filterGroup: "AI & Knowledge",
    summary:
      "Intelligent decision-support platform transforming enterprise operational telemetry into actionable forecasts.",
    overview:
      "DecisionIQ helps product and operations leaders evaluate trade-offs using structured scenario modeling and explainable AI summaries.",
    challenge:
      "Raw operational dashboards left stakeholders parsing dozens of disconnected charts without clear risk signals or recommended next actions.",
    solution:
      "Built an analytical workflow engine combining deterministic metric pipelines with constrained LLM synthesis tied directly to verified source records.",
    architectureHighlights: [
      "Deterministic telemetry aggregation before model inference",
      "Traceable citations linking every AI insight to underlying metrics",
      "Interactive scenario comparison panels with exportable briefs",
    ],
    thumbnail: "/images/projects/decisioniq.svg",
    stack: ["Python", "Next.js", "LLM Workflows", "Analytics"],
    year: "2025",
  },
  {
    id: "sharma-ji-ki-tapri",
    slug: "sharma-ji-ki-tapri",
    title: "Sharma Ji Ki Tapri",
    category: "Web App • POS System",
    filterGroup: "Systems & Web",
    summary:
      "High-speed ordering and point-of-sale web application crafted for modern hospitality operations.",
    overview:
      "A custom hospitality ordering and counter POS platform designed for rapid ticket throughput, live kitchen sync, and effortless daily reconciliation.",
    challenge:
      "High-volume peak hours demanded near-zero input latency, offline-tolerant queue handling, and clear counter-to-kitchen status visibility.",
    solution:
      "Delivered a responsive touch-friendly web POS with real-time order state broadcasting, itemized billing, and streamlined menu management.",
    architectureHighlights: [
      "Realtime order queue synchronization between counter and prep displays",
      "Touch-optimized POS layout built for rapid single-tap modifiers",
      "Automated daily summary ledger and SKU availability toggles",
    ],
    thumbnail: "/images/projects/sharma-ji-ki-tapri.svg",
    stack: ["Next.js", "Supabase", "Realtime Orders", "PWA"],
    year: "2025",
  },
  {
    id: "aquaworld",
    slug: "aquaworld",
    title: "AquaWorld",
    category: "Visitor Management System",
    filterGroup: "Systems & Web",
    summary:
      "End-to-end digital ticketing, capacity orchestration, and visitor flow portal for large-scale marine venues.",
    overview:
      "AquaWorld streamlines timed-entry bookings, gate validation, and zone capacity monitoring across high-footfall public exhibition spaces.",
    challenge:
      "Manual gate verification created bottlenecks during peak weekend windows and offered limited real-time visibility into zone occupancy.",
    solution:
      "Architected a unified booking and QR gate-verification platform backed by atomic slot allocation and live capacity telemetry.",
    architectureHighlights: [
      "Atomic time-slot reservation preventing double-booked entry windows",
      "Instant QR pass verification designed for mobile gate scanners",
      "Live occupancy dashboard for operations and crowd flow routing",
    ],
    thumbnail: "/images/projects/aquaworld.jpg",
    stack: ["TypeScript", "QR Check-in", "Cloud Queueing", "Admin Suite"],
    year: "2025",
  },
];

export const SERVICE_DETAILS: ServiceDetail[] = [
  {
    id: "software-development",
    title: "Software Development",
    tagline: "Build scalable products.",
    description:
      "Full-stack web platforms, resilient APIs, and cloud-native applications engineered with clean TypeScript architectures and rigorous reliability.",
    icon: "code",
    deliverables: [
      "Next.js & React web applications",
      "REST & server-action backend architectures",
      "PostgreSQL schema design & Row-Level Security",
      "Automated CI/CD & Vercel production pipelines",
    ],
    capabilities: ["Next.js App Router", "TypeScript", "PostgreSQL", "Cloud APIs"],
  },
  {
    id: "ai-machine-learning",
    title: "AI & Machine Learning",
    tagline: "Turn data into intelligence.",
    description:
      "Practical applied AI systems—from semantic knowledge retrieval and decision advisors to workflow automation grounded in your domain data.",
    icon: "cpu",
    deliverables: [
      "Retrieval-augmented knowledge hubs",
      "Structured LLM decision & triage pipelines",
      "Evaluation harnesses & deterministic guardrails",
      "Vector indexing & hybrid search infrastructure",
    ],
    capabilities: ["Applied LLMs", "Vector Search", "Python Services", "AI Guardrails"],
  },
  {
    id: "product-engineering",
    title: "Product Engineering",
    tagline: "Design. Develop. Scale.",
    description:
      "End-to-end product execution combining futuristic dark-mode design systems, tactile interaction design, and production frontend engineering.",
    icon: "cube",
    deliverables: [
      "Design systems & reusable component libraries",
      "Interactive motion choreography & accessibility",
      "Admin control panels & operational dashboards",
      "Performance & Core Web Vitals optimization",
    ],
    capabilities: ["Design Systems", "Framer Motion", "Tailwind CSS", "Admin Portals"],
  },
  {
    id: "research-innovation",
    title: "Research & Innovation",
    tagline: "Explore. Experiment. Evolve.",
    description:
      "Rapid technical prototyping, architecture spikes, and emerging-tech R&D to validate ambitious product concepts before full-scale investment.",
    icon: "flask",
    deliverables: [
      "Interactive proof-of-concept builds",
      "AI feasibility & latency benchmarking",
      "System architecture audits & modernization plans",
      "Next-generation UX & WebGL explorations",
    ],
    capabilities: ["Rapid R&D", "Architecture Audits", "Prototyping", "Technical Strategy"],
  },
];

export const STUDIO_PRINCIPLES = [
  {
    index: "01",
    title: "Engineering Precision",
    description:
      "Every interface is backed by strict type safety, predictable data flows, and resilient server boundaries.",
  },
  {
    index: "02",
    title: "Clarity in Complexity",
    description:
      "We turn dense AI pipelines, POS workflows, and enterprise telemetry into calm, intuitive tools.",
  },
  {
    index: "03",
    title: "High-Contrast Craft",
    description:
      "Visual restraint, purposeful lighting, and responsive ergonomics ensure products feel deliberate on every screen.",
  },
  {
    index: "04",
    title: "Built to Evolve",
    description:
      "Modular schemas, clean documentation, and scalable cloud foundations let teams iterate long after launch.",
  },
] as const;

export const INSIGHTS_ARTICLES: InsightArticle[] = [
  {
    slug: "architecting-low-latency-ai-decision-systems",
    title: "Architecting Low-Latency AI Decision Systems",
    topic: "Applied AI",
    publishedAt: "2025-11-18",
    readTime: "6 min read",
    author: "Kinetic Apex Engineering",
    excerpt:
      "How combining deterministic metric pipelines with constrained model synthesis keeps enterprise AI fast, auditable, and reliable.",
    sections: [
      {
        heading: "Separate Calculation from Synthesis",
        body: [
          "High-stakes operational tools fail when language models are asked to perform raw arithmetic or infer unverified totals. In systems like DecisionIQ, deterministic SQL and Python pipelines compute every baseline metric before an AI layer ever touches the context.",
          "By passing verified structured summaries rather than raw logs into the model, latency drops dramatically and every generated recommendation remains traceable to exact numbers.",
        ],
      },
      {
        heading: "Design for Verification First",
        body: [
          "Trustworthy AI interfaces surface provenance alongside conclusions. Inline citations, confidence boundaries, and one-click drill-downs allow operators to inspect the underlying telemetry in seconds.",
        ],
      },
    ],
  },
  {
    slug: "obsidian-systems-crafting-high-contrast-dark-ui",
    title: "Obsidian Systems: Crafting High-Contrast Dark UI",
    topic: "Design Systems",
    publishedAt: "2025-10-29",
    readTime: "5 min read",
    author: "Kinetic Apex Design",
    excerpt:
      "Why true obsidian surfaces rely on subtle specular borders, restrained ice-blue accents, and disciplined hierarchy rather than neon clutter.",
    sections: [
      {
        heading: "Depth Through Specular Hairlines",
        body: [
          "On deep #04060A canvases, heavy drop shadows disappear. Hierarchy comes instead from 1px translucent borders, calibrated backdrop blur, and directional top-edge highlights that mimic precision glass.",
          "Keeping accent colors tightly scoped—ice steel-blue for focal typography and amber for sequential process cues—preserves visual calm across complex multi-section layouts.",
        ],
      },
      {
        heading: "Motion With Restraint",
        body: [
          "Micro-interactions should clarify state changes without delaying user intent. Every reveal and carousel transition in our system honors prefers-reduced-motion out of the box.",
        ],
      },
    ],
  },
  {
    slug: "zero-trust-knowledge-hubs-with-postgresql-rls",
    title: "Zero-Trust Knowledge Hubs with PostgreSQL RLS",
    topic: "Architecture",
    publishedAt: "2025-10-12",
    readTime: "7 min read",
    author: "Kinetic Apex Platform",
    excerpt:
      "Enforcing tenant isolation and role-based admin control directly at the database layer using Supabase PostgreSQL and SSR cookies.",
    sections: [
      {
        heading: "Security Beyond Route Guards",
        body: [
          "Protecting /admin routes in Next.js proxy middleware is only the outer perimeter. Enforcing Row-Level Security (RLS) policies in PostgreSQL ensures that even direct queries are bounded by verified JWT claims.",
          "Pair public read policies for published records with strict admin app_metadata checks for mutations, keeping CMS workflows both ergonomic and auditable.",
        ],
      },
    ],
  },
  {
    slug: "from-prototype-to-production-five-stage-loop",
    title: "From Prototype to Production: Our 5-Stage Loop",
    topic: "Engineering",
    publishedAt: "2025-09-24",
    readTime: "4 min read",
    author: "Kinetic Apex Studios",
    excerpt:
      "Inside our Discover, Strategize, Design, Engineer, and Launch & Evolve workflow for shipping full-stack digital products.",
    sections: [
      {
        heading: "Alignment Before Velocity",
        body: [
          "Speed without alignment creates rework. Our Discover and Strategize phases lock in user journeys, data contracts, and edge cases before UI assembly begins.",
          "Once in Engineering, shared TypeScript schemas and component primitives keep frontend, backend, and admin surfaces moving in lockstep.",
        ],
      },
    ],
  },
];

export const CAREER_ROLE_DETAILS: CareerRoleDetail[] = [
  {
    id: "frontend-developer",
    title: "Frontend Developer",
    team: "Product Engineering",
    type: "Full-Time",
    location: "Remote / Hybrid",
    summary:
      "Craft fluid, high-craft web interfaces with Next.js, TypeScript, Tailwind CSS, and Framer Motion.",
    responsibilities: [
      "Build responsive, accessible App Router interfaces from high-precision design specs",
      "Develop reusable design-system primitives with clean TypeScript APIs",
      "Implement smooth, reduced-motion-friendly interactions using Framer Motion",
    ],
    requirements: [
      "Strong command of React, Next.js App Router, TypeScript, and modern CSS",
      "Keen eye for spacing, typography, dark-mode contrast, and micro-interactions",
      "Experience profiling and optimizing Core Web Vitals",
    ],
  },
  {
    id: "backend-developer",
    title: "Backend Developer",
    team: "Platform & Infrastructure",
    type: "Full-Time",
    location: "Remote / Hybrid",
    summary:
      "Architect resilient APIs, PostgreSQL schemas, and real-time cloud services built for scale.",
    responsibilities: [
      "Design normalized PostgreSQL schemas, indexes, and Row-Level Security policies",
      "Build type-safe API routes, server actions, and external service integrations",
      "Ensure secure file storage, auth flows, and observability across deployments",
    ],
    requirements: [
      "Solid experience with PostgreSQL, Supabase or Node.js backend services",
      "Deep understanding of authentication, RBAC, and API input validation",
      "Track record shipping production systems with clean error handling",
    ],
  },
  {
    id: "full-stack-developer",
    title: "Full-Stack Developer",
    team: "Core Studio",
    type: "Full-Time",
    location: "Remote / Hybrid",
    summary:
      "Own end-to-end digital products from architecture and database modeling through polished UI delivery.",
    responsibilities: [
      "Lead feature delivery across Next.js frontend, server actions, and database layers",
      "Collaborate directly with designers and founders on technical trade-offs",
      "Maintain clean, modular codebases ready for long-term client handoff",
    ],
    requirements: [
      "Proven experience shipping production Next.js + TypeScript + SQL applications",
      "Comfort moving seamlessly between UI craft and backend architecture",
      "Clear written communication and ownership mindset",
    ],
  },
  {
    id: "ai-ml-developer",
    title: "AI / ML Developer",
    team: "Applied Intelligence",
    type: "Full-Time",
    location: "Remote / Hybrid",
    summary:
      "Build production LLM workflows, retrieval systems, and intelligent automation pipelines.",
    responsibilities: [
      "Architect RAG pipelines, structured extraction workflows, and evaluation suites",
      "Optimize latency, token efficiency, and deterministic guardrails",
      "Integrate AI capabilities cleanly into interactive web applications",
    ],
    requirements: [
      "Hands-on experience with Python/TypeScript AI orchestration and vector search",
      "Strong grounding in prompt evaluation, grounding, and failure-mode testing",
      "Ability to turn experimental research into dependable product features",
    ],
  },
  {
    id: "ui-ux-designer",
    title: "UI/UX Designer",
    team: "Design Systems",
    type: "Full-Time",
    location: "Remote / Hybrid",
    summary:
      "Shape dark-mode digital identities, interactive prototypes, and high-precision design systems.",
    responsibilities: [
      "Design end-to-end web experiences, dashboards, and component libraries in Figma",
      "Establish clear typographic hierarchy, states, and responsive breakpoints",
      "Partner closely with engineers during implementation QA",
    ],
    requirements: [
      "Portfolio demonstrating refined digital product and web design craft",
      "Systematic thinking around tokens, accessibility, and multi-device layouts",
      "Comfort iterating directly with engineering teams",
    ],
  },
  {
    id: "open-collaboration",
    title: "Open Collaboration",
    team: "Studio Network",
    type: "Contract / Partner",
    location: "Global",
    summary:
      "Are you a creative technologist, 3D artist, or systems architect? Pitch how we can build together.",
    responsibilities: [
      "Collaborate on specialized 3D/WebGL, AI R&D, or strategic engineering engagements",
      "Integrate smoothly with our studio sprint cadence and quality bar",
    ],
    requirements: [
      "Demonstrable depth in your craft with shipped work or technical demos",
      "Strong async collaboration and reliability",
    ],
  },
];
