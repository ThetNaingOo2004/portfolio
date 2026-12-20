export const personalInfo = {
  name: 'Thet Naing Oo',
  shortName: 'TNO',
  yearLabel: '2026 Portfolio',
  roleLine:
    'Full-Stack Developer (React, TypeScript, Python, FastAPI, Django) | Applied AI & Data | KBU Hackathon 2026 Winner',
  headline:
    'Building database-backed web applications, containerized APIs, and applied AI systems for real-world problems.',
  intro:
    'Digital Technology & Innovation undergraduate at Kasem Bundit University (Expected 2027 · GPA 3.62 / 4.00) and 1st Place Winner of KBU Hackathon 2026. I build full-stack web applications with React, TypeScript, FastAPI, Django, PostgreSQL, Redis, Supabase, and Docker while exploring hybrid RAG systems and Python-based data science.',
  location: 'Bangkok, Thailand',
  university: 'Kasem Bundit University, Thailand',
  degree: 'Bachelor of Science in Digital Technology & Innovation',
  gpa: '3.62 / 4.00',
  academicLevel: 'Third Year Undergraduate',
  expectedGraduation: 'Expected 2027',
  phone: '+66 94 358 3461',
  email: 'thetnaingoo1224@gmail.com',
  emailIsPlaceholder: false,
  github: 'https://github.com/ThetNaingOo2004',
  githubHandle: 'ThetNaingOo2004',
  linkedin: 'https://www.linkedin.com/in/thet-naing-oo-7393ba28a',
  linkedinHandle: 'thet-naing-oo',
  awardHighlight: {
    label: '1st Place Winner · KBU Hackathon 2026 (KBYOU)',
    href: '#projects',
  },
  profileImage: './assets/profile.jpg',
  cvUrl: './assets/Thet_Naing_Oo_CV.pdf',
};

export const aboutContent = {
  lead: 'I approach technology from two complementary angles: engineering reliable full-stack software and using data and applied AI to solve the problems behind the systems I build.',
  paragraphs: [
    'As a B.Sc. Digital Technology & Innovation student at Kasem Bundit University (Expected 2027), building on a Diploma in Web Development from KMD Institute (2023), I learn best by shipping real software—from containerized FastAPI and Redis services and hybrid RAG support bots to live e-commerce stores and real-time campus apps.',
    'In December 2026, my six-member team (Team Projector X) won 1st Place at KBU Hackathon 2026 by designing, building, and deploying KBYOU—a bilingual Thai/English campus social platform powered by React, TypeScript, Tailwind CSS, and Supabase RLS—in 48 hours and presenting it to a panel of university professors.',
    'Alongside full-stack engineering, completing IBM’s Data Science with Python certificate on Coursera (2026) strengthened my analytical foundation. I am seeking an internship, research opportunity, or entry-level software role where I can apply my academic foundation, contribute to production systems, and keep growing.',
  ],
  highlights: [
    { label: 'Latest Honor', value: '1st · KBU Hack 2026' },
    { label: 'Cumulative GPA', value: '3.62 / 4.00' },
    { label: 'Expected Graduation', value: '2027' },
    { label: 'Focus Areas', value: 'Full-Stack, AI & Data' },
  ],
};

export const awardsList = [
  {
    id: 'kbu-hackathon-2026',
    rank: '1st Place Winner',
    title: 'KBU Hackathon 2026',
    organization: 'Kasem Bundit University · Bangkok, Thailand',
    date: 'Dec 2026',
    team: 'Team Projector X',
    project: 'KBYOU',
    summary:
      'Won 1st Place among competing university teams with KBYOU, a bilingual (Thai/English) campus social platform built in a two-day hackathon and presented to a panel of university professors.',
    eventUrl: 'https://hackathon.kbu.ac.th',
    demoUrl: 'https://kbyou-lovat.vercel.app',
    repoUrl: 'https://github.com/ThetNaingOo2004/KBYou',
  },
];

export const skillCategories = [
  {
    id: 'frontend',
    title: 'Front End',
    text: 'React 19, TypeScript, JavaScript, Vite, Tailwind CSS, Bootstrap, HTML5, CSS3',
    items: ['React 19', 'TypeScript', 'JavaScript', 'Vite', 'Tailwind CSS', 'Bootstrap', 'HTML5', 'CSS3'],
  },
  {
    id: 'backend',
    title: 'Backend & Databases',
    text: 'Python, FastAPI, Django 5, DRF, PHP, Laravel, Flask, SQLAlchemy, Alembic, PostgreSQL, Redis, Supabase, MySQL, MongoDB, SQLite',
    items: [
      'Python',
      'FastAPI',
      'Django 5',
      'DRF',
      'PHP',
      'Laravel',
      'Flask',
      'SQLAlchemy',
      'Alembic',
      'PostgreSQL',
      'Redis',
      'Supabase',
      'MySQL',
      'MongoDB',
      'SQLite',
    ],
  },
  {
    id: 'ai-data',
    title: 'Applied AI & Data',
    text: 'Hybrid RAG (BM25+ & ChromaDB), Weighted RRF, Gemini / OpenAI / Ollama APIs, Python Data Analysis',
    items: [
      'Hybrid RAG Pipelines',
      'BM25+',
      'ChromaDB',
      'Gemini / OpenAI / Ollama',
      'Python Data Analysis',
    ],
  },
  {
    id: 'backend-api',
    title: 'API & Architecture',
    text: 'RESTful APIs, Row Level Security (RLS), JWT Auth, ORM Optimization, State Machine Validation',
    items: [
      'RESTful APIs',
      'PostgreSQL RLS',
      'JWT Auth',
      'ORM Optimization',
      'Redis Caching',
    ],
  },
  {
    id: 'cloud-devops',
    title: 'DevOps, Testing & Deploy',
    text: 'Docker, Docker Compose, Nginx, Pytest, Vitest, Postman, Vercel, Namecheap / cPanel',
    items: [
      'Docker',
      'Docker Compose',
      'Nginx',
      'Pytest',
      'Vitest',
      'Postman',
      'Vercel',
      'Namecheap / cPanel',
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    text: 'Git, GitHub, VS Code, Telegram Bot API, Swagger / OpenAPI',
    items: ['Git', 'GitHub', 'VS Code', 'Telegram Bot API', 'Swagger / OpenAPI'],
  },
  {
    id: 'soft-skills',
    title: 'Soft Skills',
    text: 'Problem Solving, Systems Thinking, Communication, Rapid Prototyping',
    items: ['Problem Solving', 'Systems Thinking', 'Communication', 'Rapid Prototyping'],
  },
  {
    id: 'languages-spoken',
    title: 'Languages',
    text: 'Native in Burmese; fluent in English, Urdu and Rohingya; basic proficiency in Arabic and Thai',
    items: [
      'Burmese (Native)',
      'English (Fluent)',
      'Urdu (Fluent)',
      'Rohingya (Fluent)',
      'Arabic (Basic)',
      'Thai (Basic)',
    ],
  },
];

export const capabilities = [
  {
    id: 'web-development',
    number: '01',
    title: 'Web Development & Digital Experiences',
    eyebrow: 'Frontend & Interface Engineering',
    summary:
      'I build responsive dashboards, bilingual applications, and interactive user interfaces with a focus on usability, speed, and clean architecture.',
    deliverables: [
      'Responsive multi-device & multilingual (EN/TH/ZH) interfaces',
      'Type-safe React 19 & TypeScript single-page applications',
      'Clean component-based frontend architecture with Tailwind CSS',
      'Modern editorial, community, and service websites',
    ],
    technologies: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'Bootstrap', 'HTML5 & CSS3'],
    relatedProjects: [
      { title: 'KBYOU', href: '#projects' },
      { title: 'ParcelTrack', href: '#projects' },
      { title: 'Student Connect', href: '#projects' },
      { title: 'Vanta Tech', href: '#projects' },
    ],
    accent: 'light',
  },
  {
    id: 'backend-systems',
    number: '02',
    title: 'Backend APIs, Caching & Security',
    eyebrow: 'FastAPI, Django, PostgreSQL & Redis',
    summary:
      'I design dependable backend systems—covering validated REST APIs, atomic transactions, Row Level Security, Redis caching, ORM optimization, and automated tests.',
    deliverables: [
      'RESTful APIs with FastAPI (Swagger) & Django REST Framework',
      'Authentication, role-based access & PostgreSQL Row Level Security (RLS)',
      'Redis read caching with automatic write invalidation & Alembic migrations',
      'N+1 ORM optimization & Postman / Pytest verification suites',
    ],
    technologies: ['Python', 'FastAPI', 'Django 5', 'PostgreSQL', 'Redis', 'Supabase', 'SQLAlchemy', 'PHP', 'MySQL'],
    relatedProjects: [
      { title: 'KBYOU', href: '#projects' },
      { title: 'ParcelTrack', href: '#projects' },
      { title: 'EventHub API', href: '#projects' },
      { title: 'Student Connect', href: '#projects' },
    ],
    accent: 'light',
  },
  {
    id: 'data-analysis',
    number: '03',
    title: 'Applied AI, RAG & Data Science',
    eyebrow: 'SupportPulse RAG · IBM Coursera (2026)',
    summary:
      'I build practical Retrieval-Augmented Generation workflows combining lexical and vector search, alongside a growing analytical foundation from IBM’s Data Science with Python program.',
    deliverables: [
      'Hybrid BM25+ & ChromaDB retrieval with Weighted Reciprocal Rank Fusion',
      'Multi-format document ingestion & grounded citation generation',
      'Two-way Telegram Bot human-in-the-loop ticket escalation',
      'Data exploration, visualization & Python analytical workflows',
    ],
    technologies: [
      'Python',
      'ChromaDB',
      'BM25+',
      'Gemini / OpenAI / Ollama',
      'Data Analysis',
      'Visualization',
    ],
    relatedProjects: [{ title: 'SupportPulse RAG', href: '#projects' }],
    note: 'Combining hands-on RAG system engineering with university coursework and IBM’s Data Science with Python certificate.',
    accent: 'navy',
  },
  {
    id: 'workflow-tools',
    number: '04',
    title: 'Containerization, Testing & Deployment',
    eyebrow: 'Build, Test & Ship',
    summary:
      'I manage projects from local containers to live production—handling Docker Compose, Nginx reverse proxying, automated testing, CI/CD, and cloud deployments.',
    deliverables: [
      'Multi-service Docker Compose stacks (React, Nginx, FastAPI, Postgres, Redis)',
      'Automated test suites using Pytest, HTTPX, Vitest & Postman',
      'Production deployments on Vercel, GitHub Pages & Namecheap / cPanel',
      'Git & GitHub collaborative workflows and rapid hackathon delivery',
    ],
    technologies: [
      'Docker Compose',
      'Nginx',
      'Pytest',
      'Vitest',
      'Postman',
      'Vercel',
      'Git & GitHub',
      'Telegram Bot API',
    ],
    relatedProjects: [
      { title: 'ParcelTrack', href: '#projects' },
      { title: 'KBYOU', href: '#projects' },
      { title: 'Afaaf Store', href: '#projects' },
      { title: "Myanmar Da'wah Center", href: '#projects' },
    ],
    accent: 'light',
  },
];

export const projects = [
  {
    id: 'kbyou',
    number: '01',
    title: 'KBYOU',
    badge: '1st Place · KBU Hackathon 2026',
    category: 'Bilingual Campus Social Platform',
    context: 'Team Projector X · Dec 2026',
    overview:
      'Co-developed with a six-member team in a 48-hour university hackathon and awarded 1st Place by a panel of Kasem Bundit University professors. KBYOU helps students discover campus activities, register with atomic capacity locks, match voluntarily with compatible buddies, and join registered-only group chats in Thai and English.',
    features: [
      'Bilingual Thai / English campus interface',
      'Atomic capacity locks (FOR UPDATE) on joins',
      'Privacy-safe buddy matching & mutual accept',
      'Registered-only activity group chat',
      '8 SQL migrations & strict RLS across 12 tables',
      'Vitest unit tests + live Vercel deployment',
    ],
    tech: ['React 19', 'TypeScript', 'Tailwind v4', 'Supabase', 'PostgreSQL', 'Vitest'],
    liveUrl: 'https://kbyou-lovat.vercel.app',
    githubUrl: 'https://github.com/ThetNaingOo2004/KBYou',
    eventUrl: 'https://hackathon.kbu.ac.th',
    eventLabel: 'KBU Hackathon',
    image: null,
    visualType: 'kbyou',
    layout: 'featured',
  },
  {
    id: 'parceltrack',
    number: '02',
    title: 'ParcelTrack',
    category: 'Full-Stack Logistics Tracker',
    context: 'Dec 2026 · Dockerized Full-Stack',
    overview:
      'A containerized parcel management and delivery tracking system featuring validated status state transitions, persistent PostgreSQL 17 storage with Alembic migrations, Redis 7 caching with automatic invalidation on writes, and a responsive React 19 dashboard served through Nginx.',
    features: [
      'Validated delivery status state transitions',
      'Redis caching & automatic write invalidation',
      'Pagination, status filtering & duplicate checks',
      'Alembic migrations & SQLAlchemy ORM',
      'Swagger / OpenAPI interactive API docs',
      'Docker Compose + Pytest / HTTPX test suite',
    ],
    tech: ['React 19', 'TypeScript', 'FastAPI', 'PostgreSQL 17', 'Redis 7', 'Docker', 'Pytest'],
    liveUrl: null,
    githubUrl: 'https://github.com/ThetNaingOo2004/parceltrack',
    image: null,
    visualType: 'parceltrack',
    layout: 'split-left',
  },
  {
    id: 'supportpulse-rag',
    number: '03',
    title: 'SupportPulse RAG',
    category: 'Applied AI · Customer Support RAG',
    context: 'Dec 2026 · Hybrid Retrieval + Telegram Bot',
    overview:
      'A customer support Retrieval-Augmented Generation system uniting exact error-code search (BM25+) with dense semantic retrieval (ChromaDB) via Weighted Reciprocal Rank Fusion. Includes pluggable Gemini/OpenAI/Ollama providers, a zero-key offline fallback mode, two-way Telegram Bot human escalation, and a FastAPI admin & playground console.',
    features: [
      'Hybrid BM25+ & ChromaDB Weighted RRF retrieval',
      'Multi-format ingestion (.md, .pdf, .json, .csv)',
      'Gemini, OpenAI, Ollama & offline fallback',
      'Two-way Telegram Bot human ticket escalation',
      'Built-in FastAPI live playground & analytics',
      'Pytest unit & integration test coverage',
    ],
    tech: ['Python', 'FastAPI', 'ChromaDB', 'BM25+', 'Telegram Bot', 'SQLite', 'Pytest'],
    liveUrl: null,
    githubUrl: 'https://github.com/ThetNaingOo2004/RAG-testing-',
    image: null,
    visualType: 'rag',
    layout: 'split-right',
  },
  {
    id: 'student-connect',
    number: '04',
    title: 'Student Connect',
    category: 'University Collaboration Platform',
    context: 'Full-Stack Stages 1–6 · KBU',
    overview:
      'A web-based collaboration platform for Kasem Bundit University students to discover projects, match with teammates via an explainable matching engine, collaborate inside member-gated team workspaces, receive automated notifications, and manage accounts through an Admin Dashboard.',
    features: [
      'Filtered project discovery & explainable matching',
      'JWT auth & transactional accept/reject locking',
      'Private team workspace (chat, tasks & files)',
      'Auto-triggered notifications & Admin Panel',
      'Multi-language support (EN, TH, Simplified ZH)',
    ],
    tech: ['React', 'Vite', 'Python', 'Django', 'Django REST Framework', 'JWT'],
    liveUrl: null,
    githubUrl: 'https://github.com/ThetNaingOo2004/student-connect',
    image: null,
    visualType: 'student-connect',
    layout: 'wide',
  },
  {
    id: 'eventhub-api',
    number: '05',
    title: 'EventHub API',
    category: 'RESTful Backend & ORM Optimization',
    context: 'Dec 2026 · Django 5 + DRF',
    overview:
      'RESTful backend API for tech conference and webinar management built with Django 5 and Django REST Framework. Emphasizes email-based custom authentication, indexed schema design, N+1 query elimination via select_related/prefetch_related, advanced Q/F ORM queries, and a verified Postman test collection.',
    features: [
      'Custom email-based AbstractUser authentication',
      'Indexed schema for fast event & user lookups',
      'N+1 query elimination (select/prefetch_related)',
      'Q objects & F expressions capacity endpoints',
      'Filtering, search, ordering & Postman suite',
    ],
    tech: ['Python', 'Django 5', 'DRF', 'django-filter', 'SQLite', 'Postman'],
    liveUrl: null,
    githubUrl: 'https://github.com/ThetNaingOo2004/event_hub',
    image: null,
    visualType: 'eventhub',
    layout: 'featured',
  },
  {
    id: 'afaaf-store',
    number: '06',
    title: 'Afaaf Store',
    category: 'E-Commerce & POS System',
    context: 'Jun 2026 – Oct 2026 · Deployed on Namecheap',
    overview:
      'Designed and delivered a full e-commerce and point-of-sale (POS) platform for modest fashion products, unifying product variants, storefront checkout, Telegram bot ordering, and automated order notifications end-to-end.',
    features: [
      'Product & inventory management with variants',
      'Full online checkout & POS workflow',
      'Telegram bot ordering & automated alerts',
      'Self-managed Namecheap production deployment',
    ],
    tech: ['PHP', 'MySQL', 'JavaScript', 'Tailwind CSS'],
    liveUrl: 'https://afaaf.store',
    githubUrl: null,
    image: null,
    visualType: 'afaaf',
    layout: 'featured',
  },
  {
    id: 'myanmar-dawah',
    number: '07',
    title: "Myanmar Da'wah Center",
    category: 'Community Web Platform',
    context: 'Nov 2024 – Feb 2025 · Live Production',
    overview:
      'A community-focused Islamic platform built to provide structured educational resources and facilitate meaningful community engagement across event listings, Q&A, and subscriber updates.',
    features: [
      'Islamic events listing & scheduling',
      'Community Q&A portal',
      'Subscriber notifications',
      'Organized community resources',
    ],
    tech: ['PHP', 'MySQL', 'JavaScript', 'HTML', 'CSS', 'Bootstrap'],
    liveUrl: 'https://myanmardawah.com',
    githubUrl: null,
    image: null,
    visualType: 'dawah',
    layout: 'featured',
  },
  {
    id: 'vanta-tech',
    number: '08',
    title: 'Vanta Tech',
    category: 'Web & Teaching Services',
    context: 'Jul 2026 – Oct 2026 · Live Website',
    overview:
      'A responsive marketing website for digital web and teaching services, translating business requirements into a clean, modern React and Tailwind CSS interface.',
    features: [
      'Responsive marketing & services presentation',
      'Educational offerings showcase',
      'Component-based React & Tailwind UI',
    ],
    tech: ['React JS', 'HTML', 'CSS', 'Tailwind CSS'],
    liveUrl: 'https://vantatech.site',
    githubUrl: null,
    image: null,
    visualType: 'vanta',
    layout: 'featured',
  },
  {
    id: 'expense-tracker',
    number: '09',
    title: 'Expense Tracker',
    category: 'Personal Finance Application',
    context: 'Full-Stack Web Application',
    overview:
      'A personal finance management application built to record, filter, and audit income and expenses with secure user accounts and exportable financial statements.',
    features: [
      'Income and expense tracking',
      'User authentication',
      'Transaction management',
      'Multi-criteria filtering',
      'PDF export',
    ],
    tech: ['PHP', 'MySQL', 'Tailwind CSS'],
    liveUrl: null,
    githubUrl: null,
    image: null,
    visualType: 'expense',
    layout: 'featured',
  },
];

export const academicProjects = [
  {
    id: 'se-coursework',
    course: 'Software Engineering',
    format: 'Documentation & System Design',
    status: 'In Progress',
    summary:
      'Formal software engineering documentation covering requirements analysis, system architecture, and structured design specifications.',
    deliverables: ['SRS Documentation', 'System Diagrams', 'Architecture Planning'],
    githubUrl: null,
  },
  {
    id: 'special-topic-app-dev',
    course: 'Special Topic in Application Development',
    format: 'Practical Implementation',
    status: 'In Progress',
    summary:
      'Hands-on application development project focused on practical software engineering, feature implementation, and clean architecture.',
    deliverables: ['Application Build', 'Feature Implementation', 'Testing'],
    githubUrl: 'https://github.com/ThetNaingOo2004/dti412-lab05_internship-system',
  },
  {
    id: 'dti-innovation-project',
    course: 'Digital Technology Innovation Project',
    format: 'Research Paper + Practical Build',
    status: 'In Progress',
    summary:
      'Combined academic research and practical software development project exploring technology-driven solutions.',
    deliverables: ['Research Paper', 'Working Prototype', 'Technical Evaluation'],
    githubUrl: null,
  },
  {
    id: 'dsa-coursework',
    course: 'Data Structures & Algorithms',
    format: 'Practical Implementation',
    status: 'In Progress',
    summary:
      'Practical coursework focused on implementing core data structures, analyzing time and space complexity, and solving algorithmic problems.',
    deliverables: ['Data Structures', 'Algorithmic Problem-Solving', 'Complexity Analysis'],
    githubUrl: null,
  },
];

export const educationList = [
  {
    institution: 'Kasem Bundit University',
    location: 'Bangkok, Thailand',
    credential: 'Bachelor of Science in Digital Technology and Innovation',
    period: 'Expected 2027',
    status: 'Undergraduate',
    metric: 'GPA: 3.62 / 4.00',
    details:
      'Coursework focused on software development, web technologies, databases, algorithms, and analytical problem-solving. 1st Place Winner of KBU Hackathon 2026.',
  },
  {
    institution: 'KMD Institute',
    location: 'Yangon, Myanmar',
    credential: 'Diploma in Web Development',
    period: 'Jan 2023 – Oct 2023',
    status: 'Completed',
    metric: null,
    details:
      'Foundational training in full-stack web design, database-backed development, and practical project delivery.',
  },
];

export const certificationsList = [
  {
    title: 'IBM Data Science with Python Certificate',
    issuer: 'Coursera',
    year: '2026',
    highlight: true,
    note: 'Strengthened practical foundation in Python, data analysis workflows, exploratory interpretation, and data-oriented problem-solving.',
  },
  {
    title: 'Intermediate English',
    issuer: 'The SPACE Language School',
    year: '2024',
    highlight: false,
    note: 'Structured academic and professional English communication training.',
  },
];

export const researchInterests = [
  {
    name: 'Retrieval-Augmented Generation (RAG)',
    area: 'Emerging',
    description: 'Combining BM25+ lexical search and dense vector retrieval for grounded, verifiable AI assistants.',
  },
  {
    name: 'Data Analysis',
    area: 'Analytical',
    description: 'Structuring, cleaning, and interpreting datasets to uncover clear, actionable patterns.',
  },
  {
    name: 'Data Visualization',
    area: 'Analytical',
    description: 'Communicating quantitative findings clearly through thoughtful visual representation.',
  },
  {
    name: 'Data Science',
    area: 'Analytical',
    description: 'Combining statistical reasoning with computational tools to investigate real-world questions.',
  },
  {
    name: 'Python for Data Analysis',
    area: 'Technical',
    description: 'Using Python workflows for exploratory analysis, scripting, and reproducible notebooks.',
  },
  {
    name: 'Artificial Intelligence',
    area: 'Emerging',
    description: 'Exploring intelligent systems and how AI methods can augment human decision-making.',
  },
  {
    name: 'Software Engineering',
    area: 'Engineering',
    description: 'Designing maintainable architectures, clean interfaces, and dependable backend logic.',
  },
  {
    name: 'Web Application Development',
    area: 'Engineering',
    description: 'Creating accessible, responsive, database-driven web platforms from concept to deployment.',
  },
  {
    name: 'Technology for Community Impact',
    area: 'Purpose',
    description: 'Applying software and analytical tools to educational and community-centered initiatives.',
  },
];

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Capabilities', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Interests', href: '#interests' },
  { label: 'Contact', href: '#contact' },
];
