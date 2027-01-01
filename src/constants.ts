export const SITE_URL = 'https://riyadyahya.github.io';

export const PERSONAL_INFO = {
  name: "Riyad Yahya",
  title: "AI Principal Engineer",
  tagline: "I build AI agents, and help teams build software with them.",
  description: "AI principal engineer, Toptal-certified. I build AI and voice agents, and help teams ship software with Claude Code, Cursor and custom subagents. Ten years in; previously DataQueue, Coretava and Freightos.",
  summary: "AI principal engineer, ten years in, with Toptal’s AI Principal Engineer certificate. I design and build AI and voice agents, and help teams build software with agents: Claude Code, Cursor, custom subagents and MCP servers. I own architecture and lead engineering while building alongside the team, on Next.js / NestJS with multi-cloud DevOps. Recently I led a four-engineer team building voice agents at Instack AI, and full-stack and DevOps at DataQueue; before that, I was Lead Software Engineer at Coretava for ~5 years.",
  availability: "Open to principal AI roles and new projects",
  location: "Remote, based in Palestine",
  timezone: "UTC+2, UTC+3 in summer",
};

export const TOP_SKILLS = [
  'Agentic Development',
  'AI Agents',
  'Agentic Coding',
  'Claude Code',
  'MCP Servers',
  'Context Engineering',
  'Prompt Engineering',
  'Voice AI',
  'Conversational AI',
  'Full-stack Development',
  'Next.js',
  'TypeScript',
  'NestJS',
  'Node.js',
  'React',
  'Python',
  'FastAPI',
  'Supabase',
  'PostgreSQL',
  'MongoDB',
  'Redis',
  'MERN Stack',
  'LiveKit',
  'Twilio',
  'Software Architecture',
  'Microservices',
  'AWS',
  'GCP',
  'Docker',
  'Kubernetes',
  'Vercel',
  'Terraform',
  'CI/CD',
  'DevOps',
  'Technical Leadership',
  'Team Leadership',
  'Mentorship',
  'Stripe Integration',
  'E-commerce',
  'BigQuery',
  'Agile Software Development'
];

export const SKILLS_DETAILED = {
  'Agentic Development': [
    'Agentic Coding', 'Claude Code', 'Cursor AI', 'Replit', 'Claude Agent SDK', 'Custom Subagents', 'MCP Servers', 'Prompt Engineering', 'Context Engineering', 'Spec-driven Development', 'Agentic Workflows', 'AI-Assisted Code Review', 'Automated Codebase Exploration', 'Anthropic API', 'OpenAI API', 'Gemini API'
  ],
  'AI & Voice': [
    'LiveKit', 'Twilio Voice', 'Deepgram', 'ElevenLabs', 'OpenAI', 'Whisper', 'Llama', 'Ollama', 'Vertex AI', 'AI Agents', 'AI Agent Orchestration', 'Agentic AI Systems', 'RAG (knowledge bases)', 'Semantic Search (embeddings)', 'AI Evals', 'Langfuse', 'Vercel AI SDK', 'Large Language Models (LLMs)', 'Speech-to-Text', 'Text-to-Speech', 'Asterisk', 'Vital PBX', 'SIP'
  ],
  Languages: [
    'TypeScript', 'JavaScript', 'Python', 'SQL', 'GraphQL', 'HTML', 'CSS'
  ],
  Frontend: [
    'Next.js', 'React', 'TanStack Query', 'Redux', 'MobX', 'Tailwind CSS', 'Material UI', 'Bootstrap', 'Storybook', 'Server-side Rendering (SSR)', 'Responsive Web Design'
  ],
  Backend: [
    'Node.js', 'NestJS', 'Express.js', 'Python (FastAPI, Flask)', 'Payload CMS', 'REST APIs', 'GraphQL APIs', 'WebSockets', 'Webhooks', 'RabbitMQ', 'Amazon SQS', 'Microservices', 'Event-driven Architecture'
  ],
  'Databases & Storage': [
    'PostgreSQL', 'Supabase (Postgres, Auth, Storage)', 'MongoDB', 'Redis', 'BigQuery (analytics, ML)', 'Firebase', 'Amazon S3'
  ],
  'DevOps & Cloud': [
    'Vercel', 'GCP (GKE)', 'AWS (ECS, EC2, EKS, Lambda, S3, CloudFront)', 'Docker', 'Kubernetes', 'Terraform', 'GitHub Actions', 'Jenkins', 'CI/CD Pipelines'
  ],
  'Integrations & APIs': [
    'Stripe (Connect, Checkout, Billing)', 'Twilio', 'WhatsApp Business API', 'Gmail API', 'SendGrid', 'Nash', 'Shippo', 'Auth0', 'Amazon Cognito', 'Shopify', 'VTEX', 'Magento', 'WooCommerce', 'Pub/Sub', 'Apollo'
  ],
  'Testing & Tooling': [
    'Jest', 'Mocha', 'Sentry', 'Kibana', 'Google Analytics', 'Git', 'GitHub', 'Webpack', 'Figma'
  ],
  'Architecture & Leadership': [
    'Software Architecture', 'Solution Architecture', 'Technical Leadership', 'MERN Stack', 'Agile Software Development', 'Mentorship', 'Team Restructuring', 'Third-party Integration'
  ]
};

export const EXPERIENCE = {
  independent: {
    company: "Independent Consulting",
    website: "",
    location: "Remote",
    featured: true,
    positions: [
      {
        title: "Fractional CTO & Senior Engineer",
        startDate: new Date(2025, 5, 1), // June 2025
        endDate: undefined, // Present
        achievements: [
          "Partner with multiple companies as a fractional CTO and hands-on senior engineer, shipping full-stack product and platform work across Next.js, Supabase, NestJS, Node.js, and Python.",
          "Built and published three agent plugins, all live in Claude’s plugin directory: Yalla Bites (food ordering), North Metric (customer churn) and Canaan ERP (accounting and stock).",
          "Co-founded North Metric, a customer churn product with an agent that works in Claude, ChatGPT and Cursor.",
          "Build AI, voice, and conversational features end-to-end, from LLM orchestration to real-time telephony and messaging integrations.",
          "Merged 250 pull requests across 9 repositories in 30 days with Claude Code: parallel sessions, rules in every repository, AI review against my own standards, and my approval on every change.",
          "Embed agentic development to speed up teams and raise code quality: fast AI-built prototypes, then production work with Claude Code, Cursor, custom subagents and MCP servers.",
          "Advise on software architecture, multi-cloud DevOps (Vercel, AWS, GCP), and scalable backend design for early- and growth-stage teams."
        ]
      }
    ]
  },
  dataqueue: {
    company: "DataQueue",
    website: "https://www.dataqueue.ai/",
    location: "Remote",
    positions: [
      {
        title: "Senior Full-Stack & DevOps Engineer",
        startDate: new Date(2025, 6, 1), // July 1, 2025
        endDate: new Date(2026, 5, 1), // June 1, 2026
        achievements: [
          "Built a conversational AI platform for web, WhatsApp and phone, end to end, with Next.js, NestJS and MongoDB.",
          "Built the SIP telephony behind its voice conversations, with LiveKit, Asterisk and Vital PBX.",
          "Built the WhatsApp integration for messaging and conversational AI.",
          "Built the NestJS services and Next.js interfaces for real-time AI conversations, taking features from first commit to production.",
          "Owned DevOps on GCP GKE (Google Kubernetes Engine): containerized deployments, cluster orchestration, networking and production reliability.",
          "Integrated Stripe for payments and subscriptions."
        ]
      }
    ]
  },
  coretava: {
    company: "Coretava",
    website: "https://coretava.com",
    location: "Palestinian Authority",
    positions: [
      {
        title: "Lead Software Engineer",
        startDate: new Date(2020, 2, 1),
        endDate: new Date(2025, 6, 1), // July 1, 2025
        achievements: [
          "Led the design, development, and scaling of Coretava's loyalty platform, driving cross-functional execution and platform growth.",
          "Restructured teams into specialized frontend/backend units, reducing cross-team blockers by 50% and increasing sprint velocity by 25%.",
          "Championed technical excellence through mentorship and agile refinement.",
          "Drove migration of 250K+ JavaScript lines to TypeScript, cutting runtime errors by 35% and accelerating feature delivery by 20%.",
          "Restructured React frontend into a monorepo, enabling component modularization and publication of multiple loyalty widget flavors for diverse customers. Delivered JS SDKs to merchants, granting full frontend customizability.",
          "Adopted NestJS for backend services, enabling 5x traffic growth while reducing module coupling by 60%.",
          "Designed RabbitMQ messaging to decouple 10 microservices, supporting 3K+ concurrent users with 40% fewer AWS resources (P99 latency <200ms).",
          "Migrated analytics to BigQuery, slashing main DB load by 70% and speeding complex queries 30x (15min → 30s).",
          "Launched CoreLoyalty, adopted by 100+ merchants in 6 months, featuring a flexible point system (↓70% customization requests) and SMB-tailored cashback model (↑40% retention).",
          "Developed 15+ API integrations (VTEX, Magento, WooCommerce), expanding addressable market by 60% and reducing merchant onboarding from 4 weeks → 3 days.",
          "Designed public REST APIs and developer tools for third-party adoption. Collaborated with POS providers on real-time integrations, establishing Coretava as the region's most interoperable loyalty platform."
        ]
      },
      {
        title: "Senior Software Engineer",
        startDate: new Date(2018, 9, 1), // October 2018
        endDate: new Date(2020, 2, 1), // March 2020
        achievements: [
          "Architected end-to-end Shopify integration via custom apps, enabling seamless merchant onboarding (adopted by 30+ clients within 3 months, expanding TAM by 15%).",
          "Led development of Android/iOS SDKs (complementing web SDKs), reducing client integration time by 40% and accelerating enterprise adoption.",
          "Co-launched TeamUp, a team-based loyalty product, by building a React Native mobile app that drove a 30% engagement lift in pilot enterprise accounts.",
          "Engineered AWS infrastructure (ECS/EC2/S3/CloudFront) supporting 500% YoY traffic growth with zero downtime during peak events.",
          "Mentored junior engineers on React/Redux best practices and CI/CD standards, reducing production incidents by 50%."
        ]
      },
      {
        title: "Software Engineer",
        startDate: new Date(2018, 0, 1), // January 2018
        endDate: new Date(2018, 9, 1), // October 2018
        achievements: [
          "Designed and implemented the initial microservices backend (Node.js/ Express) deployed on AWS ECS. Established public API access via EC2 load balancers, creating a robust infrastructure for growth.",
          "Developed key backend services powering user/tenant management, points lifecycle (earning/redemption), and interactive loyalty mechanics (missions, games, surveys).",
          "Spearheaded development of the React/Redux admin dashboard, customer-facing Gamibot widget, and JavaScript SDK, critical tools for internal operations and client integration.",
          "Managed frontend deployment pipeline using AWS S3 + CloudFront CDN, ensuring high-performance global access to the widget and dashboard.",
          "Delivered a production-ready MVP that successfully onboarded multiple early customers, proving product value and technical scalability."
        ]
      }
    ]
  },
  freightos: {
    company: "Freightos",
    website: "https://freightos.com",
    location: "Palestinian Authority",
    positions: [
      {
        title: "Software Engineer",
        startDate: new Date(2016, 5, 1), // June 2016
        endDate: new Date(2018, 9, 1), // October 2018
        achievements: [
          "Spearheaded frontend development (React.js, Redux) for the core team revamping Freightos' marketplace platform, now serving 100K+ monthly active users.",
          "Architected a domain-driven frontend structure and integrated the company's internal UI kit.",
          "Owned the end-to-end release pipeline: implemented comprehensive testing (Jest unit/snapshot, E2E) and established robust CI/CD workflows.",
          "Championed seamless deployments using LaunchDarkly feature flags and Segment analytics for data-driven feature validation and performance monitoring."
        ]
      }
    ]
  }
};

export const EDUCATION = {
  university: "Birzeit University - Ramallah, Palestine",
  degree: "Bachelor's degree in Computer System Engineering",
  startDate: new Date(2012, 8, 1), // September 2012
  endDate: new Date(2017, 5, 1) // June 2017
};

export const CERTIFICATIONS = [
  {
    name: 'AI Principal Engineer',
    issuer: 'Toptal',
    date: new Date(2026, 11, 1), // December 2026
  },
];

export const CONTACT_INFO = {
  email: 'riyadyhia@gmail.com',
  phone: '+970597216925',
  phoneDisplay: '+970 597 216 925',
  whatsapp: 'https://wa.me/970597216925',
  calendar: 'https://calendar.app.google/g1xnQQhhXEsXTe2X7',
  linkedin: 'https://www.linkedin.com/in/riyad-yahya/',
  github: 'https://github.com/riyadyahya',
  portfolio: 'https://riyadyahya.github.io/'
};

export const AUDIT_PRICE = '$1,500';

// Give a client an `endDate` once the engagement ends. It then shows as past work.
export const CLIENTS = [
  {
    name: 'BidSource',
    website: 'https://www.bidsource.io/',
    role: 'Senior Solution Architect',
    achievements: [
      'Building a rate management platform for freight forwarders on Next.js and Supabase, replacing spreadsheet-based pricing.',
      'Built the AI pipeline that reads carrier replies, rate sheets and PDFs and turns them into structured rates, citing the source text behind each value it writes.',
      'Built an in-app AI assistant that answers questions about rates, customers and carriers by calling typed tools instead of writing its own SQL.',
      'Set up quality checks on the AI’s work: Langfuse traces, evals against known-good cases, and human review scores.',
      'Designed and shipped Opportunities, which puts buy rates, batch carrier outreach and sell rates in one flow, backed by a 4-tier pricing engine with AI estimates and confidence scores. It replaced multi-day manual quoting.',
      'Set up the team’s agentic workflow: a shared library of agent skills, subagents that work tickets, and a code review step before merging.',
      'Built AWS Lambda functions for rate allocation, provisioned with Terraform, and added fuel surcharges through the EIA API.',
    ],
  },
  {
    name: 'Yalla Bites',
    website: 'https://yallabites.com/',
    role: 'Backend & DevOps Engineer',
    achievements: [
      'Building the backend of a US home-chef marketplace on Next.js, Payload CMS and Supabase, with Stripe payments, payouts and subscriptions.',
      'Built the MCP server behind its Claude plugin: customers find dishes, fill a cart, check out and track the delivery from inside Claude, with OAuth sign-in and access limits on every tool.',
      'Built semantic search with Gemini embeddings of both dish text and photos, and a home feed that AI themes and personalizes.',
      'Added AI to daily work on the marketplace: suggested replies for cooks and automatic checks on the videos people post, with model calls traced in Langfuse.',
      'Built a Claude Code development agent that plans a ticket, waits for approval, then opens a draft pull request in each repository that has to change.',
      'Integrated Nash for delivery and Shippo for shipping labels, and own CI/CD with GitHub Actions and Sentry monitoring.',
    ],
  },
  {
    name: 'Instack AI',
    legalName: '24x7 Direct Pty Ltd',
    website: 'https://instack.com.au/',
    role: 'Senior Solution Architect & Engineer',
    endDate: new Date(2026, 11, 1), // December 2026
    achievements: [
      'Led a 4-engineer team building a multi-tenant voice agent platform: customers design their own agent workflows, connect Twilio numbers and calendars, and upload knowledge bases that the agents use on live inbound and outbound calls.',
      'Built the LiveKit agent runtime on AWS ECS, with Deepgram speech-to-text, ElevenLabs text-to-speech and OpenAI for reasoning.',
      'Cut the agents’ response latency roughly 3x, from 2 or 3 seconds to about 1 second, so conversations feel real-time.',
      'Built the structured call-data capture and workflow-variable engine that lets agents act on data mid-call.',
      'Integrated Twilio telephony from the ground up, including regulated-number provisioning, regulatory bundles and toll-free support, plus per-number Stripe billing with failure rollbacks.',
    ],
  },
];

export const SERVICES = [
  {
    title: 'Agentic development',
    problem: 'Your team codes with Claude Code or Cursor, but the results are uneven: duplicated logic, changes too big to review, and tests that prove nothing.',
    offer: 'I set up the rules files, custom subagents, MCP servers and CI checks that keep agents working with your architecture, and work alongside your team until they run it themselves. It can start with a fixed-price audit of your codebase.',
    proof: 'I build this way every day, with Claude Code, Cursor, custom subagents and MCP servers, and I have led teams of 6 to 10 engineers.',
    href: '/ai-codebase-audit/',
    linkLabel: 'See how the codebase audit works',
  },
  {
    title: 'AI and voice agents, end to end',
    problem: 'You want an assistant that can actually talk to your customers: in your app, on WhatsApp, or over the phone.',
    offer: 'I build the whole path: LLM orchestration, real-time speech with LiveKit, Deepgram and ElevenLabs, telephony through Twilio and Asterisk, WhatsApp messaging, and the Stripe billing around it.',
    proof: 'Cut Instack AI’s voice agent response time from 2 or 3 seconds to about one, built DataQueue’s conversational AI platform end to end, and shipped three plugins that are live in Claude’s directory.',
  },
  {
    title: 'AI-built MVP to production',
    problem: 'You built your MVP with Lovable, Bolt, v0, Replit or Cursor. It proved the idea, and now it has to hold up with real users, real money and a growing team.',
    offer: 'It starts with a fixed-price audit and a ranked fix list in 48 hours. Then I either harden what you have in days or move it to a production codebase your team owns, and can stay on as your fractional CTO.',
    proof: 'I run Next.js, Supabase and Vercel in production at BidSource and Yalla Bites, and built the Stripe billing and payouts at Instack AI and Yalla Bites.',
    href: '/mvp-to-production/',
    linkLabel: 'See what’s included and pricing',
  },
  {
    title: 'Fractional CTO',
    problem: 'You need senior technical leadership, but not a full-time CTO yet.',
    offer: 'I join your team part-time to own architecture decisions, review code, mentor engineers, and set up an agentic workflow (Claude Code, Cursor, custom subagents) that your team can keep running.',
    proof: 'Led a four-engineer team at Instack AI. At Coretava I led 6 to 10 engineers and split them into frontend and backend units: 50% fewer cross-team blockers and 25% faster sprints.',
  },
  {
    title: 'Platform and DevOps',
    problem: 'Deploys feel risky, the cloud bill keeps growing, or the database struggles under load.',
    offer: 'Architecture reviews and hands-on fixes across Vercel, Supabase, AWS and GCP (GKE): Kubernetes, Terraform, CI/CD, message queues, and moving heavy queries off your main database.',
    proof: 'At Coretava: 3K+ concurrent users on 40% fewer AWS resources, and analytics queries cut from 15 minutes to 30 seconds.',
  },
];

export const PLUGINS = [
  {
    company: 'Yalla Bites',
    title: 'Order dinner from a home chef without leaving Claude',
    body: 'Claude finds dishes nearby, builds the cart and tracks the delivery. It confirms the items and the total first, and the customer pays on a secure Stripe page, so the agent never touches a card.',
    stack: ['Claude plugin', 'MCP', 'Agent skills', 'Stripe'],
    link: { href: 'https://github.com/yalla-bites/claude-plugins', label: 'See the plugin on GitHub' },
  },
  {
    company: 'North Metric',
    title: 'A churn agent that asks before it acts',
    body: 'Claude sees which paying customers are likely to leave and why, then drafts a move for each one. Access is read-only by default, approving a move needs the right role, and every connection has an hourly limit. It also works with ChatGPT, Cursor and VS Code.',
    stack: ['Claude plugin', 'MCP', 'Role-based access', 'Stripe'],
    link: { href: 'https://northmetric.io/integrations/mcp', label: 'Read the North Metric setup guide' },
  },
  {
    company: 'Canaan ERP',
    title: 'Ask your company’s books a question, in Arabic or English',
    body: 'Connects Claude to an accounting, sales and stock system for businesses in Palestine. Its 20 tools cover sales, late payers, cheques and stock, and it can turn a photo of a supplier’s bill into a draft. It can’t issue, pay or delete anything. It also works with ChatGPT.',
    stack: ['Claude plugin', 'MCP', 'Agent skills', 'Arabic and English'],
    link: { href: 'https://canaanhq.app/en/assistants', label: 'Read the Canaan setup guide' },
  },
];

export const RESULTS = [
  {
    company: 'Instack AI',
    title: 'A voice agent that answers in about a second, down from two or three',
    body: 'Led a sustained performance push on a multi-tenant voice agent platform built on LiveKit, Deepgram, ElevenLabs and OpenAI, cutting response latency roughly 3x so calls feel real-time. Also built its Twilio telephony layer and per-number Stripe billing.',
    stack: ['LiveKit', 'Twilio', 'Deepgram', 'ElevenLabs', 'OpenAI', 'AWS ECS', 'Supabase', 'Stripe'],
  },
  {
    company: 'DataQueue',
    title: 'A conversational AI platform for web, WhatsApp and phone',
    body: 'Led full-stack and DevOps for the platform end to end: NestJS services on MongoDB, a Next.js product UI, Stripe subscriptions, WhatsApp messaging, and SIP telephony through LiveKit, Asterisk and Vital PBX, all running on GKE.',
    stack: ['Next.js', 'NestJS', 'MongoDB', 'Redis', 'GKE', 'Terraform', 'LiveKit', 'Asterisk', 'Stripe'],
  },
  {
    company: 'BidSource',
    title: 'Freight quotes in one flow instead of days of spreadsheets',
    body: 'Designed and shipped Opportunities, which lets forwarders combine buy rates, send batch carrier outreach and derive sell rates in one place, backed by a 4-tier lane pricing engine with AI estimates and confidence scores. AI also reads carriers’ emails and PDFs, pulls out the rates, and cites the source text behind each one.',
    stack: ['Next.js', 'Supabase', 'Vercel', 'Python (FastAPI)', 'AWS Lambda', 'Terraform', 'Gemini', 'Langfuse'],
  },
  {
    company: 'Coretava',
    title: 'Analytics queries from 15 minutes to 30 seconds',
    body: 'Moved analytics off the main MongoDB database and onto BigQuery, which also became the base for big-data analysis and machine learning. Complex queries became 30× faster and load on MongoDB dropped by 70%.',
    stack: ['MongoDB', 'BigQuery'],
  },
  {
    company: 'Coretava',
    title: 'Merchant onboarding from four weeks to three days',
    body: 'Built 15+ e-commerce integrations, including VTEX, Magento and WooCommerce, plus public REST APIs for third parties. The addressable market grew 60%.',
    stack: ['REST APIs', 'VTEX', 'Magento', 'WooCommerce'],
  },
];

export const FAQ = [
  {
    question: 'What does an engagement look like?',
    answer: 'Usually one of three shapes: a fixed-scope build, such as an AI agent or a set of integrations; an architecture or infrastructure review with a written plan; or a part-time fractional CTO role. We pick the shape on the first call.',
  },
  {
    question: 'How much does it cost?',
    answer: 'The production audit for AI-built MVPs has a fixed price, listed on its page. Everything else depends on scope: after the intro call I send a short written proposal with either a fixed price or a day rate, so you know the number before any work starts.',
  },
  {
    question: 'Where are you based, and what hours do you work?',
    answer: `I work remotely from Palestine (${PERSONAL_INFO.timezone}). My day overlaps with European working hours and with mornings on the US East Coast.`,
  },
  {
    question: 'Can you work with our existing team?',
    answer: 'Yes. Most of my work happens alongside in-house engineers: pairing, code review, and leaving code and docs your team can own.',
  },
  {
    question: 'How do you use AI tools?',
    answer: 'Heavily, and on purpose. I use them to test ideas in hours, then build for production the same way with more structure: Claude Code, Cursor, custom subagents and MCP servers handle exploration, review and routine code, while I own the architecture and review and test every change before it ships.',
  },
];

export const STACK_SUMMARY = [
  'TypeScript', 'Next.js', 'Node.js', 'NestJS', 'Python (FastAPI)',
  'Supabase', 'PostgreSQL', 'MongoDB', 'Redis',
  'Vercel', 'AWS', 'GCP', 'Kubernetes', 'Terraform',
  'LiveKit', 'Twilio', 'OpenAI', 'Stripe',
];

export const AI_WORKFLOW = [
  'Agentic coding', 'Claude Code', 'Cursor',
  'Custom subagents', 'MCP servers', 'Context engineering',
];
