export interface ArchitectureLayer {
  id: string;
  index: string;
  eyebrow: string;
  title: string;
  headlineEmphasis: string;
  summary: string;
  skills: string[];
  specs: { label: string; value: string }[];
  diagramNodes: { label: string; tag: string }[];
}

export interface ProjectCaseStudy {
  id: string;
  index: string;
  title: string;
  tagline: string;
  category: string;
  liveUrl: string;
  repoUrl?: string;
  heroImage?: string;
  role: string;
  summary: string;
  architectureNote: string;
  highlights: string[];
  stack: string[];
  previewVariant: 'niyaz' | 'borrow' | 'staystronge';
}

export interface SkillItem {
  name: string;
  category: 'Frontend' | 'Backend & APIs' | 'Data & Auth' | 'Cloud & Testing';
  capability: string;
  tier: string;
}

export interface JourneyMilestone {
  id: string;
  period: string;
  role: string;
  organization: string;
  location: string;
  badge: string;
  summary: string;
  bullets: string[];
  tags: string[];
}

export const portfolioData = {
  identity: {
    name: 'Mohamed Faisal S',
    displayFirst: 'MOHAMED',
    displayLast: 'FAISAL S.',
    monogram: 'MF / 07',
    role: 'Full-Stack Developer',
    subRole: 'B.Tech CSE (Applied AI) @ LPU × Kalvium · Former CEO',
    location: 'Tiruchirappalli, Tamil Nadu, India',
    coordinates: '10.7905° N · 78.7047° E',
    availability: 'Open to Full-Stack Roles',
    email: 'faisal.sathiq@gmail.com',
    github: 'https://github.com/mohamedfaisal07',
    linkedin: 'https://www.linkedin.com/in/mohamed-faisal-s-007url/',
    portrait: '/images/faisal-portrait.jpg',
  },

  thesis: {
    eyebrow: '02 / THESIS',
    statement:
      'Three years running Niyaz Opticals as CEO taught me sales, accounting, and accountability. Now I engineer full-stack and Applied AI software built for real-world scale.',
    metrics: [
      {
        index: '01',
        value: '3+ YRS',
        label: 'CEO & Operations',
        detail: 'Sales & accounting at Niyaz Opticals',
      },
      {
        index: '02',
        value: '+15%',
        label: 'Year-One Revenue',
        detail: 'Customer retention & commercial execution',
      },
      {
        index: '03',
        value: 'FULL-STACK',
        label: 'End-to-End Delivery',
        detail: 'React UI to Dockerized CI/CD',
      },
    ],
  },

  architectureLayers: [
    {
      id: 'frontend',
      index: '01',
      eyebrow: 'LAYER 01 · CLIENT & UI',
      title: 'Design Systems &',
      headlineEmphasis: 'Kinetic UI',
      summary:
        'Accessible, component-driven web interfaces built with strict TypeScript, fluid grids, and 60fps scroll motion.',
      skills: ['React', 'Next.js', 'TypeScript', 'JavaScript (ES6+)', 'Tailwind CSS', 'Design Systems'],
      specs: [
        { label: 'Core', value: 'React · Next.js · TypeScript' },
        { label: 'Styling', value: 'Tailwind CSS · Design Tokens' },
        { label: 'Motion', value: 'GSAP · ScrollTrigger · Lenis' },
      ],
      diagramNodes: [
        { label: 'React / Next.js Shell', tag: 'RSC · SSR' },
        { label: 'Tailwind Primitives', tag: 'TOKENS' },
        { label: 'Typed UI State', tag: 'TS 5.X' },
      ],
    },
    {
      id: 'backend',
      index: '02',
      eyebrow: 'LAYER 02 · APIS & SERVICES',
      title: 'Server Runtime &',
      headlineEmphasis: 'Typed APIs',
      summary:
        'Resilient Node.js and Python backends exposing clean REST, GraphQL, and tRPC service contracts.',
      skills: ['Node.js', 'Express', 'NestJS', 'Python', 'FastAPI', 'Django', 'Flask', 'REST / GraphQL / tRPC'],
      specs: [
        { label: 'JS Runtime', value: 'Node.js · Express · NestJS' },
        { label: 'Python', value: 'FastAPI · Django · Flask' },
        { label: 'Contracts', value: 'REST · GraphQL · tRPC' },
      ],
      diagramNodes: [
        { label: 'Typed API Gateway', tag: 'REST / TRPC' },
        { label: 'Node & NestJS Core', tag: 'TS RUNTIME' },
        { label: 'FastAPI AI Services', tag: 'PYTHON' },
      ],
    },
    {
      id: 'data-auth',
      index: '03',
      eyebrow: 'LAYER 03 · DATA & SECURITY',
      title: 'Persistence &',
      headlineEmphasis: 'Zero-Trust Auth',
      summary:
        'Relational SQL, document stores, and Redis caches paired with type-safe ORMs and JWT/OAuth2/RBAC access control.',
      skills: ['PostgreSQL', 'MySQL / SQL', 'MongoDB', 'Redis', 'Supabase / Firebase', 'Prisma / Drizzle', 'JWT / OAuth2 / RBAC'],
      specs: [
        { label: 'SQL & ORM', value: 'PostgreSQL · MySQL · Prisma · Drizzle' },
        { label: 'NoSQL & Cache', value: 'MongoDB · Redis · Supabase · Firebase' },
        { label: 'Identity', value: 'JWT · OAuth2 · RBAC' },
      ],
      diagramNodes: [
        { label: 'Auth & RBAC Guard', tag: 'OAUTH2 · JWT' },
        { label: 'Prisma / Drizzle Layer', tag: 'TYPE-SAFE' },
        { label: 'Postgres · Mongo · Redis', tag: 'STORAGE' },
      ],
    },
    {
      id: 'devops',
      index: '04',
      eyebrow: 'LAYER 04 · CLOUD & QA',
      title: 'Containers, Edge &',
      headlineEmphasis: 'Verification',
      summary:
        'Reproducible Docker/Kubernetes builds, automated E2E and unit tests, and continuous edge deployments.',
      skills: ['Docker', 'Kubernetes', 'Vercel', 'Cloudflare', 'GitHub Actions CI/CD', 'Playwright / Cypress', 'Vitest / Jest'],
      specs: [
        { label: 'Containers', value: 'Docker · Kubernetes' },
        { label: 'Deploy', value: 'Vercel · Cloudflare · GitHub Actions' },
        { label: 'Testing', value: 'Playwright · Cypress · Vitest · Jest' },
      ],
      diagramNodes: [
        { label: 'Playwright & Vitest', tag: 'E2E + UNIT' },
        { label: 'GitHub Actions', tag: 'CI / CD' },
        { label: 'Docker · K8s · Edge', tag: 'VERCEL · CF' },
      ],
    },
  ] as ArchitectureLayer[],

  projects: [
    {
      id: 'niyaz-opticals',
      index: '01 / 03',
      title: 'Niyaz Opticals',
      tagline: 'Eyewear shopping, from discovery to delivery.',
      category: 'Commercial E-Commerce & Store Admin',
      liveUrl: 'https://www.niyazopticals.me/',
      repoUrl: 'https://github.com/mohamedfaisal07/NiyazOpticals.com',
      role: 'Product Architect & Full-Stack Developer',
      summary:
        'Commercial eyewear storefront and operations portal—letting customers compare frames, personalize lenses, pay online, and track fulfillment while staff manage orders and appointments in an admin dashboard.',
      architectureNote:
        'Built with Vite, TypeScript, and React—combining a customer lens configurator, payment checkout, order tracking, and role-gated store admin controls.',
      highlights: [
        'Eyewear collections with side-by-side frame comparison',
        'Personalised prescription lens selection & online checkout',
        'Dedicated admin dashboard for order fulfillment & appointments',
      ],
      stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Admin Portal'],
      previewVariant: 'niyaz',
    },
    {
      id: 'borrow-io',
      index: '02 / 03',
      title: 'borrow.io',
      tagline: 'Who has your stuff? A personal ledger for things and money.',
      category: 'Personal Lending & Settlement Ledger',
      liveUrl: 'https://borrow-io.vercel.app/',
      repoUrl: 'https://github.com/mohamedfaisal07/borrow.io',
      heroImage: '/images/borrow-io-hero.jpg',
      role: 'Creator & Full-Stack Engineer',
      summary:
        'A calm personal ledger tracking lent items and shared expenses between people—featuring private check-in dates kept independent from agreed return dates.',
      architectureNote:
        'Modular JavaScript (83.7%), responsive CSS (14.1%), HTML5, and Google authentication built for fast status scanning across lent items and settlements.',
      highlights: [
        'Tracks lent items (chargers, books) alongside shared money splits',
        'Private check-in reminders separate from agreed return dates',
        'Google OAuth sign-in and frictionless ledger tracking',
      ],
      stack: ['JavaScript', 'HTML5', 'CSS3', 'Google OAuth', 'Vercel'],
      previewVariant: 'borrow',
    },
    {
      id: 'staystronge',
      index: '03 / 03',
      title: 'StayStronge',
      tagline: 'Eat smart. Train hard. Personalized nutrition, training & AI coaching.',
      category: 'AI Fitness & Nutrition Web Platform',
      liveUrl: 'https://staystronge-delta.vercel.app/',
      role: 'Creator & Full-Stack Engineer',
      summary:
        'Personalized fitness and nutrition web app combining a live daily energy and macro tracker, goal-driven weekly meal planning, set-by-set workout volume tracking, and an AI Coach.',
      architectureNote:
        'Engineered around goal-oriented macro computation (kcal, protein, carbs, fat), weekly meal plan generation around budget & ingredients, workout set logging, and Dark/Light theme support.',
      highlights: [
        'Daily energy & macro dashboard tracking kcal, protein, carbs, and fat',
        'Weekly meal plans built around food preferences, ingredients & budget',
        'Strength set logging, weekly training volume tracking & AI Coach',
      ],
      stack: ['React', 'TypeScript', 'AI Coach', 'Macro Engine', 'Vercel'],
      previewVariant: 'staystronge',
    },
  ] as ProjectCaseStudy[],

  blueprints: [
    {
      index: 'BP-01',
      title: 'Type-Safe Monorepos',
      stack: 'Next.js · TypeScript · tRPC · Prisma · PostgreSQL',
      detail: 'Shared schema validation from database migrations to React UI.',
    },
    {
      index: 'BP-02',
      title: 'Applied AI & Python APIs',
      stack: 'Python · FastAPI · Django · Redis · Node.js',
      detail: 'Async inference endpoints paired with Redis caching.',
    },
    {
      index: 'BP-03',
      title: 'Containerized CI/CD',
      stack: 'Docker · Kubernetes · GitHub Actions · Playwright',
      detail: 'Automated browser checks and zero-downtime edge releases.',
    },
  ],

  skillsMatrix: [
    {
      name: 'React & Next.js',
      category: 'Frontend',
      capability: 'App Router, component systems & responsive web interfaces',
      tier: 'CORE UI',
    },
    {
      name: 'TypeScript & ES6+',
      category: 'Frontend',
      capability: 'End-to-end strict typing & modular client architecture',
      tier: 'LANGUAGE',
    },
    {
      name: 'Tailwind CSS & Design Systems',
      category: 'Frontend',
      capability: 'Editorial tokens, responsive grids & accessible UI',
      tier: 'STYLING',
    },
    {
      name: 'Node.js, Express & NestJS',
      category: 'Backend & APIs',
      capability: 'Modular services, controllers & middleware pipelines',
      tier: 'RUNTIME',
    },
    {
      name: 'Python (FastAPI, Django, Flask)',
      category: 'Backend & APIs',
      capability: 'Async OpenAPI backends & Applied AI service integration',
      tier: 'RUNTIME',
    },
    {
      name: 'REST, GraphQL & tRPC',
      category: 'Backend & APIs',
      capability: 'Typed RPC contracts & predictable API schemas',
      tier: 'API LAYER',
    },
    {
      name: 'Auth & Security (JWT, OAuth2, RBAC)',
      category: 'Data & Auth',
      capability: 'Social OAuth flows, session security & role-based permissions',
      tier: 'SECURITY',
    },
    {
      name: 'PostgreSQL, MySQL & SQL',
      category: 'Data & Auth',
      capability: 'Normalized schemas, transactions & indexed queries',
      tier: 'DATABASE',
    },
    {
      name: 'MongoDB, Redis, Supabase & Firebase',
      category: 'Data & Auth',
      capability: 'Document persistence, caching & realtime backends',
      tier: 'DATA & CACHE',
    },
    {
      name: 'Prisma & Drizzle ORM',
      category: 'Data & Auth',
      capability: 'Type-safe query builders & declarative migrations',
      tier: 'ORM',
    },
    {
      name: 'Docker & Kubernetes',
      category: 'Cloud & Testing',
      capability: 'Multi-stage container builds & workload orchestration',
      tier: 'CONTAINERS',
    },
    {
      name: 'Vercel, Cloudflare & GitHub Actions',
      category: 'Cloud & Testing',
      capability: 'Automated CI/CD pipelines & global edge deployments',
      tier: 'DELIVERY',
    },
    {
      name: 'Playwright, Cypress, Vitest & Jest',
      category: 'Cloud & Testing',
      capability: 'E2E browser flows & fast unit/integration suites',
      tier: 'QA',
    },
  ] as SkillItem[],

  journey: [
    {
      id: 'niyaz-ceo',
      period: 'JUL 2022 — SEP 2025',
      role: 'Chief Executive Officer',
      organization: 'Niyaz Opticals',
      location: 'Perambalur, Tamil Nadu · Full-time (3 yrs 3 mos)',
      badge: 'LEADERSHIP',
      summary:
        'Led commercial operations, sales, and accounting—domain ownership that directly shaped the Niyaz Opticals e-commerce platform.',
      bullets: [
        'Managed all aspects of store sales, operations, and financial accounting.',
        'Increased sales by 15% in year one through structured customer retention.',
      ],
      tags: ['Operations', 'Accounting', 'Sales (+15% Y1)'],
    },
    {
      id: 'lpu-kalvium',
      period: 'JUL 2025 — 2029',
      role: 'B.Tech (Hons) CSE — Applied AI',
      organization: 'Lovely Professional University (LPU) · Powered by Kalvium',
      location: 'India · Industry-Integrated Honours Track',
      badge: 'EDUCATION',
      summary:
        'Industry-integrated Computer Science degree in Applied AI powered by Kalvium, uniting front-end engineering craft with intelligent Python & full-stack systems.',
      bullets: [
        'Hands-on software engineering sprints focused on Front-End & full-stack delivery.',
        'Honours specialization in Applied AI, algorithms, and modern web architecture.',
      ],
      tags: ['Applied AI', 'Kalvium Track', 'Front-End & Full-Stack'],
    },
  ] as JourneyMilestone[],
};
