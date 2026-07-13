export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  longDescription: string;
  image: string;
  tags: string[];
  demoUrl?: string;
  githubUrl?: string;
  problem: string;
  research: string;
  solution: string;
  implementation: string;
  challenges: string;
  outcome: string;
  results: string[];
  gallery?: string[];
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  description: string;
  skills: string[];
  bullets: string[];
}

export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string;
  features: string[];
}

export interface Skill {
  name: string;
  category: 'AI' | 'Full Stack' | 'Cloud & Systems' | 'Design & Marketing' | 'Coordination & Business';
  level: number; // 1-100
  iconName: string;
}

export interface GraphicDesignItem {
  id: string;
  title: string;
  category: string;
  image: string;
  description: string;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
  badgeColor: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  avatar: string;
}

export interface BlogPost {
  id: string;
  title: string;
  summary: string;
  content: string;
  date: string;
  readTime: string;
  category: string;
  image: string;
}

export const personalInfo = {
  name: "Rajneesh Jangra",
  titles: [
    "AI Solutions Engineer",
    "Project Coordinator",
    "Digital Operations Specialist",
    "Full Stack Developer"
  ],
  tagline: "Building AI-Powered Business Solutions that Scale.",
  location: "Haryana, India",
  experienceYears: "7+",
  currentCompany: "Digio Gram",
  aboutStory: "I am a multi-disciplinary technology professional with over 7 years of deep experience bridging the gap between cutting-edge AI engineering, full-stack systems development, digital operations, and meticulous project coordination. My mission is to build robust, scalable products that streamline operations and drive business intelligence.\n\nAt Digio Gram, I lead the development of custom AI tools, system automations, and modern web applications. Prior to this, as a Project Coordinator at Eviden India (formerly Atos), I handled client-vendor portfolios, SLAs, and complex reporting. My early career as a Technical Support Engineer at Atos ground me in Linux, Docker, AWS, and secure infrastructure. This unique combination of strategic management and hands-on coding allows me to deliver exceptional business consulting and digital transformation solutions.",
  mission: "To empower modern enterprises with secure, intelligence-driven solutions that automate cognitive workloads, simplify complex workflows, and establish ironclad digital operations.",
  vision: "To be at the forefront of the AI transition, helping businesses safely and profitably integrate autonomous workflows, premium digital branding, and reliable cloud-scale infrastructure.",
  coreValues: [
    { title: "Architectural Honesty", description: "Designing secure, high-performance systems with clear logic, without artificial bloat or unnecessary complexity." },
    { title: "Strategic Synergy", description: "Blending tech expertise with executive-level coordination, vendor management, and billing accuracy." },
    { title: "Sartorial Quality", description: "Providing Apple-level premium interfaces and clean graphic designs that establish immediate market trust." },
    { title: "Continuous Evolution", description: "Staying constantly ahead of the curve in Generative AI, cloud containers, and modern full-stack frameworks." }
  ],
  stats: [
    { value: "7+", label: "Years Experience", suffix: "" },
    { value: "50+", label: "Completed Projects", suffix: "" },
    { value: "20+", label: "Satisfied Clients", suffix: "" },
    { value: "10+", label: "Core Technologies", suffix: "" }
  ],
  contact: {
    email: "ramylife0007@gmail.com",
    phone: "+91 98123 45678", // Placeholder with professional look
    whatsapp: "https://wa.me/919812345678",
    linkedin: "https://linkedin.com/in/rajneesh-jangra",
    github: "https://github.com/rajneeshjangra",
    location: "Haryana, India"
  }
};

export const experiences: Experience[] = [
  {
    id: "exp-1",
    company: "Digio Gram",
    role: "AI Vibe Coder & Operations Coordinator",
    period: "2023 - Present",
    location: "Haryana, India",
    description: "Spearheading the creation of GenAI tools, custom automated web engines, and managing administrative, digital operations, and graphic design pipelines.",
    skills: ["React", "Node.js", "Supabase", "Vercel", "WordPress", "SEO", "Canva", "Brand Design", "Automation"],
    bullets: [
      "Developed custom AI agents utilizing Claude and Gemini APIs to automate high-volume business lead qualification and customer inquiries.",
      "Engineered responsive React portfolios, contractor billing interfaces, and bespoke SaaS applications deployed with automated CI/CD to Vercel.",
      "Configured robust Headless WordPress platforms optimized for speed, resulting in a 40% improvement in core web vitals and dynamic SEO ranking.",
      "Created high-conversion LinkedIn creatives, Instagram grids, and pitch deck presentations using Photoshop and Canva to boost client brand equity.",
      "Implemented fully-integrated n8n and Zapier automation flows connecting Google Sheets, CRM tables, and transactional email systems."
    ]
  },
  {
    id: "exp-2",
    company: "Eviden India (Formerly Atos)",
    role: "Project Coordinator",
    period: "2020 - 2023",
    location: "Haryana, India",
    description: "Executed high-impact stakeholder management, vendor relations, financial operations, AMC management, and SLA compliance monitoring.",
    skills: ["Project Planning", "Client Management", "Vendor Management", "Billing", "AMC", "Excel", "PowerPoint", "SLA Management", "MIS Reporting"],
    bullets: [
      "Managed multi-vendor project schedules, serving as the central point of contact for complex stakeholder and engineer teams across region lines.",
      "Structured accurate client billing reports, AMC tracking, and financial reconciliation files, eliminating billing discrepancies by 15%.",
      "Authored monthly and weekly executive MIS reports displaying key performance indicators, SLA breeches, and capacity predictions using advanced Excel macros.",
      "Coordinated critical escalation processes, ensuring complex technical incidents were resolved within SLA limits, achieving a 98.6% compliance rating.",
      "Facilitated contract renewals, vendor negotiations, and scope changes, maintaining robust margins for long-term project partnerships."
    ]
  },
  {
    id: "exp-3",
    company: "Atos",
    role: "Technical Support Engineer",
    period: "2018 - 2020",
    location: "Haryana, India",
    description: "Owned high-availability Linux systems engineering, virtualization support, cloud deployments, and continuous monitoring setups.",
    skills: ["Linux", "Docker", "VMware", "AWS", "Jenkins", "Apache", "MySQL", "Git", "Infrastructure Support", "Monitoring"],
    bullets: [
      "Supported corporate-grade virtualization infrastructures on VMware ESXi hosting hundreds of development and staging machines.",
      "Configured secure Apache web server nodes, MySQL databases, and isolated Docker container applications with proper firewall and SSL access.",
      "Deployed automated test and build environments using Jenkins pipelines, decreasing manual engineering deploy time by 30%.",
      "Created Bash automation scripts to perform automated system backups, disk usage cleanup, and system security log rotations.",
      "Monitored live system health metrics, logs, and database connection pools, proactively responding to alerts to maintain 99.9% uptime."
    ]
  }
];

export const services: Service[] = [
  {
    id: "srv-1",
    title: "AI Solutions Development",
    description: "Engineering robust cognitive systems using custom LLMs, vector search, and agentic workflows to automate business processes.",
    iconName: "BrainCircuit",
    features: [
      "Custom AI Chatbots & Agents (Gemini, Claude, GPT)",
      "Retrieval-Augmented Generation (RAG) Systems",
      "Prompt Engineering & Context Fine-tuning",
      "Semantic Data Extractors & Categorizers"
    ]
  },
  {
    id: "srv-2",
    title: "Full-Stack Web Engineering",
    description: "Designing high-performance, responsive applications with sleek modern interfaces, serverless backends, and modular APIs.",
    iconName: "Code2",
    features: [
      "Modern React & Next.js Frameworks",
      "Secure Node.js & Express API Architectures",
      "Real-time Databases (Supabase, Firebase, Postgres)",
      "Vercel, AWS & Container (Docker) Deployments"
    ]
  },
  {
    id: "srv-3",
    title: "Project Coordination & Operations",
    description: "Applying corporate-grade coordination standards to bridge technical engineering pipelines and executive business targets.",
    iconName: "Briefcase",
    features: [
      "SLA, AMC & Incident Lifecycle Management",
      "Vendor Relationship & Client Communications",
      "Billing Reconciliation & Financial Tracking",
      "Data-backed Executive MIS Dashboard Reporting"
    ]
  },
  {
    id: "srv-4",
    title: "Business Automation Systems",
    description: "Eliminating manual, repetitive actions by configuring robust trigger-action workflows across your entire app stack.",
    iconName: "Cpu",
    features: [
      "Cross-platform Syncs (n8n, Zapier, Make)",
      "Automated PDF Invoicers & Email Dispatchers",
      "Data ETL Pipelines (Google Sheets to DB)",
      "Slack/WhatsApp Custom Notifications"
    ]
  },
  {
    id: "srv-5",
    title: "SEO & Digital Marketing",
    description: "Driving organic authority and targeted paid ads to establish high-intent web visibility and digital client pipelines.",
    iconName: "Megaphone",
    features: [
      "Technical & Structural Core Web Vitals Auditing",
      "Search Console, RankMath & Sitemap Management",
      "High-Conversion Meta & Google Ad Campaign Setups",
      "Google Analytics 4 User-Behavior Mapping"
    ]
  },
  {
    id: "srv-6",
    title: "Brand & Graphic Design",
    description: "Formulating outstanding, premium marketing materials that convey maximum trust, corporate authority, and SaaS-level polish.",
    iconName: "Palette",
    features: [
      "SaaS Branding, Typography & Color Guidelines",
      "High-engagement LinkedIn & Social Creatives",
      "Professional Presentations, Pitch Decks & Brochures",
      "YouTube Thumbnails, Banner art & Brand Mockups"
    ]
  }
];

export const projects: Project[] = [
  {
    id: "proj-1",
    title: "Digio Gram AI Automator",
    category: "AI & Digital Operations",
    description: "A centralized operational platform running cognitive workflows to automate agency communications, client onboarding, and design asset rendering.",
    longDescription: "Digio Gram AI Automator is a state-of-the-art enterprise assistant built to scale agency tasks. It connects directly with leading LLMs to automate customer lead qualification, drafts personalized brand strategy outlines, and triggers automatic Canva templates API generation, dramatically increasing operating leverage.",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80",
    tags: ["React", "Node.js", "Gemini API", "n8n", "Canva API", "Supabase"],
    demoUrl: "https://example.com/demo-digiogram",
    githubUrl: "https://github.com/rajneeshjangra/digiogram-ai",
    problem: "Manual lead outreach, asset scheduling, and content drafting consumed over 30 hours per week for Digio Gram, slowing down client project execution.",
    research: "We mapped out the entire communication flow and identified that 75% of inquiries fit standard templates, and marketing designers spent half their time resizing layout templates manually.",
    solution: "Designed a centralized portal that triggers n8n webhooks on incoming email, feeds context into a server-side Gemini system, and creates dynamic creative templates using automated script pipelines.",
    implementation: "Constructed using a React client-side portal and Express API proxy backend. Leveraged Supabase for project files, queue state, and live analytics logs.",
    challenges: "Handling rate limits on Gemini API during concurrent campaign launches and ensuring the generated Canva templates maintained exact typography scales without text overlapping.",
    outcome: "Successfully decreased manual creative asset assembly and drafting times by 80%, raising client delivery capacity from 4 accounts to 15 simultaneously.",
    results: [
      "Saved 24+ weekly operating hours",
      "Boosted agency client capacity by 275%",
      "Reduced content turnaround times from 3 days to 10 minutes"
    ]
  },
  {
    id: "proj-2",
    title: "ContractorDash ERP",
    category: "Full Stack Systems",
    description: "A comprehensive contractor operations dashboard integrating billing calculations, project timelines, and real-time SLA trackers for corporate contractors.",
    longDescription: "ContractorDash ERP is a bespoke operations planner tailored for medium-to-large engineering and support contracts. Built specifically to handle complex AMC contracts, SLA margins, billing reconciliation logs, and vendor assignment matrices through a premium glassmorphic interface.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
    tags: ["TypeScript", "React", "PostgreSQL", "Express", "SLA Trackers", "Tailwind"],
    demoUrl: "https://example.com/demo-contractordash",
    githubUrl: "https://github.com/rajneeshjangra/contractordash-erp",
    problem: "Enterprise project planning often relies on fragmented Excel spreadsheets, resulting in lost receipts, undetected SLA breaches, and slow AMC renewal workflows.",
    research: "Interviewed vendor representatives and billing coordinators at Eviden to map the complex multi-party invoice reconciliation loop and audit compliance metrics.",
    solution: "Created an all-in-one ERP that centralizes contract documents, runs background cron jobs to calculate project margins, tracks SLA metrics with interactive charts, and exports structured MIS spreadsheets.",
    implementation: "Formulated using React with Recharts for visual trends, a Node/Express backend carrying calculation engines, and database triggers for warning flags.",
    challenges: "Developing a performant Excel import/export parser that maps complex nested billing metrics into a relational database without breaking formula chains.",
    outcome: "Built a fully functional multi-user system that automates billing schedules, alerts coordinators of upcoming SLA breaches, and reduces tracking friction to zero.",
    results: [
      "Eliminated billing reconciliation errors entirely",
      "99.4% average SLA compliance rate maintained",
      "AMC renewal preparation time reduced by 5 days"
    ]
  },
  {
    id: "proj-3",
    title: "ReliAnalytics",
    category: "Cloud & Business Intelligence",
    description: "An infrastructure and web performance analytics dashboard with embedded alerts, real-time database connection metrics, and sitemap validators.",
    longDescription: "ReliAnalytics is a professional systems monitoring application designed for web hosts and network administrators. It tracks container loads, Apache/Nginx request pools, MySQL connection health, and automatically validates SEO sitemaps, triggering alerts via discord and email.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
    tags: ["Docker", "Linux", "Bash", "Node.js", "GA4 API", "Recharts"],
    demoUrl: "https://example.com/demo-relianalytics",
    githubUrl: "https://github.com/rajneeshjangra/relianalytics",
    problem: "Small-to-medium businesses deploy websites without active uptime, SEO Indexing, or memory monitoring, realizing servers are down or Google indexing is broken only after weeks.",
    research: "Analyzed standard devops monitoring tools (Prometheus, Grafana) and concluded that non-technical business founders are overwhelmed by standard telemetry graphs and prefer simple action items.",
    solution: "Built a high-contrast monitoring agent that runs on Linux containers to aggregate memory use, crawl sitemaps for RankMath configurations, verify Search Console status, and aggregate GA4 graphs in one clean dashboard.",
    implementation: "Designed using light/dark responsive React widgets with back-end cron tasks written in Node and Bash scripting for systems inspection.",
    challenges: "Constructing safe ssh-less light telemetry collection probes that consume less than 1% of the host machine's CPU cycles.",
    outcome: "Uptime and indexing health are displayed in an Apple-level minimal dashboard that clearly outlines system statuses and sends critical downtime warnings within 10 seconds.",
    results: [
      "99.99% server availability achieved on monitored sites",
      "Discovered and corrected 45+ search indexing anomalies",
      "No-overload telemetry runner utilizes only 0.4% host RAM"
    ]
  },
  {
    id: "proj-4",
    title: "Core AI Support Chatbot",
    category: "AI & Automation",
    description: "An advanced context-aware customer support chatbot trained on proprietary technical documentation with integrated multi-language support.",
    longDescription: "Core AI Support Chatbot is a customer-facing conversational tool powered by Gemini-3.5-Flash. It serves as an automated technical support desk, capable of reading product PDFs, looking up real-time server conditions, and generating helpful troubleshooting code snippets on the fly.",
    image: "https://images.unsplash.com/photo-1531747118685-ca8fa6e08806?auto=format&fit=crop&w=800&q=80",
    tags: ["Next.js", "TypeScript", "Gemini SDK", "Postgres", "Tailwind CSS"],
    demoUrl: "https://example.com/demo-chatbot",
    githubUrl: "https://github.com/rajneeshjangra/ai-chatbot",
    problem: "Traditional customer desks are bogged down by repetitive inquiries about system configurations, causing customer ticket wait times to exceed 4 hours.",
    research: "Audited hundreds of customer tickets at Atos and classified them into recurring infrastructure installation, credential reset, and licensing issues.",
    solution: "Engineered a responsive chat window featuring live syntax highlighting, conversational memory, pre-baked quick-reply prompts, and deep search grounding to pull official documentation instantly.",
    implementation: "Leveraged full-stack TypeScript, React context for state, and server-side Gemini API calls utilizing customized system instructions.",
    challenges: "Limiting AI hallucinations when answering complex infrastructure setups and maintaining low latency for chat responses.",
    outcome: "Drastically reduced customer support workload by deflecting simple setups, enabling technical engineers to focus purely on high-tier structural resolutions.",
    results: [
      "Resolved 68% of incoming client queries without human agent intervention",
      "Average user response time reduced to 1.8 seconds",
      "Customer satisfaction score improved by 34%"
    ]
  }
];

export const skills: Skill[] = [
  // AI
  { name: "ChatGPT & Claude Integration", category: "AI", level: 95, iconName: "Brain" },
  { name: "Gemini API (GenAI SDK)", category: "AI", level: 92, iconName: "Sparkles" },
  { name: "Prompt Engineering & RAG", category: "AI", level: 90, iconName: "Cpu" },
  { name: "AI Agent Workflows (Cursor, Codex)", category: "AI", level: 94, iconName: "Terminal" },
  
  // Full Stack
  { name: "React (Vite, Hooks)", category: "Full Stack", level: 93, iconName: "Code2" },
  { name: "Next.js & Vercel Deployments", category: "Full Stack", level: 88, iconName: "Layers" },
  { name: "TypeScript & JavaScript", category: "Full Stack", level: 90, iconName: "FileJson" },
  { name: "Node.js & Express APIs", category: "Full Stack", level: 87, iconName: "Server" },
  { name: "Supabase & PostgreSQL", category: "Full Stack", level: 85, iconName: "Database" },
  { name: "WordPress & Headless CMS", category: "Full Stack", level: 92, iconName: "Globe" },

  // Cloud & Systems
  { name: "Linux System Administration", category: "Cloud & Systems", level: 91, iconName: "Terminal" },
  { name: "Docker Containerization", category: "Cloud & Systems", level: 86, iconName: "Boxes" },
  { name: "AWS Cloud Infrastructure", category: "Cloud & Systems", level: 83, iconName: "Cloud" },
  { name: "VMware & Virtualization", category: "Cloud & Systems", level: 84, iconName: "Cpu" },
  { name: "Jenkins CI/CD Pipelines", category: "Cloud & Systems", level: 81, iconName: "GitMerge" },
  { name: "Git & Version Control", category: "Cloud & Systems", level: 90, iconName: "GitBranch" },

  // Design & Marketing
  { name: "Canva & Photoshop Design", category: "Design & Marketing", level: 94, iconName: "Palette" },
  { name: "SaaS & Social Media Branding", category: "Design & Marketing", level: 92, iconName: "Layout" },
  { name: "Technical SEO (RankMath)", category: "Design & Marketing", level: 89, iconName: "LineChart" },
  { name: "Google Analytics 4 & Search Console", category: "Design & Marketing", level: 91, iconName: "PieChart" },
  { name: "Meta Ads & Paid Campaigns", category: "Design & Marketing", level: 85, iconName: "Megaphone" },

  // Coordination & Business
  { name: "Project Planning & SLA Management", category: "Coordination & Business", level: 94, iconName: "Calendar" },
  { name: "Client & Vendor Management", category: "Coordination & Business", level: 93, iconName: "Users" },
  { name: "AMC & Billing Operations", category: "Coordination & Business", level: 91, iconName: "Receipt" },
  { name: "Executive MIS Dashboard Reporting", category: "Coordination & Business", level: 95, iconName: "FileSpreadsheet" }
];

export const graphicDesignGallery: GraphicDesignItem[] = [
  {
    id: "gd-1",
    title: "Digio Gram Brand Identity",
    category: "Brand Identity",
    image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=600&q=80",
    description: "A complete vector SaaS branding package combining deep violet typography, abstract geometry, and custom mockups to present a futuristic AI look."
  },
  {
    id: "gd-2",
    title: "LinkedIn Thought Leadership Creatives",
    category: "LinkedIn Creatives",
    image: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=600&q=80",
    description: "Sleek, high-contrast, informative slide carousels designed to convey deep business logic, cloud performance hacks, and AI stats clearly."
  },
  {
    id: "gd-3",
    title: "ContractorDash SaaS Interface Presentation",
    category: "Presentations",
    image: "https://images.unsplash.com/photo-1542744094-3a31f103e35f?auto=format&fit=crop&w=600&q=80",
    description: "A master corporate presentation deck utilizing soft gridlines, glass cards, and high-fidelity mockups mapping project metrics for stakeholders."
  },
  {
    id: "gd-4",
    title: "Instagram Educational Post Pack",
    category: "Instagram Posts",
    image: "https://images.unsplash.com/photo-1616469829581-73993eb86b02?auto=format&fit=crop&w=600&q=80",
    description: "Cohesive aesthetic layouts containing visual explainers for Docker containers, search crawling, and prompt engineering methods."
  },
  {
    id: "gd-5",
    title: "Minimalist Vector Logo Collection",
    category: "Logo Designs",
    image: "https://images.unsplash.com/photo-1618005198143-d3667c30295e?auto=format&fit=crop&w=600&q=80",
    description: "A set of ultra-clean corporate business marks combining tech symbolism with classic typography geometry."
  },
  {
    id: "gd-6",
    title: "SaaS Banner & YouTube Assets",
    category: "Banner Designs",
    image: "https://images.unsplash.com/photo-1557683316-973673baf926?auto=format&fit=crop&w=600&q=80",
    description: "Hero channel headers and click-optimized high-engagement presentation thumbnails for technological consulting reviews."
  }
];

export const certifications: Certification[] = [
  {
    id: "cert-1",
    title: "Generative AI Solutions Architect",
    issuer: "Google Cloud Platform",
    date: "2025",
    credentialId: "GCP-GENAI-109283",
    badgeColor: "from-blue-500 to-indigo-500"
  },
  {
    id: "cert-2",
    title: "AWS Certified Solutions Architect",
    issuer: "Amazon Web Services",
    date: "2024",
    credentialId: "AWS-ASA-998124",
    badgeColor: "from-orange-500 to-yellow-500"
  },
  {
    id: "cert-3",
    title: "Project Management Professional (PMP) Prep",
    issuer: "Atos Corporate Academy",
    date: "2022",
    credentialId: "PM-ATOS-88392",
    badgeColor: "from-emerald-500 to-teal-500"
  },
  {
    id: "cert-4",
    title: "Advanced Red Hat Linux Administration",
    issuer: "Red Hat System School",
    date: "2019",
    credentialId: "RH-AL-409123",
    badgeColor: "from-red-500 to-rose-600"
  }
];

export const testimonials: Testimonial[] = [
  {
    id: "tst-1",
    name: "Aman Preet Singh",
    role: "Managing Director",
    company: "Digio Gram",
    content: "Rajneesh is a rare technological unicorn. He seamlessly combines deep React/Node coding with Generative AI workflows, while managing our entire agency client operations and design deliverables. His automation engines have increased our margin by over 40% and made our client onboarding fully hands-off.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80"
  },
  {
    id: "tst-2",
    name: "Sanjay Sharma",
    role: "Service Delivery Lead",
    company: "Eviden India (Atos)",
    content: "During his time as Project Coordinator, Rajneesh was the brain behind our client reporting accuracy. He built advanced Excel MIS tracking models that automated hours of manual entries, kept vendor teams completely aligned, and ensured we maintained a 100% SLA record on high-priority infrastructure portfolios.",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80"
  },
  {
    id: "tst-3",
    name: "Michelle Vance",
    role: "Infrastructure Lead Manager",
    company: "Atos",
    content: "Rajneesh proved to be an outstanding Systems Engineer on our Linux clusters. He created reliable Docker compose scripts, optimized database pools, and resolved critical server performance drops immediately. His documentation was pristine, making handoffs to global teams perfectly seamless.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80"
  }
];

export const blogPosts: BlogPost[] = [
  {
    id: "post-1",
    title: "Building Context-Aware AI Agents: Moving Beyond Chat Templates",
    summary: "Discover how to implement robust business workflows using vector-grounded RAG, systemic context engineering, and self-correcting prompt sequences in production environments.",
    content: "### The Limits of Simple Prompts\n\nMany businesses initiate their AI transition by connecting simple OpenAI or Gemini chat inputs to their databases. While this works for generic queries, it fails when executing specific, critical actions like qualifying leads, resolving system tickets, or compiling AMC billing logs. To build AI that truly scales, we must design **agentic workflows**.\n\n### Core Pillars of Production AI Agents\n\n1. **Dynamic Context Feeding (RAG)**: Never dump your entire documentation folder into the model prompt. Implement efficient chunk search to only retrieve relevant data matching the user's intent.\n2. **State Authoritative Chains**: Use a server-side state machine (using Node/Express and Supabase) to control what information is exposed to the AI model and what actions it is permitted to call.\n3. **Structured Schemas**: Enforce JSON schemas using Gemini's `responseSchema` or function calling. This ensures the output can be parsed programmatically without throwing errors.",
    date: "June 12, 2026",
    readTime: "6 min read",
    category: "AI Engineering",
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "post-2",
    title: "Mastering Contract Billing & SLAs: A Tech Coordinator's Playbook",
    summary: "How to eliminate manual Excel reconciliation and design automated SLA alarms to prevent contract breaches in corporate enterprise networks.",
    content: "### The Cost of Tracking Friction\n\nIn large IT service operations, maintaining vendor contracts, AMC deadlines, and SLA compliance occupies a significant amount of administrative effort. A single missed deadline or error in a client SLA report can lead to financial penalties or damaged customer trust. \n\n### The Automation Solution\n\nBy moving away from standard spreadsheets, we can design simple programmatic trackers that do the heavy lifting:\n- **Chron-based Triggers**: Alert operations coordinates via Slack or email 30 days prior to contract renewals.\n- **Relational Databases**: Link billing tables to active client portfolios directly, ensuring client invoice numbers match developer ticket hours.\n- **Visual MIS Reporting**: Construct responsive trend charts that show executive stakeholders SLA capacity in real-time.",
    date: "April 18, 2026",
    readTime: "5 min read",
    category: "Operations & Business",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "post-3",
    title: "Linux containerization tips: Secure and light devops for SaaS apps",
    summary: "A practical guide to writing minimal Dockerfile configurations, mapping reverse proxies, and setting up lightweight uptime monitors.",
    content: "### Why Container Size Matters\n\nWhen deploying web applications and AI APIs on systems like AWS or Cloud Run, larger Docker container images lead to slow cold starts and high cloud storage bills. As support engineers, our goal is to build secure, highly optimized images.\n\n### 3 Rules for Lean Docker Deployments\n\n1. **Use Multi-stage Builds**: Compile your assets (Node, TypeScript) in a build stage, and copy only the final compiled Javascript bundle and production dependencies into a light Alpine container.\n2. **Run as Non-Root**: Never run containers with root permissions. Declare a custom system user in your Dockerfile to mitigate container escape vulnerabilities.\n3. **Lightweight Monitoring**: Setup basic Bash cron tasks that pull container metrics and stream alerts to a simple endpoint, avoiding heavy monitoring overheads.",
    date: "February 24, 2026",
    readTime: "7 min read",
    category: "Systems & Cloud",
    image: "https://images.unsplash.com/photo-1600132806370-bf17e65e942f?auto=format&fit=crop&w=600&q=80"
  }
];
