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
  engineeringTradeoffs: string[];
}

export interface OtherExperiment {
  id: string;
  title: string;
  description: string;
  stack: string[];
  githubUrl: string;
}

export interface EngineeringNoteSection {
  heading: string;
  body: string;
  codeBlock?: {
    label: string;
    code: string;
  };
}

export interface EngineeringNote {
  id: string;
  slug: string;
  title: string;
  projectRef: string;
  readTime: string;
  dateLabel: string;
  summary: string;
  sections: EngineeringNoteSection[];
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

export const RESUME_URL = '/Lucky_Ali_Resume.pdf';
export const RESUME_FILENAME = 'Lucky_Ali_Resume.pdf';
export const RESUME_UPDATED_LABEL = 'Updated Dec 2026';
export const PORTRAIT_URL = '/src/assets/images/lucky_ali_portrait_1796408562700.jpg';
export const PORTRAIT_FALLBACK_URL = '/assets/aistudio/Screenshot_2026-12-04_220536_98323213.png';

export const LEETCODE_CONSISTENCY = {
  badgeLabel: '500 Days Badge',
  fallbackActiveDays: 364,
  fallbackMaxStreak: 292,
} as const;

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
    engineeringTradeoffs: [
      'Keeps decryption keys exclusively in the URL #hash fragment so browsers never send keys to the server in HTTP requests.',
      'Uses HMAC-SHA256 blind indexing to support fast searchable lookups without decrypting document metadata server-side.',
      'Offloads ClamAV malware scanning to isolated BullMQ/Redis workers so large encrypted uploads never block API response times.',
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
    engineeringTradeoffs: [
      'Decouples media processing and Gemini AI tasks through BullMQ/Redis queues to maintain 99.9% task reliability under load spikes.',
      'Stores short-lived OTPs in Redis with TTL instead of MongoDB to eliminate unnecessary database write/read contention.',
      'Pairs strict RBAC and rate limiting across 30+ endpoints with DOMPurify sanitization to mitigate XSS at the content layer.',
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
    engineeringTradeoffs: [
      'Processes resumes and job descriptions as images via Cloudinary + Gemini rather than raw PDF text extraction to preserve 100% layout fidelity.',
      'Runs multi-step LangGraph evaluations asynchronously via BullMQ/Redis workers to eliminate HTTP gateway timeouts during heavy LLM inference.',
      'Runs the Monaco LaTeX editor entirely client-side to keep editing instantaneous with zero backend compute overhead.',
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
    engineeringTradeoffs: [
      'Uses state-aware context pruning before Gemini API calls to cut token usage by 70% while keeping generation latency under 2 seconds.',
      'Executes generated UI code inside isolated E2B Sandboxes orchestrated by Inngest background jobs for safe, timeout-free execution.',
      'Enforces Pro-tier rate limits via PostgreSQL/Clerk checks at sub-15ms latency to block abuse without slowing down normal requests.',
    ],
  },
];

export const OTHER_EXPERIMENTS: OtherExperiment[] = [
  {
    id: 'spark-cli',
    title: 'Spark CLI',
    description:
      'Autonomous Node.js CLI coding agent (gemini-2.5-flash-lite) with agent/ask/plan modes, Google Search, and shell tool calling.',
    stack: ['Node.js', 'Gemini API', 'CLI'],
    githubUrl: 'https://github.com/lucky-ali-786?tab=repositories&q=spark',
  },
  {
    id: 'pdf-rag-pipeline',
    title: 'PDF RAG Pipeline',
    description:
      'Document QA agent using LangChain, Qdrant vector search, Google GenAI embeddings, and Reciprocal Rank Fusion (RRF).',
    stack: ['Python', 'LangChain', 'Qdrant'],
    githubUrl: 'https://github.com/lucky-ali-786?tab=repositories&q=rag',
  },
  {
    id: 'voice-ai-coding-assistant',
    title: 'Voice AI Coding Assistant',
    description:
      'Voice-driven coding agent with LangGraph, MongoDB checkpointing, and automated terminal file generation.',
    stack: ['Python', 'LangGraph', 'MongoDB'],
    githubUrl: 'https://github.com/lucky-ali-786?tab=repositories&q=voice',
  },
  {
    id: 'leetcode-test-case-generator',
    title: 'LeetCode Test Case Generator',
    description:
      'Automated edge-case generator combining the LeetCode GraphQL API with Gemini 2.5 Flash.',
    stack: ['JavaScript', 'GraphQL', 'Gemini API'],
    githubUrl: 'https://github.com/lucky-ali-786?tab=repositories&q=leetcode',
  },
];

export const ENGINEERING_NOTES: EngineeringNote[] = [
  {
    id: 'note-web-crypto-zk',
    slug: 'zero-knowledge-web-crypto',
    title: 'Zero-Knowledge Client-Side Encryption with Web Crypto API',
    projectRef: 'CipherDrop',
    readTime: '3 min read',
    dateLabel: 'Dec 2026',
    summary:
      'How CipherDrop derives keys via PBKDF2/HKDF, encrypts payloads in-browser with AES-256-GCM, transports keys strictly in URL #hash fragments, and indexes vaults with HMAC-SHA256.',
    sections: [
      {
        heading: '1. Threat Model & Key Derivation (PBKDF2 / HKDF)',
        body: 'In a true zero-knowledge document vault, the backend, object store (Backblaze B2), and TLS termination proxies are all treated as untrusted observers. Rather than encrypting on the API server, CipherDrop generates a high-entropy 256-bit master secret in the browser—or derives one from a user passphrase using PBKDF2 with a per-file random salt—and splits it via HKDF into two cryptographically independent subkeys: an encryption key for AES-256-GCM and a blind-index key for HMAC-SHA256.',
        codeBlock: {
          label: 'Web Crypto API · AES-256-GCM Seal',
          code: `const iv = crypto.getRandomValues(new Uint8Array(12));
const ciphertext = await crypto.subtle.encrypt(
  { name: "AES-GCM", iv, tagLength: 128 },
  derivedAesKey,
  plaintextBuffer
);`,
        },
      },
      {
        heading: '2. Why the Decryption Key Lives Only in #hash',
        body: 'Per RFC 3986, browsers never transmit URL fragment identifiers (everything after #) in HTTP request lines, Referer headers, or reverse-proxy access logs. By encoding the base64url key solely inside the fragment (e.g., /v/<vaultId>#k=<key>), the server serves the encrypted blob while decryption executes exclusively inside the recipient’s browser memory.',
      },
      {
        heading: '3. Searchable Metadata via HMAC-SHA256 Blind Indexing',
        body: 'Encrypting filenames with randomized IVs breaks exact-match database lookups. To keep queries fast without leaking plaintext tokens, the client computes a deterministic HMAC-SHA256 digest of normalized metadata using the separate HKDF subkey. The API gateway indexes only opaque digests, allowing O(1) lookups while preserving strict zero-knowledge guarantees.',
      },
    ],
  },
  {
    id: 'note-langgraph-bullmq',
    slug: 'preventing-llm-timeouts-langgraph-bullmq',
    title: 'Preventing LLM Timeouts with LangGraph + BullMQ',
    projectRef: 'Graph CV',
    readTime: '3 min read',
    dateLabel: 'Dec 2026',
    summary:
      'Why synchronous HTTP endpoints break under multi-agent LLM reasoning, how Redis/BullMQ queues isolate heavy LangGraph workers, and how lightweight status polling delivers responsive UX.',
    sections: [
      {
        heading: '1. Why Synchronous HTTP Fails Multi-Agent Workflows',
        body: 'Graph CV evaluates resume images against job descriptions using multi-node LangGraph pipelines (visual parsing, ATS rubric scoring, bullet critique, and structured rewrite synthesis). Chaining multiple multimodal LLM calls routinely takes 12–35 seconds—well beyond standard reverse-proxy and serverless HTTP timeout ceilings—causing dropped connections, wasted token spend, and unrecoverable partial failures.',
      },
      {
        heading: '2. Decoupling Ingestion from Execution with BullMQ + Redis',
        body: 'Instead of holding an HTTP socket open during inference, the Express API validates rate limits and Free/Pro tier entitlements, uploads the resume snapshot to Cloudinary, enqueues a typed job in BullMQ backed by Redis, and immediately returns HTTP 202 Accepted with a jobId. Dedicated worker processes pull jobs with configurable concurrency, exponential backoff retries, and dead-letter tracking—delivering 99.9% task reliability even during traffic bursts.',
        codeBlock: {
          label: 'Async Job Ingestion + Worker Flow',
          code: `// API returns 202 immediately (<80ms)
const job = await resumeQueue.add("evaluate-cv", {
  imageUrl, jdText, userId, tier
}, { attempts: 3, backoff: { type: "exponential", delay: 2000 } });

return res.status(202).json({ jobId: job.id, status: "queued" });`,
        },
      },
      {
        heading: '3. Keeping the Frontend Snappy During Worker Execution',
        body: 'The React client polls a lightweight Redis-backed status endpoint (or subscribes to state transitions) displaying granular stage progress—Queued → Vision Extraction → LangGraph ATS Audit → Ready. Once finalized, the structured enhancements stream into the client-side Monaco LaTeX editor so users refine their resume with zero backend TeX overhead.',
      },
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
