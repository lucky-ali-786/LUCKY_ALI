export type ProjectCategory =
  | 'All'
  | 'Agentic & Gen AI'
  | 'Scalable Systems'
  | 'Full-Stack';

export type ProjectIconKey = 'shield' | 'stack' | 'graph' | 'codeblock';

export interface ArchitectureNode {
  id: string;
  title: string;
  subtitle: string;
  layer: 'Client' | 'Security' | 'Orchestration' | 'Storage' | 'AI Engine' | 'Observability';
  detail: string;
}

export interface ProjectItem {
  id: string;
  slug: 'cipherdrop' | 'nexus' | 'graph-cv' | 'apex-builder';
  title: string;
  subtitle: string;
  categories: Exclude<ProjectCategory, 'All'>[];
  icon: ProjectIconKey;
  summary: string;
  highlights: string[];
  metricHighlight: string;
  techStack: string[];
  displayUrl: string;
  liveUrl?: string;
  githubUrl: string;
  hasPublicLiveDemo: boolean;
  architectureNodes: ArchitectureNode[];
  architectureMetrics: { label: string; value: string }[];
}

export interface EngineeringPillar {
  id: string;
  title: string;
  description: string;
  icon: 'code' | 'sparkle' | 'graph' | 'server';
}

export interface SkillGroup {
  id: string;
  title: string;
  icon: 'code' | 'brain' | 'database' | 'cloud';
  items: string[];
}

export interface TimelineEntry {
  id: string;
  type: 'work' | 'education';
  period: string;
  roleOrDegree: string;
  organization: string;
  location: string;
  badge?: string;
  highlights?: { text: string; boldSegments?: string[] }[];
}

export interface AchievementItem {
  id: string;
  title: string;
  metric: string;
  subtitle: string;
  detail: string;
  icon: 'trophy' | 'chart' | 'target';
  url?: string;
  linkLabel?: string;
}

export const RESUME_URL = '/assets/aistudio/latest_resume1_cc4a711f.pdf';
export const PORTRAIT_URL = '/src/assets/images/lucky_ali_portrait_1796408562700.jpg';
export const PORTRAIT_FALLBACK_URL = '/assets/aistudio/Screenshot_2026-12-04_220536_98323213.png';

export const PROFILE = {
  name: 'Lucky Ali',
  monogram: 'LA',
  eyebrow: 'BUILDING SCALABLE SYSTEMS · BIT MESRA',
  roles: [
    'Full-Stack Developer',
    'Gen AI Engineer',
    'Agentic AI',
    'Building Scalable Systems',
  ],
  summary:
    'B.Tech CSE undergraduate (9.06 CGPA) architecting zero-knowledge web vaults, distributed async queues, and multi-agent AI pipelines engineered for production reliability.',
  availabilityText: 'Open to Roles',
  email: 'luckyali7826@gmail.com',
  phone: '+91 6201899199',
  phoneHref: 'tel:+916201899199',
  location: 'Ranchi, Jharkhand',
  institution: 'Birla Institute of Technology, Mesra',
  cgpa: '9.06',
  dsaCount: '1,600+',
  socials: {
    github: {
      label: 'GitHub',
      handle: 'lucky-ali-786',
      url: 'https://github.com/lucky-ali-786',
    },
    linkedin: {
      label: 'LinkedIn',
      handle: 'lucky-ali-82b499331',
      url: 'https://linkedin.com/in/lucky-ali-82b499331',
    },
    leetcode: {
      label: 'LeetCode',
      handle: 'ALI-786-836',
      url: 'https://leetcode.com/u/ALI-786-836',
    },
    codolio: {
      label: 'Codolio',
      handle: 'luckyali786_',
      url: 'https://codolio.com/profile/luckyali786_',
    },
    email: {
      label: 'Email',
      handle: 'luckyali7826@gmail.com',
      url: 'mailto:luckyali7826@gmail.com',
    },
  },
  heroMetrics: [
    { value: '1,600+', label: 'DSA Solved' },
    { value: '9.06', label: 'CGPA · BIT Mesra' },
    { value: 'GRiD 8.0', label: 'Semi-Finalist' },
  ],
} as const;

export const NAV_LINKS = [
  { id: 'projects', label: 'Projects' },
  { id: 'coding', label: 'Coding' },
  { id: 'skills', label: 'Skills' },
  { id: 'timeline', label: 'Timeline' },
  { id: 'contact', label: 'Contact' },
] as const;

export const PROJECT_FILTERS: ProjectCategory[] = [
  'All',
  'Agentic & Gen AI',
  'Scalable Systems',
  'Full-Stack',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'cipherdrop',
    slug: 'cipherdrop',
    title: 'CipherDrop',
    subtitle: 'Zero-Knowledge Document Vault',
    categories: ['Scalable Systems', 'Full-Stack'],
    icon: 'shield',
    summary:
      'Client-side AES-256-GCM encryption via Web Crypto API, HMAC blind indexing, URL hash-fragment sharing, Backblaze B2 storage, and async BullMQ/Redis ClamAV malware scanning with Prometheus/Grafana observability.',
    highlights: [
      'Encrypts files strictly in the browser using Web Crypto API (AES-256-GCM) with decryption keys confined to the URL #hash fragment.',
      'Implements HMAC blind indexing so servers resolve vault metadata without ever accessing plaintext filenames or keys.',
      'Offloads ClamAV malware scanning to isolated BullMQ/Redis worker queues backed by Backblaze B2 object storage.',
      'Instrumented with Prometheus metrics and Grafana dashboards for real-time queue latency and throughput visibility.',
    ],
    metricHighlight: 'Zero-Knowledge · Client-Side AES-256-GCM',
    techStack: ['Web Crypto API', 'React', 'BullMQ / Redis', 'Backblaze B2'],
    displayUrl: 'github.com/lucky-ali-786/CipherDrop',
    githubUrl: 'https://github.com/lucky-ali-786/CipherDrop',
    hasPublicLiveDemo: false,
    architectureNodes: [
      {
        id: 'cd-1',
        title: 'Browser Client',
        subtitle: 'AES-256-GCM + Key in #hash',
        layer: 'Client',
        detail: 'Web Crypto API generates ephemeral key & encrypts payload before upload; key never touches server.',
      },
      {
        id: 'cd-2',
        title: 'API Gateway',
        subtitle: 'HMAC Blind Index',
        layer: 'Security',
        detail: 'Validates signed tokens and indexes encrypted blobs via deterministic HMAC digests.',
      },
      {
        id: 'cd-3',
        title: 'Backblaze B2 & Redis Queue',
        subtitle: 'Encrypted Blob + BullMQ',
        layer: 'Storage',
        detail: 'Streams ciphertext directly to B2 vault and enqueues asynchronous security scan jobs.',
      },
      {
        id: 'cd-4',
        title: 'ClamAV Worker',
        subtitle: 'Isolated Scan Pipeline',
        layer: 'Orchestration',
        detail: 'Consumes BullMQ jobs with retry policies and automatic quarantine verification.',
      },
      {
        id: 'cd-5',
        title: 'Prometheus & Grafana',
        subtitle: 'Telemetry & Alerts',
        layer: 'Observability',
        detail: 'Tracks queue depth, worker latency, and B2 upload throughput in real time.',
      },
    ],
    architectureMetrics: [
      { label: 'Encryption', value: 'AES-256-GCM' },
      { label: 'Key Exposure', value: '0% Server-Side' },
      { label: 'Async Pipeline', value: 'BullMQ + ClamAV' },
      { label: 'Observability', value: 'Prometheus / Grafana' },
    ],
  },
  {
    id: 'nexus',
    slug: 'nexus',
    title: 'Nexus',
    subtitle: 'Secure Content Management System',
    categories: ['Scalable Systems', 'Agentic & Gen AI', 'Full-Stack'],
    icon: 'stack',
    summary:
      'Dockerized MERN-stack CMS integrating Gemini API, Cloudinary, BullMQ/Redis async queues, and 30+ Swagger-documented APIs secured with JWT, OAuth, strict RBAC, Redis OTPs, and DOMPurify.',
    highlights: [
      'Engineered a MERN-stack CMS integrating Gemini API and Cloudinary, reducing asset load times by 40%, containerized via Docker across Vercel and Render.',
      'Implemented asynchronous background message queues via BullMQ and Redis to guarantee 99.9% task reliability and accelerated MongoDB indexing to slash query latency by 50%.',
      'Secured 30+ Swagger-documented APIs with JWT, OAuth, strict RBAC, and rate limiting; deployed Redis-backed OTPs and DOMPurify to prevent XSS.',
    ],
    metricHighlight: '40% faster loads · 50% lower query latency',
    techStack: ['React.js', 'Node.js', 'MongoDB', 'Redis / BullMQ'],
    displayUrl: 'scalable-cms-deployed.vercel.app',
    liveUrl: 'https://scalable-cms-deployed.vercel.app/',
    githubUrl: 'https://github.com/lucky-ali-786/NEXUS',
    hasPublicLiveDemo: true,
    architectureNodes: [
      {
        id: 'nx-1',
        title: 'React Client',
        subtitle: 'DOMPurify Sanitization',
        layer: 'Client',
        detail: 'Rich CMS editor with strict client-side HTML sanitization against XSS payloads.',
      },
      {
        id: 'nx-2',
        title: 'Express API Layer',
        subtitle: '30+ Swagger · RBAC / JWT',
        layer: 'Security',
        detail: 'Enforces OAuth, role-based access control, rate limiting, and Redis-backed OTP flows.',
      },
      {
        id: 'nx-3',
        title: 'MongoDB Indexed Store',
        subtitle: '50% Faster Queries',
        layer: 'Storage',
        detail: 'Compound indexes cut document query latency in half across editorial workflows.',
      },
      {
        id: 'nx-4',
        title: 'BullMQ / Redis Workers',
        subtitle: '99.9% Task Reliability',
        layer: 'Orchestration',
        detail: 'Decouples media transformations and AI content generation from HTTP request lifecycles.',
      },
      {
        id: 'nx-5',
        title: 'Gemini API & Cloudinary',
        subtitle: 'AI Assist · 40% Faster Media',
        layer: 'AI Engine',
        detail: 'Automated content augmentation and CDN-optimized asset delivery inside Dockerized services.',
      },
    ],
    architectureMetrics: [
      { label: 'Asset Load Time', value: '-40%' },
      { label: 'Query Latency', value: '-50%' },
      { label: 'Documented APIs', value: '30+ Swagger' },
      { label: 'Task Reliability', value: '99.9%' },
    ],
  },
  {
    id: 'graph-cv',
    slug: 'graph-cv',
    title: 'Graph CV',
    subtitle: 'AI ATS & Resume Enhancer',
    categories: ['Agentic & Gen AI', 'Scalable Systems', 'Full-Stack'],
    icon: 'graph',
    summary:
      'Async LangGraph + Gemini API resume evaluator and roaster using image-based analysis, BullMQ/Redis workers, tiered Free/Pro payment gating, and a zero-server-overhead client-side Monaco LaTeX editor.',
    highlights: [
      'Architected an AI ATS evaluator and roaster using Gemini API and Cloudinary for image-based processing, achieving 100% layout retention of JDs and resumes.',
      'Orchestrated an async processing engine via BullMQ and Redis to offload LangGraph AI enhancement workloads, preventing HTTP timeouts with 99.9% task reliability.',
      'Designed a LangGraph pipeline for instant ATS scores and targeted enhancements with strict rate limiting and Free/Pro tiered payment gating.',
      'Built a client-side LaTeX editor powered by Monaco Editor with zero server compilation overhead.',
    ],
    metricHighlight: '100% layout retention · 99.9% task reliability',
    techStack: ['LangGraph', 'Gemini API', 'BullMQ', 'Monaco Editor'],
    displayUrl: 'graph-cv-frontend.vercel.app',
    liveUrl: 'https://graph-cv-frontend.vercel.app/',
    githubUrl: 'https://github.com/lucky-ali-786/GRAPH-CV',
    hasPublicLiveDemo: true,
    architectureNodes: [
      {
        id: 'gc-1',
        title: 'Resume Image Upload',
        subtitle: 'Cloudinary Pipeline',
        layer: 'Client',
        detail: 'Bypasses fragile PDF parsers via vision-ready image snapshots preserving 100% layout fidelity.',
      },
      {
        id: 'gc-2',
        title: 'BullMQ Async Queue',
        subtitle: 'Redis + Rate Limiter',
        layer: 'Orchestration',
        detail: 'Eliminates HTTP timeouts while enforcing Free and Pro tier quotas via payment gateway gating.',
      },
      {
        id: 'gc-3',
        title: 'LangGraph Multi-Agent',
        subtitle: 'Gemini Evaluator + Roaster',
        layer: 'AI Engine',
        detail: 'Stateful graph nodes score JD alignment, critique impact metrics, and rewrite bullet points.',
      },
      {
        id: 'gc-4',
        title: 'ATS Score & Diff Engine',
        subtitle: 'Structured Feedback',
        layer: 'Storage',
        detail: 'Streams actionable keyword gaps and section-level scoring straight back to the workspace.',
      },
      {
        id: 'gc-5',
        title: 'Client Monaco LaTeX',
        subtitle: 'Zero Server Overhead',
        layer: 'Client',
        detail: 'Interactive split-pane LaTeX editing in browser without spinning up backend TeX containers.',
      },
    ],
    architectureMetrics: [
      { label: 'Layout Retention', value: '100%' },
      { label: 'Task Reliability', value: '99.9%' },
      { label: 'LaTeX Server Load', value: '0% (Client)' },
      { label: 'Orchestration', value: 'LangGraph + BullMQ' },
    ],
  },
  {
    id: 'apex-builder',
    slug: 'apex-builder',
    title: 'Apex Builder',
    subtitle: 'Generative AI UI Platform',
    categories: ['Agentic & Gen AI', 'Scalable Systems', 'Full-Stack'],
    icon: 'codeblock',
    summary:
      'Generative UI platform powered by Next.js, E2B Sandboxes, Inngest, Clerk, PostgreSQL, and Gemini API with state-aware context optimization and sub-15ms rate limiting.',
    highlights: [
      'Spearheaded a generative UI platform using Next.js, Gemini API, and E2B Sandboxes; optimized state-aware context to cut token usage by 70% with sub-2s latency.',
      'Automated an asynchronous pipeline via Inngest and TanStack Query, eliminating timeouts to ensure 99.99% task reliability and a 99 Lighthouse score.',
      'Constructed a SaaS monetization engine via Clerk, PostgreSQL, and rate limiting, processing 10,000+ checks at sub-15ms latency to enforce Pro-tier limits.',
    ],
    metricHighlight: '70% fewer tokens · 99 Lighthouse score',
    techStack: ['Next.js', 'E2B Sandboxes', 'Inngest', 'PostgreSQL'],
    displayUrl: 'github.com/lucky-ali-786/apex-builder',
    githubUrl: 'https://github.com/lucky-ali-786/apex-builder',
    hasPublicLiveDemo: false,
    architectureNodes: [
      {
        id: 'ab-1',
        title: 'Next.js + Clerk Auth',
        subtitle: '99 Lighthouse UX',
        layer: 'Client',
        detail: 'Tailwind CSS v4 & shadcn/ui workspace synchronized with TanStack Query state.',
      },
      {
        id: 'ab-2',
        title: 'Sub-15ms Rate Limiter',
        subtitle: 'PostgreSQL + Clerk Billing',
        layer: 'Security',
        detail: 'Processes 10,000+ quota checks at <15ms latency to enforce Pro-tier limits and prevent abuse.',
      },
      {
        id: 'ab-3',
        title: 'Inngest Orchestrator',
        subtitle: '99.99% Async Reliability',
        layer: 'Orchestration',
        detail: 'Durable step functions execute multi-turn UI generation without serverless timeout failures.',
      },
      {
        id: 'ab-4',
        title: 'Gemini Context Engine',
        subtitle: '70% Token Reduction',
        layer: 'AI Engine',
        detail: 'State-aware diff prompting trims redundant context windows to hit sub-2s generation latency.',
      },
      {
        id: 'ab-5',
        title: 'Isolated E2B Sandbox',
        subtitle: 'Live Container Preview',
        layer: 'Observability',
        detail: 'Compiles and previews generated React/Tailwind interfaces inside ephemeral cloud sandboxes.',
      },
    ],
    architectureMetrics: [
      { label: 'Token Usage', value: '-70%' },
      { label: 'Rate-Limit Check', value: '<15ms' },
      { label: 'Lighthouse Score', value: '99 / 100' },
      { label: 'Task Reliability', value: '99.99%' },
    ],
  },
];

export const ENGINEERING_PILLARS: EngineeringPillar[] = [
  {
    id: 'full-stack',
    title: 'Full-Stack Development',
    description:
      'Type-safe React, Next.js, and Node.js systems built for sub-second UX and resilient data flows.',
    icon: 'code',
  },
  {
    id: 'gen-ai',
    title: 'Gen AI Engineering',
    description:
      'Token-efficient LLM pipelines, RAG with Qdrant, and structured multimodal output workflows.',
    icon: 'sparkle',
  },
  {
    id: 'agentic-ai',
    title: 'Agentic AI',
    description:
      'Stateful multi-step LangGraph orchestration offloaded to fault-tolerant background workers.',
    icon: 'graph',
  },
  {
    id: 'scalable-systems',
    title: 'Scalable Systems',
    description:
      'Redis/BullMQ queues, strict RBAC, sub-15ms rate limiting, Dockerized deployments, and observability.',
    icon: 'server',
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'flipkart-grid',
    title: 'Flipkart GRiD 8.0',
    metric: 'National Semi-Finalist',
    subtitle: 'Flagship National Engineering Challenge',
    detail:
      'Selected among top engineering teams nationwide in Flipkart’s flagship software engineering competition.',
    icon: 'trophy',
  },
  {
    id: 'leetcode-contest',
    title: 'LeetCode Biweekly Contest 181',
    metric: 'Rank 1,725 / 21,121',
    subtitle: 'Top 8.1% Worldwide',
    detail:
      'Solved algorithmic problems under strict contest pressure across global competitive programming rankings.',
    icon: 'chart',
    url: 'https://leetcode.com/contest/biweekly-contest-181/ranking/?region=global_v2',
    linkLabel: 'View Global Ranking',
  },
  {
    id: 'jee-mains',
    title: 'JEE Mains',
    metric: 'AIR 36,073',
    subtitle: 'Top 2.5% of 1.4M Candidates',
    detail:
      'Attained top 2.5% national percentile in India’s premier engineering entrance examination.',
    icon: 'target',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    title: 'Languages',
    icon: 'code',
    items: ['C++', 'Python', 'JavaScript', 'TypeScript', 'SQL', 'HTML/CSS'],
  },
  {
    id: 'fullstack-ai',
    title: 'Full-Stack & Agentic AI',
    icon: 'brain',
    items: [
      'React.js',
      'Next.js',
      'Node.js',
      'Express.js',
      'Prisma',
      'GenAI',
      'LLMs',
      'RAG',
      'Agentic AI',
      'LangChain',
      'LangGraph',
      'Tailwind CSS v4',
      'shadcn/ui',
      'RESTful APIs',
      'Socket.io',
      'Web Security (OAuth, XSS)',
    ],
  },
  {
    id: 'databases-queues',
    title: 'Databases & Queues',
    icon: 'database',
    items: [
      'PostgreSQL',
      'MongoDB',
      'Redis',
      'Qdrant (Vector DB)',
      'BullMQ',
      'RabbitMQ',
    ],
  },
  {
    id: 'devops-cs',
    title: 'DevOps & Core CS',
    icon: 'cloud',
    items: [
      'Docker',
      'Git / GitHub',
      'CI/CD (GitHub Actions)',
      'Linux (Ubuntu)',
      'Prometheus / Grafana',
      'Jest',
      'Postman',
      'Vercel',
      'Render',
      'DSA',
      'OOP',
      'DBMS',
      'OS',
    ],
  },
];

export const TIMELINE_ENTRIES: TimelineEntry[] = [
  {
    id: 'bnl-intern',
    type: 'work',
    period: 'May 2025 – July 2025',
    roleOrDegree: 'Software Engineering Intern',
    organization: 'Betiyan Nidhi Limited (BNL)',
    location: 'Remote',
    badge: 'FinTech & Banking Portal',
    highlights: [
      {
        text: 'Launched a high-performance banking portal using Next.js, TypeScript, and Prisma streamlining daily operations for banking staff and supporting 900+ account holders.',
        boldSegments: ['900+ account holders'],
      },
      {
        text: 'Devised backend architecture using Next.js Server Actions and MongoDB to manage 5+ branch databases and process 1,000+ monthly deposits and withdrawals with 99.9% accuracy.',
        boldSegments: ['5+ branch databases', '1,000+ monthly deposits and withdrawals', '99.9% accuracy'],
      },
      {
        text: 'Enforced platform security with Role-Based Access Control (RBAC) and data encryption across 15+ internal endpoints for 100% regulatory compliance.',
        boldSegments: ['Role-Based Access Control (RBAC)', '15+ internal endpoints', '100% regulatory compliance'],
      },
      {
        text: 'Designed 20+ responsive Tailwind CSS & NextUI components, cutting staff transaction turnaround time by 35%.',
        boldSegments: ['20+ responsive Tailwind CSS & NextUI components', '35%'],
      },
    ],
  },
  {
    id: 'bit-mesra',
    type: 'education',
    period: 'August 2024 – May 2028',
    roleOrDegree: 'B.Tech in Computer Science & Engineering',
    organization: 'Birla Institute of Technology, Mesra',
    location: 'Ranchi, Jharkhand',
    badge: 'CGPA: 9.06 / 10.0',
  },
  {
    id: 'dav-school',
    type: 'education',
    period: 'May 2024',
    roleOrDegree: 'Intermediate (Class 12, CBSE)',
    organization: 'DAV Public School',
    location: 'Hazaribag, Jharkhand',
    badge: '93.2%',
  },
];
