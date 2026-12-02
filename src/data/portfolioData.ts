export interface PipelineNode {
  id: string;
  stage: string;
  title: string;
  subtitle: string;
  accent: 'neural' | 'violet' | 'coral' | 'emerald';
  latency: string;
  throughput: string;
  roleDescription: string;
  apisIntegrated: string[];
  payloadPreview: string;
}

export interface ExpertiseCategory {
  id: string;
  label: string;
  shortLabel: string;
  accent: 'neural' | 'violet' | 'coral';
  headline: string;
  description: string;
  items: {
    name: string;
    detail: string;
    level: string;
  }[];
  badges: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  accent: 'neural' | 'violet' | 'coral';
  summary: string;
  problem: string;
  architectureSteps: {
    step: string;
    component: string;
    detail: string;
  }[];
  impactMetrics: string[];
  tags: string[];
}

export interface TimelineEntry {
  id: string;
  period: string;
  badge: string;
  role: string;
  organization: string;
  location: string;
  accent: 'neural' | 'violet' | 'coral';
  highlights: string[];
}

export interface ServiceOffering {
  id: string;
  number: string;
  title: string;
  accent: 'neural' | 'violet' | 'coral';
  description: string;
  deliverables: string[];
}

export const PROFILE_DATA = {
  fullName: 'Md. Esteyak Ahamed Emon',
  shortName: 'Esteyak Emon',
  statusBadge: 'Available for AI Automation & Consulting Projects',
  roles: [
    'AI & Workflow Automation Engineer',
    'n8n & API Integration Specialist',
    'Data Science, AI & MIS Analyst',
  ],
  tagline:
    'Architecting autonomous AI agents, end-to-end n8n automation pipelines, and intelligent API ecosystems that transform manual business operations into scalable, self-running systems.',
  impactMetrics: [
    {
      value: 'Production',
      label: 'AI Agents & n8n Pipelines Deployed',
      accent: 'neural' as const,
    },
    {
      value: '15+',
      label: 'APIs & Multi-Model LLMs Integrated',
      accent: 'violet' as const,
    },
    {
      value: 'End-to-End',
      label: 'Self-Hosted DevOps & MIS Automation',
      accent: 'coral' as const,
    },
  ],
  about: {
    headline: 'Bridging Data Science, Intelligent APIs & Business Operations',
    bio: 'I am Md. Esteyak Ahamed Emon, a Computer Science & Engineering graduate (Major in Data Science & AI) from Bangladesh University of Business and Technology (BUBT), currently working as an Automation Engineer at FountechBD in Dhaka, Bangladesh. I specialize in designing production-grade AI workflows using n8n, multi-model LLM orchestration, and deep API integrations. Beyond building autonomous systems for enterprise sales, CRM, and automated AI media generation, I bring practical experience in Data Analysis and MIS reporting—ensuring every automation translates directly into measurable operational efficiency and real-time business intelligence.',
    quickFacts: [
      { label: 'Current Role', value: 'Automation Engineer @ FountechBD' },
      { label: 'Education', value: 'B.Sc. in CSE (Data Science & AI), BUBT' },
      { label: 'Location', value: 'Dhaka, Bangladesh (Remote Worldwide)' },
      { label: 'Core Engine', value: 'Self-Hosted n8n + Multi-LLM Orchestration' },
    ],
  },
  contact: {
    location: 'Dhaka, Bangladesh',
    email: 'esteyakemon@gmail.com',
    linkedin: 'https://www.linkedin.com/in/esteyak-emon',
    github: 'https://github.com/esteyakemon-star',
    whatsappOrFiverr: 'https://wa.me/8801725662133',
    phoneDisplay: '+880 1725-662133',
  },
};

export const PIPELINE_NODES: PipelineNode[] = [
  {
    id: 'trigger',
    stage: '01 / INGESTION',
    title: 'Webhook / Trigger',
    subtitle: 'Event Listeners & Queues',
    accent: 'coral',
    latency: '18ms',
    throughput: 'Real-time',
    roleDescription:
      'Captures inbound webhooks, scheduled cron queues, WhatsApp voice/image payloads, Messenger button callbacks, and Google Sheets row triggers with signature validation and deduplication.',
    apisIntegrated: [
      'n8n Webhook Nodes',
      'Meta Graph API Webhooks',
      'Evolution API (WhatsApp)',
      'Telegram Bot Updates',
      'Google Sheets Triggers',
    ],
    payloadPreview: `{
  "event": "inbound_lead_media",
  "source": "whatsapp_field_agent",
  "type": ["voice_note_ogg", "visiting_card_jpg"],
  "auth": "hmac_verified"
}`,
  },
  {
    id: 'ai-brain',
    stage: '02 / COGNITION',
    title: 'AI Brain: Gemini / Groq / Whisper',
    subtitle: 'Multi-Model Orchestration',
    accent: 'neural',
    latency: '420ms',
    throughput: 'Structured JSON',
    roleDescription:
      'Routes audio, images, and conversational context across specialized models: OpenAI Whisper for voice transcription, Gemini Vision & Groq for visiting card OCR, and Gemini Flash/Pro or Claude for reasoning and script synthesis.',
    apisIntegrated: [
      'Google Gemini (Flash / Pro)',
      'Groq LPU Inference',
      'OpenAI Whisper STT',
      'Qwen & Anthropic Claude',
      'Fal.ai (Kling / Veo 3)',
    ],
    payloadPreview: `{
  "transcript": "Met site manager at Uttara Sector 11...",
  "ocr_extract": { "company": "Apex Builders", "phone": "+8801..." },
  "intent": "commercial_epoxy_quote",
  "confidence": 0.97
}`,
  },
  {
    id: 'router',
    stage: '03 / ORCHESTRATION',
    title: 'API & Logic Router',
    subtitle: 'State, Branching & HITL',
    accent: 'violet',
    latency: '65ms',
    throughput: 'Async Queue',
    roleDescription:
      'Executes deterministic business rules, async queue-and-poll loops for video rendering, anti-ban rate-limit pacing, human-in-the-loop Telegram approvals, and clean data verification before persistence.',
    apisIntegrated: [
      'n8n Modular Sub-Workflows',
      'Async Queue-and-Poll Engine',
      'Telegram HITL Approval Gate',
      'PostgreSQL State Store',
      'Serper.dev & SearXNG',
    ],
    payloadPreview: `{
  "route": "approval_granted -> publish_all",
  "validation": "passed_schema_check",
  "retry_policy": "exponential_backoff_3x",
  "mirror_sync": "=SORT_tab_updated"
}`,
  },
  {
    id: 'outputs',
    stage: '04 / EXECUTION',
    title: 'Outputs: CRM / WhatsApp / YouTube / MIS',
    subtitle: 'Enterprise Action Layer',
    accent: 'emerald',
    latency: '140ms',
    throughput: '100% Tracked',
    roleDescription:
      'Delivers verified outputs directly into business systems—syncing Bitrix24 CRM deals, sending WhatsApp follow-ups, auto-publishing YouTube & Facebook videos, and updating live P&L and margin MIS dashboards.',
    apisIntegrated: [
      'Bitrix24 CRM Pipeline',
      'YouTube Data API v3',
      'Meta Graph Page Publishing',
      'Google Sheets MIS & Apps Script',
      'Evolution API Outreach',
    ],
    payloadPreview: `{
  "crm_deal": "Bitrix24 #4821 Created",
  "mis_sheet": "P&L Margin Recalculated (28.4%)",
  "social_publish": ["YouTube Shorts OK", "FB Page OK"],
  "status": "autonomous_complete"
}`,
  },
];

export const EXPERTISE_CATEGORIES: ExpertiseCategory[] = [
  {
    id: 'orchestration',
    label: 'Workflow & AI Orchestration',
    shortLabel: 'n8n & Agents',
    accent: 'coral',
    headline: 'Primary Engineering Strength: Production n8n Architectures',
    description:
      'Designing fault-tolerant, modular micro-workflows that coordinate webhooks, async external jobs, human approval gates, and multi-agent routing at enterprise scale.',
    items: [
      {
        name: 'n8n (Self-Hosted & Modular Micro-Workflows)',
        detail: 'Sub-workflow isolation, error-trigger recovery, and scalable execution queues.',
        level: 'Core Mastery',
      },
      {
        name: 'Webhook Architecture & Event Routing',
        detail: 'Low-latency ingestion from Meta, WhatsApp, Telegram, and internal forms.',
        level: 'Production',
      },
      {
        name: 'Async Queue-and-Poll Pipelines',
        detail: 'Deterministic polling loops for long-running generative AI video renders.',
        level: 'Production',
      },
      {
        name: 'Human-in-the-Loop Approvals & AI Agent Routing',
        detail: 'Telegram interactive approval gates before public publishing or CRM writes.',
        level: 'Production',
      },
    ],
    badges: [
      'n8n Self-Hosted',
      'Modular Sub-Workflows',
      'Webhooks',
      'Queue-and-Poll',
      'HITL Approvals',
      'AI Agent Routing',
    ],
  },
  {
    id: 'multimodel',
    label: 'Multi-Model AI, Vision & GenMedia',
    shortLabel: 'LLMs & Vision',
    accent: 'neural',
    headline: 'Selecting the Right Model for Speed, Cost & Reasoning Accuracy',
    description:
      'Combining multimodal LLMs, ultra-fast inference engines, speech-to-text, document OCR, and generative video APIs inside unified automated pipelines.',
    items: [
      {
        name: 'Google Gemini (Flash / Pro) & Anthropic Claude',
        detail: 'Script generation, structured JSON extraction, and context-aware sales reasoning.',
        level: 'Core Mastery',
      },
      {
        name: 'Groq, Qwen & OpenAI Whisper',
        detail: 'Sub-second inference routing and accurate multilingual field voice-note transcription.',
        level: 'Production',
      },
      {
        name: 'Vision OCR (Visiting Card & Document Extraction)',
        detail: 'Zero-manual-entry contact & expense parsing from field photos via WhatsApp.',
        level: 'Production',
      },
      {
        name: 'Fal.ai (Kling / Veo 3 AI Video Pipelines)',
        detail: 'Automated prompt-to-video rendering integrated with social auto-publishing.',
        level: 'Production',
      },
    ],
    badges: [
      'Gemini Flash / Pro',
      'Groq',
      'OpenAI Whisper',
      'Qwen',
      'Claude',
      'Vision OCR',
      'Fal.ai (Kling / Veo 3)',
    ],
  },
  {
    id: 'apis',
    label: 'API & Platform Integration Expertise',
    shortLabel: 'APIs & CRMs',
    accent: 'violet',
    headline: 'Deep Bidirectional Integration Across Social, Messaging & CRM',
    description:
      'Connecting disparate business platforms through authenticated REST APIs, Graph webhooks, custom Apps Script bridges, and anti-ban messaging engines.',
    items: [
      {
        name: 'Meta Graph API & YouTube Data API v3',
        detail: 'Messenger AI sales funnels, dynamic button payloads, and automated video publishing.',
        level: 'Production',
      },
      {
        name: 'Evolution API & Telegram Bot API',
        detail: 'WhatsApp Business field agents, anti-ban outreach pacing, and interactive approvals.',
        level: 'Production',
      },
      {
        name: 'Bitrix24 CRM & Serper.dev',
        detail: 'Automated lead pipeline syncing, deal creation, and search-powered prospecting.',
        level: 'Production',
      },
      {
        name: 'Google Sheets API & Apps Script',
        detail: 'Live operational databases, trigger bridges, and custom automated reporting.',
        level: 'Core Mastery',
      },
    ],
    badges: [
      'Meta Graph API',
      'Evolution API',
      'YouTube Data API v3',
      'Telegram Bot API',
      'Bitrix24 CRM',
      'Serper.dev',
      'Google Sheets & Apps Script',
    ],
  },
  {
    id: 'datascience',
    label: 'Data Science, Data Analysis & MIS',
    shortLabel: 'Data & MIS',
    accent: 'neural',
    headline: 'Turning Raw Operational Events into Financial & Executive Clarity',
    description:
      'Grounded in a CSE Data Science & AI degree and hands-on MIS operations—ensuring every pipeline produces verified, audit-ready analytics.',
    items: [
      {
        name: 'Python & Data Verification / Cleaning',
        detail: 'Automated deduplication, schema validation, and enrichment scripting.',
        level: 'Core Mastery',
      },
      {
        name: 'Automated MIS Dashboards & P&L Tracking',
        detail: 'Real-time project budget vs. actual margin visibility for construction & tech ops.',
        level: 'Production',
      },
      {
        name: 'Advanced Google Sheets (=SORT Mirror Architectures)',
        detail: 'Synchronized mirror tabs preserving live formulas without write collisions.',
        level: 'Core Mastery',
      },
      {
        name: 'Microsoft Excel Executive Reporting',
        detail: 'Structured financial summaries, sales ops reconciliation, and KPI scorecards.',
        level: 'Production',
      },
    ],
    badges: [
      'Python',
      'Data Verification',
      'Automated MIS',
      'Real-Time P&L',
      'Google Sheets =SORT Mirrors',
      'Microsoft Excel',
    ],
  },
  {
    id: 'devops',
    label: 'Self-Hosted Infrastructure & DevOps',
    shortLabel: 'DevOps & VPS',
    accent: 'coral',
    headline: 'Full Ownership of Production Servers, Security & Uptime',
    description:
      'Deploying isolated, SSL-hardened self-hosted n8n stacks on Ubuntu Linux VPS with persistent databases and private search engines.',
    items: [
      {
        name: 'Docker & Linux VPS (Ubuntu)',
        detail: 'Containerized multi-service deployments for internal teams and international clients.',
        level: 'Production',
      },
      {
        name: 'Caddy Reverse Proxy & Cloudflare DNS',
        detail: 'Automated HTTPS TLS certificates, webhook routing, and edge security.',
        level: 'Production',
      },
      {
        name: 'PostgreSQL Persistence',
        detail: 'High-reliability n8n execution state, workflow logs, and structured data storage.',
        level: 'Production',
      },
      {
        name: 'Self-Hosted SearXNG',
        detail: 'Private, rate-limit-resilient meta-search backend for lead discovery & SEO.',
        level: 'Production',
      },
    ],
    badges: [
      'Docker',
      'Linux VPS (Ubuntu)',
      'Caddy Reverse Proxy',
      'PostgreSQL',
      'Cloudflare DNS',
      'Self-Hosted SearXNG',
    ],
  },
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'ai-video-publishing',
    title: 'Autonomous AI Video Generation & Social Publishing System',
    category: 'Generative AI & Media Automation',
    accent: 'coral',
    summary:
      'End-to-end n8n pipeline that automatically scripts, generates, approves, and publishes short-form AI videos to YouTube and Facebook Pages.',
    problem:
      'Producing consistent short-form video content manually required hours of scriptwriting, prompting AI video generators, waiting on renders, reviewing outputs, and uploading separately across YouTube and Meta platforms.',
    architectureSteps: [
      {
        step: '01',
        component: 'Google Sheets Content Queue',
        detail: 'Reads scheduled topic prompts, hooks, and target channel metadata.',
      },
      {
        step: '02',
        component: 'Gemini 2.5 Flash Script Engine',
        detail: 'Generates structured voiceover scripts, visual scene prompts, and SEO captions.',
      },
      {
        step: '03',
        component: 'Fal.ai (Kling / Veo 3) Async Queue-and-Poll',
        detail: 'Submits video render jobs and polls status deterministically until MP4 completion.',
      },
      {
        step: '04',
        component: 'Telegram Bot HITL Approval',
        detail: 'Sends rendered preview to Telegram with inline Approve / Regenerate buttons.',
      },
      {
        step: '05',
        component: 'YouTube Data API v3 & Meta Graph API',
        detail: 'Publishes approved shorts to YouTube & Facebook Pages and logs URLs back to Sheets.',
      },
    ],
    impactMetrics: [
      'Zero-touch scripting to multi-platform publishing',
      'Human-in-the-loop quality control via Telegram in 1 tap',
      'Eliminates manual render polling and cross-posting overhead',
    ],
    tags: [
      'n8n',
      'Gemini',
      'Fal.ai',
      'Kling/Veo 3',
      'Telegram API',
      'YouTube API',
      'Meta Graph API',
    ],
  },
  {
    id: 'whatsapp-crm-agent',
    title: 'Commercial WhatsApp CRM & Field Visit AI Agent',
    category: 'Enterprise AI Agent & OCR',
    accent: 'neural',
    summary:
      'Dual-workflow field sales assistant that turns unstructured WhatsApp voice notes and visiting card photos into structured CRM entries and daily expense logs.',
    problem:
      'Field sales executives rarely fill out desktop CRM forms accurately after site visits—leading to lost visiting cards, delayed follow-ups, and unverified conveyance logs.',
    architectureSteps: [
      {
        step: '01',
        component: 'WhatsApp Input Listener',
        detail: 'Receives raw voice memos and visiting card photos directly from sales reps on WhatsApp.',
      },
      {
        step: '02',
        component: 'OpenAI Whisper + Gemini/Groq Vision OCR',
        detail: 'Transcribes bilingual voice updates and extracts structured contact & company fields from card images.',
      },
      {
        step: '03',
        component: 'Structured Lead Extraction Engine',
        detail: 'Normalizes client phone numbers, project requirements, visit summaries, and conveyance amounts.',
      },
      {
        step: '04',
        component: 'Conveyance & Follow-Up Automation',
        detail: 'Logs daily travel expenses and schedules automated follow-up reminders.',
      },
      {
        step: '05',
        component: 'Google Sheets CRM Sync',
        detail: 'Appends verified visit records and expense ledgers directly into live management sheets.',
      },
    ],
    impactMetrics: [
      'Transforms 30-second WhatsApp updates into clean CRM rows',
      'Eliminates lost leads from physical visiting cards',
      'Real-time visibility into field activity and conveyance costs',
    ],
    tags: ['n8n', 'OpenAI Whisper', 'Groq', 'Gemini Vision OCR', 'WhatsApp', 'Google Sheets'],
  },
  {
    id: 'messenger-ai-chatbots',
    title: 'Hybrid Context-Aware Messenger AI Sales Chatbots',
    category: 'Conversational AI & CRM Funnel',
    accent: 'violet',
    summary:
      'Production Messenger AI chatbots deployed for Ducon Construction Chemicals Industries Ltd. and FountechBD featuring dynamic button/payload routing and automated lead capture.',
    problem:
      'High inbound inquiry volume on Facebook Pages overwhelmed manual sales response times, while rigid rule-based bots failed to answer technical product questions.',
    architectureSteps: [
      {
        step: '01',
        component: 'Meta Graph API Webhook',
        detail: 'Captures incoming Messenger text messages, quick-reply payloads, and postback events.',
      },
      {
        step: '02',
        component: 'Context-Aware LLM Responder + Funnel Router',
        detail: 'Combines structured quick-action buttons with LLM domain reasoning for construction chemicals & tech services.',
      },
      {
        step: '03',
        component: 'Automated Lead Qualification',
        detail: 'Extracts prospect name, phone, location, and project scope naturally during conversation.',
      },
      {
        step: '04',
        component: 'Google Sheets & Bitrix24 CRM Pipeline',
        detail: 'Pushes qualified leads instantaneously into Bitrix24 deals and mirror tracking sheets.',
      },
    ],
    impactMetrics: [
      '24/7 instant technical & sales engagement across two companies',
      'Seamless handoff from AI conversation to Bitrix24 CRM deals',
      'Hybrid button + LLM architecture prevents off-script hallucinations',
    ],
    tags: ['Meta Graph API', 'n8n', 'LLMs', 'Bitrix24 CRM', 'Lead Funnel Automation'],
  },
  {
    id: 'project-pnl-mis',
    title: 'Automated Project P&L, Budget Margin & Site Progress MIS',
    category: 'Data Analytics & MIS Automation',
    accent: 'neural',
    summary:
      'Real-time financial and operational tracking system for industrial epoxy, PU flooring, and waterproofing projects at FountechBD.',
    problem:
      'Tracking material consumption, labor costs, and site progress across multiple industrial contracting sites in static spreadsheets caused delayed margin visibility.',
    architectureSteps: [
      {
        step: '01',
        component: 'Automated Daily Site Inputs',
        detail: 'Collects structured daily progress, material usage, and site expense submissions.',
      },
      {
        step: '02',
        component: 'n8n Validation & Processing',
        detail: 'Checks data integrity, flags anomalies, and maps entries to active project cost centers.',
      },
      {
        step: '03',
        component: 'Synchronized =SORT Mirror Tabs',
        detail: 'Maintains clean read/write separation using Google Sheets =SORT mirror architectures.',
      },
      {
        step: '04',
        component: 'Live Budget vs. Actual Margin MIS',
        detail: 'Surfaces real-time P&L, material burn rate, and profitability per industrial project.',
      },
    ],
    impactMetrics: [
      'Live P&L visibility across epoxy, PU flooring & waterproofing sites',
      'Prevents formula breakage via =SORT mirror tab architecture',
      'Bridges field site execution directly with executive financial control',
    ],
    tags: [
      'MIS Reporting',
      'n8n',
      'Data Analysis',
      'Google Sheets Automation',
      'Financial Tracking',
    ],
  },
  {
    id: 'lead-scraping-seo-engine',
    title: 'International B2B/B2C Lead Scraping & Programmatic SEO Engine',
    category: 'Growth & API Automation (Freelance Consulting)',
    accent: 'coral',
    summary:
      'Scalable modular pipelines built for international e-commerce and real estate clients in the Philippines for automated prospecting, outreach, and SEO content workflows.',
    problem:
      'International e-commerce and real estate teams needed continuous, verified local leads and localized SEO pages without expensive SaaS scraping subscriptions or WhatsApp account bans.',
    architectureSteps: [
      {
        step: '01',
        component: 'Serper.dev & Self-Hosted SearXNG Discovery',
        detail: 'Queries targeted commercial directories and search indices programmatically.',
      },
      {
        step: '02',
        component: 'Python & n8n Data Enrichment',
        detail: 'Cleans, deduplicates, and validates prospect contact records and metadata.',
      },
      {
        step: '03',
        component: 'Anti-Ban WhatsApp Outreach (Evolution API)',
        detail: 'Dispatches personalized outreach with randomized intervals and warm-up pacing.',
      },
      {
        step: '04',
        component: 'Programmatic SEO Publishing',
        detail: 'Generates structured location/product SEO pages from verified datasets.',
      },
    ],
    impactMetrics: [
      'Zero recurring third-party scraper fees using self-hosted SearXNG',
      'Anti-ban WhatsApp pacing protects client sender reputation',
      'Deployed for international e-commerce & real estate clients (Philippines)',
    ],
    tags: ['n8n', 'Serper.dev', 'SearXNG', 'Evolution API', 'Python', 'Programmatic SEO'],
  },
  {
    id: 'self-hosted-devops-stack',
    title: 'Self-Hosted Production AI & Automation Stack (DevOps)',
    category: 'Cloud Infrastructure & Deployment',
    accent: 'violet',
    summary:
      'End-to-end deployment of secure, scalable self-hosted n8n environments for internal and international freelance clients.',
    problem:
      'Cloud automation tiers quickly hit execution caps and webhook latency limits while exposing sensitive client CRM and financial payloads to multi-tenant SaaS pricing.',
    architectureSteps: [
      {
        step: '01',
        component: 'Ubuntu Linux VPS Provisioning',
        detail: 'Hardens firewall, SSH access, swap memory, and container runtime on dedicated VPS.',
      },
      {
        step: '02',
        component: 'Docker Compose (n8n + PostgreSQL + SearXNG)',
        detail: 'Orchestrates isolated production services with persistent volumes and restart policies.',
      },
      {
        step: '03',
        component: 'Caddy Automated SSL Reverse Proxy',
        detail: 'Handles automatic Let’s Encrypt TLS certificates and clean webhook routing.',
      },
      {
        step: '04',
        component: 'Cloudflare DNS & Security Routing',
        detail: 'Provides DDoS protection, DNS management, and hardened webhook ingress.',
      },
    ],
    impactMetrics: [
      'Unlimited workflow executions with predictable VPS cost',
      'Full data sovereignty for enterprise CRM & MIS pipelines',
      'Automated SSL and zero-downtime container management',
    ],
    tags: ['Docker', 'Linux VPS', 'Caddy', 'PostgreSQL', 'Cloudflare', 'Self-Hosted n8n'],
  },
];

export const TIMELINE_DATA: TimelineEntry[] = [
  {
    id: 'fountechbd',
    period: 'Current',
    badge: 'Full-Time Engineering',
    role: 'Automation Engineer',
    organization: 'FountechBD (DOHS Mirpur)',
    location: 'Dhaka, Bangladesh',
    accent: 'neural',
    highlights: [
      'Designing and operating AI agents, Messenger/WhatsApp chatbots, CRM migrations (Bitrix24), and automated MIS/P&L tracking workflows for FountechBD and sister company Ducon Construction Chemicals Industries Ltd.',
      'Leading internal corporate AI adoption workshops (Gemini, Claude, ChatGPT) for Sales, Marketing, Accounts, HR, and Admin teams.',
    ],
  },
  {
    id: 'freelance',
    period: 'Ongoing',
    badge: 'International Consulting',
    role: 'Freelance AI & Workflow Automation Consultant',
    organization: 'International Clients (Fiverr & Direct)',
    location: 'Global Remote',
    accent: 'coral',
    highlights: [
      'Deploying production self-hosted n8n servers on Ubuntu VPS with Docker, PostgreSQL, Caddy, and Cloudflare.',
      'Building custom lead-generation, anti-ban WhatsApp outreach, and programmatic SEO automation architectures for global businesses.',
    ],
  },
  {
    id: 'prior-ops',
    period: 'Prior Experience',
    badge: 'Operations & Analytics',
    role: 'Data Operations, MIS & Sales Operations Background',
    organization: 'Edutune Learning Technologies Ltd. & Operations Roles',
    location: 'Dhaka, Bangladesh',
    accent: 'violet',
    highlights: [
      'Hands-on experience in Data Entry, Database Verification, Excel MIS Reporting, Sales Operations, and Telesales (including Edutune Learning Technologies Ltd.).',
      'Built strong domain grounding in commercial sales funnels, operational reconciliation, and strict data accuracy.',
    ],
  },
  {
    id: 'bubt',
    period: 'Graduated 2025',
    badge: 'Academic Foundation',
    role: 'B.Sc. in Computer Science & Engineering (Major: Data Science & AI)',
    organization: 'Bangladesh University of Business and Technology (BUBT)',
    location: 'Dhaka, Bangladesh',
    accent: 'neural',
    highlights: [
      'Focused academic specialization in Data Science, Artificial Intelligence, machine intelligence, and algorithmic problem solving.',
    ],
  },
];

export const SERVICES_DATA: ServiceOffering[] = [
  {
    id: 'custom-agents',
    number: '01',
    title: 'Custom n8n AI Agents & Workflow Automation',
    accent: 'neural',
    description:
      'Autonomous multi-step AI workflows with structured LLM outputs, voice/vision OCR, and human-in-the-loop Telegram approvals.',
    deliverables: [
      'Modular n8n micro-workflow architecture',
      'Multi-model routing (Gemini, Groq, Claude, Whisper)',
      'Error handling, retries & execution alerting',
    ],
  },
  {
    id: 'api-crm',
    number: '02',
    title: 'Complex Multi-API & CRM Integrations',
    accent: 'violet',
    description:
      'Seamless bidirectional connectors linking Meta Messenger, WhatsApp (Evolution API), YouTube, Bitrix24 CRM, and Google Workspace.',
    deliverables: [
      'Hybrid Messenger & WhatsApp AI sales funnels',
      'Bitrix24 CRM migrations & automated deal sync',
      'Custom REST, Webhook & Apps Script bridges',
    ],
  },
  {
    id: 'mis-dashboards',
    number: '03',
    title: 'Automated MIS Dashboards & Data Analysis Pipelines',
    accent: 'coral',
    description:
      'Audit-ready operational dashboards, real-time project P&L tracking, and automated data cleaning powered by Python and Google Sheets.',
    deliverables: [
      'Live P&L, budget vs. actual margin MIS systems',
      'Synchronized =SORT mirror tab architectures',
      'Python verification & automated Excel reporting',
    ],
  },
  {
    id: 'self-hosted-devops',
    number: '04',
    title: 'Self-Hosted n8n & AI Infrastructure Deployment',
    accent: 'neural',
    description:
      'Production-hardened Docker deployments on Ubuntu VPS with PostgreSQL, Caddy SSL reverse proxy, Cloudflare DNS, and SearXNG.',
    deliverables: [
      'Docker Compose n8n + PostgreSQL stack',
      'Caddy automated HTTPS & Cloudflare routing',
      'Private self-hosted SearXNG search engine',
    ],
  },
];
