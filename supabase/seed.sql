-- Kinetic Apex Studios — Idempotent Seed Script
-- Safe to run multiple times: existing rows matched by slug/id are preserved.

-- 1. Projects
insert into public.projects (
  slug, title, category, filter_group, summary, overview, challenge, solution,
  architecture_highlights, thumbnail_url, tech_stack, year, featured, display_order, status
)
values
  (
    'talvex',
    'TALVEX',
    'Technology Studio',
    'Technology',
    'Futuristic digital presence and interactive web platform engineered for a deep-tech engineering collective.',
    'TALVEX required an obsidian-grade web experience capable of expressing advanced engineering precision while maintaining instantaneous navigation and crisp typography across devices.',
    'Communicate multi-disciplinary R&D capabilities without overwhelming visitors or sacrificing Core Web Vitals behind heavy 3D assets.',
    'Engineered a modular Next.js App Router architecture pairing GPU-accelerated motion choreography with lightweight dark-glass components and progressive media loading.',
    array[
      'Server-rendered showcase routes with streaming suspense boundaries',
      'Reduced-motion-aware Framer Motion and CSS specular lighting system',
      'Modular CMS-ready case study and capability schemas'
    ],
    '/images/projects/talvex.svg',
    array['Next.js', 'TypeScript', 'WebGL', 'Tailwind CSS'],
    '2025',
    true,
    1,
    'published'
  ),
  (
    'thinkwires',
    'ThinkWires',
    'Secure Knowledge Hub',
    'AI & Knowledge',
    'Encrypted collaborative knowledge workspace with semantic search and real-time team synchronization.',
    'ThinkWires unifies fragmented engineering documentation, research notes, and technical decisions into a searchable, access-controlled knowledge graph.',
    'Teams needed sub-second semantic retrieval across dense technical records while preserving strict row-level isolation across workspaces.',
    'Implemented hybrid lexical and vector indexing over PostgreSQL alongside role-scoped authentication and responsive keyboard-first navigation.',
    array[
      'Row-Level Security policies enforcing tenant and workspace boundaries',
      'Hybrid full-text and vector similarity query pipeline',
      'Optimistic document editing with conflict-safe state syncing'
    ],
    '/images/projects/thinkwires.svg',
    array['React', 'PostgreSQL', 'Vector Search', 'Zero-Trust Auth'],
    '2025',
    true,
    2,
    'published'
  ),
  (
    'decisioniq',
    'DecisionIQ',
    'AI Decision Advisor',
    'AI & Knowledge',
    'Intelligent decision-support platform transforming enterprise operational telemetry into actionable forecasts.',
    'DecisionIQ helps product and operations leaders evaluate trade-offs using structured scenario modeling and explainable AI summaries.',
    'Raw operational dashboards left stakeholders parsing dozens of disconnected charts without clear risk signals or recommended next actions.',
    'Built an analytical workflow engine combining deterministic metric pipelines with constrained LLM synthesis tied directly to verified source records.',
    array[
      'Deterministic telemetry aggregation before model inference',
      'Traceable citations linking every AI insight to underlying metrics',
      'Interactive scenario comparison panels with exportable briefs'
    ],
    '/images/projects/decisioniq.svg',
    array['Python', 'Next.js', 'LLM Workflows', 'Analytics'],
    '2025',
    true,
    3,
    'published'
  ),
  (
    'sharma-ji-ki-tapri',
    'Sharma Ji Ki Tapri',
    'Web App • POS System',
    'Systems & Web',
    'High-speed ordering and point-of-sale web application crafted for modern hospitality operations.',
    'A custom hospitality ordering and counter POS platform designed for rapid ticket throughput, live kitchen sync, and effortless daily reconciliation.',
    'High-volume peak hours demanded near-zero input latency, offline-tolerant queue handling, and clear counter-to-kitchen status visibility.',
    'Delivered a responsive touch-friendly web POS with real-time order state broadcasting, itemized billing, and streamlined menu management.',
    array[
      'Realtime order queue synchronization between counter and prep displays',
      'Touch-optimized POS layout built for rapid single-tap modifiers',
      'Automated daily summary ledger and SKU availability toggles'
    ],
    '/images/projects/sharma-ji-ki-tapri.svg',
    array['Next.js', 'Supabase', 'Realtime Orders', 'PWA'],
    '2025',
    true,
    4,
    'published'
  ),
  (
    'aquaworld',
    'AquaWorld',
    'Visitor Management System',
    'Systems & Web',
    'End-to-end digital ticketing, capacity orchestration, and visitor flow portal for large-scale marine venues.',
    'AquaWorld streamlines timed-entry bookings, gate validation, and zone capacity monitoring across high-footfall public exhibition spaces.',
    'Manual gate verification created bottlenecks during peak weekend windows and offered limited real-time visibility into zone occupancy.',
    'Architected a unified booking and QR gate-verification platform backed by atomic slot allocation and live capacity telemetry.',
    array[
      'Atomic time-slot reservation preventing double-booked entry windows',
      'Instant QR pass verification designed for mobile gate scanners',
      'Live occupancy dashboard for operations and crowd flow routing'
    ],
    '/images/projects/aquaworld.jpg',
    array['TypeScript', 'QR Check-in', 'Cloud Queueing', 'Admin Suite'],
    '2025',
    true,
    5,
    'published'
  )
on conflict (slug) do nothing;

-- 2. Services
insert into public.services (
  slug, title, short_description, full_description, icon_key, deliverables, capabilities, display_order, is_active
)
values
  (
    'software-development',
    'Software Development',
    'Build scalable products.',
    'Full-stack web platforms, resilient APIs, and cloud-native applications engineered with clean TypeScript architectures and rigorous reliability.',
    'code',
    array['Next.js & React web applications', 'REST & server-action backend architectures', 'PostgreSQL schema design & Row-Level Security', 'Automated CI/CD & Vercel production pipelines'],
    array['Next.js App Router', 'TypeScript', 'PostgreSQL', 'Cloud APIs'],
    1,
    true
  ),
  (
    'ai-machine-learning',
    'AI & Machine Learning',
    'Turn data into intelligence.',
    'Practical applied AI systems—from semantic knowledge retrieval and decision advisors to workflow automation grounded in your domain data.',
    'cpu',
    array['Retrieval-augmented knowledge hubs', 'Structured LLM decision & triage pipelines', 'Evaluation harnesses & deterministic guardrails', 'Vector indexing & hybrid search infrastructure'],
    array['Applied LLMs', 'Vector Search', 'Python Services', 'AI Guardrails'],
    2,
    true
  ),
  (
    'product-engineering',
    'Product Engineering',
    'Design. Develop. Scale.',
    'End-to-end product execution combining futuristic dark-mode design systems, tactile interaction design, and production frontend engineering.',
    'cube',
    array['Design systems & reusable component libraries', 'Interactive motion choreography & accessibility', 'Admin control panels & operational dashboards', 'Performance & Core Web Vitals optimization'],
    array['Design Systems', 'Framer Motion', 'Tailwind CSS', 'Admin Portals'],
    3,
    true
  ),
  (
    'research-innovation',
    'Research & Innovation',
    'Explore. Experiment. Evolve.',
    'Rapid technical prototyping, architecture spikes, and emerging-tech R&D to validate ambitious product concepts before full-scale investment.',
    'flask',
    array['Interactive proof-of-concept builds', 'AI feasibility & latency benchmarking', 'System architecture audits & modernization plans', 'Next-generation UX & WebGL explorations'],
    array['Rapid R&D', 'Architecture Audits', 'Prototyping', 'Technical Strategy'],
    4,
    true
  )
on conflict (slug) do nothing;

-- 3. Insights
insert into public.insights (
  slug, title, topic, read_time, excerpt, content, sections, author_name, tags, status, published_at
)
values
  (
    'architecting-low-latency-ai-decision-systems',
    'Architecting Low-Latency AI Decision Systems',
    'Applied AI',
    '6 min read',
    'How combining deterministic metric pipelines with constrained model synthesis keeps enterprise AI fast, auditable, and reliable.',
    '',
    '[{"heading":"Separate Calculation from Synthesis","body":["High-stakes operational tools fail when language models are asked to perform raw arithmetic or infer unverified totals. In systems like DecisionIQ, deterministic SQL and Python pipelines compute every baseline metric before an AI layer ever touches the context.","By passing verified structured summaries rather than raw logs into the model, latency drops dramatically and every generated recommendation remains traceable to exact numbers."]},{"heading":"Design for Verification First","body":["Trustworthy AI interfaces surface provenance alongside conclusions. Inline citations, confidence boundaries, and one-click drill-downs allow operators to inspect the underlying telemetry in seconds."]}]'::jsonb,
    'Kinetic Apex Engineering',
    array['Applied AI', 'Architecture'],
    'published',
    '2025-11-18T00:00:00Z'
  ),
  (
    'obsidian-systems-crafting-high-contrast-dark-ui',
    'Obsidian Systems: Crafting High-Contrast Dark UI',
    'Design Systems',
    '5 min read',
    'Why true obsidian surfaces rely on subtle specular borders, restrained ice-blue accents, and disciplined hierarchy rather than neon clutter.',
    '',
    '[{"heading":"Depth Through Specular Hairlines","body":["On deep #04060A canvases, heavy drop shadows disappear. Hierarchy comes instead from 1px translucent borders, calibrated backdrop blur, and directional top-edge highlights that mimic precision glass.","Keeping accent colors tightly scoped—ice steel-blue for focal typography and amber for sequential process cues—preserves visual calm across complex multi-section layouts."]},{"heading":"Motion With Restraint","body":["Micro-interactions should clarify state changes without delaying user intent. Every reveal and carousel transition in our system honors prefers-reduced-motion out of the box."]}]'::jsonb,
    'Kinetic Apex Design',
    array['Design Systems', 'UI'],
    'published',
    '2025-10-29T00:00:00Z'
  ),
  (
    'zero-trust-knowledge-hubs-with-postgresql-rls',
    'Zero-Trust Knowledge Hubs with PostgreSQL RLS',
    'Architecture',
    '7 min read',
    'Enforcing tenant isolation and role-based admin control directly at the database layer using Supabase PostgreSQL and SSR cookies.',
    '',
    '[{"heading":"Security Beyond Route Guards","body":["Protecting /admin routes in Next.js proxy middleware is only the outer perimeter. Enforcing Row-Level Security (RLS) policies in PostgreSQL ensures that even direct queries are bounded by verified JWT claims.","Pair public read policies for published records with strict admin app_metadata checks for mutations, keeping CMS workflows both ergonomic and auditable."]}]'::jsonb,
    'Kinetic Apex Platform',
    array['PostgreSQL', 'Security'],
    'published',
    '2025-10-12T00:00:00Z'
  ),
  (
    'from-prototype-to-production-five-stage-loop',
    'From Prototype to Production: Our 5-Stage Loop',
    'Engineering',
    '4 min read',
    'Inside our Discover, Strategize, Design, Engineer, and Launch & Evolve workflow for shipping full-stack digital products.',
    '',
    '[{"heading":"Alignment Before Velocity","body":["Speed without alignment creates rework. Our Discover and Strategize phases lock in user journeys, data contracts, and edge cases before UI assembly begins.","Once in Engineering, shared TypeScript schemas and component primitives keep frontend, backend, and admin surfaces moving in lockstep."]}]'::jsonb,
    'Kinetic Apex Studios',
    array['Engineering', 'Process'],
    'published',
    '2025-09-24T00:00:00Z'
  )
on conflict (slug) do nothing;

-- 4. Job Positions
insert into public.job_positions (
  slug, title, department, location, employment_type, description, responsibilities, requirements, is_open, display_order
)
values
  (
    'frontend-developer',
    'Frontend Developer',
    'Product Engineering',
    'Remote / Hybrid',
    'Full-Time',
    'Craft fluid, high-craft web interfaces with Next.js, TypeScript, Tailwind CSS, and Framer Motion.',
    array['Build responsive, accessible App Router interfaces from high-precision design specs', 'Develop reusable design-system primitives with clean TypeScript APIs', 'Implement smooth, reduced-motion-friendly interactions using Framer Motion'],
    array['Strong command of React, Next.js App Router, TypeScript, and modern CSS', 'Keen eye for spacing, typography, dark-mode contrast, and micro-interactions', 'Experience profiling and optimizing Core Web Vitals'],
    true,
    1
  ),
  (
    'backend-developer',
    'Backend Developer',
    'Platform & Infrastructure',
    'Remote / Hybrid',
    'Full-Time',
    'Architect resilient APIs, PostgreSQL schemas, and real-time cloud services built for scale.',
    array['Design normalized PostgreSQL schemas, indexes, and Row-Level Security policies', 'Build type-safe API routes, server actions, and external service integrations', 'Ensure secure file storage, auth flows, and observability across deployments'],
    array['Solid experience with PostgreSQL, Supabase or Node.js backend services', 'Deep understanding of authentication, RBAC, and API input validation', 'Track record shipping production systems with clean error handling'],
    true,
    2
  ),
  (
    'full-stack-developer',
    'Full-Stack Developer',
    'Core Studio',
    'Remote / Hybrid',
    'Full-Time',
    'Own end-to-end digital products from architecture and database modeling through polished UI delivery.',
    array['Lead feature delivery across Next.js frontend, server actions, and database layers', 'Collaborate directly with designers and founders on technical trade-offs', 'Maintain clean, modular codebases ready for long-term client handoff'],
    array['Proven experience shipping production Next.js + TypeScript + SQL applications', 'Comfort moving seamlessly between UI craft and backend architecture', 'Clear written communication and ownership mindset'],
    true,
    3
  ),
  (
    'ai-ml-developer',
    'AI / ML Developer',
    'Applied Intelligence',
    'Remote / Hybrid',
    'Full-Time',
    'Build production LLM workflows, retrieval systems, and intelligent automation pipelines.',
    array['Architect RAG pipelines, structured extraction workflows, and evaluation suites', 'Optimize latency, token efficiency, and deterministic guardrails', 'Integrate AI capabilities cleanly into interactive web applications'],
    array['Hands-on experience with Python/TypeScript AI orchestration and vector search', 'Strong grounding in prompt evaluation, grounding, and failure-mode testing', 'Ability to turn experimental research into dependable product features'],
    true,
    4
  ),
  (
    'ui-ux-designer',
    'UI/UX Designer',
    'Design Systems',
    'Remote / Hybrid',
    'Full-Time',
    'Shape dark-mode digital identities, interactive prototypes, and high-precision design systems.',
    array['Design end-to-end web experiences, dashboards, and component libraries in Figma', 'Establish clear typographic hierarchy, states, and responsive breakpoints', 'Partner closely with engineers during implementation QA'],
    array['Portfolio demonstrating refined digital product and web design craft', 'Systematic thinking around tokens, accessibility, and multi-device layouts', 'Comfort iterating directly with engineering teams'],
    true,
    5
  ),
  (
    'open-collaboration',
    'Open Collaboration',
    'Studio Network',
    'Global',
    'Contract / Partner',
    'Are you a creative technologist, 3D artist, or systems architect? Pitch how we can build together.',
    array['Collaborate on specialized 3D/WebGL, AI R&D, or strategic engineering engagements', 'Integrate smoothly with our studio sprint cadence and quality bar'],
    array['Demonstrable depth in your craft with shipped work or technical demos', 'Strong async collaboration and reliability'],
    true,
    6
  )
on conflict (slug) do nothing;

-- 5. Default Site Settings
insert into public.site_settings (id)
values ('default')
on conflict (id) do nothing;
