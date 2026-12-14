export const personalInfo = {
  name: 'Thet Naing Oo',
  shortName: 'TNO',
  yearLabel: '2026 Portfolio',
  roleLine:
    'Digital Technology & Innovation Student | Full-Stack Web Developer | KBU Hackathon 2026 Winner',
  headline:
    'Building database-backed web applications and exploring data-driven solutions to real-world problems.',
  intro:
    'Digital Technology & Innovation undergraduate at Kasem Bundit University (Expected 2027) and 1st Place Winner of KBU Hackathon 2026. I build full-stack web applications with React, TypeScript, PHP, Django, and Supabase while strengthening my foundation in Python-based data science.',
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
  // Update to your actual photo filename in public/assets/
  profileImage: './assets/profile-placeholder.svg',
  // Place Thet_Naing_Oo_CV_Education_Focus.pdf inside public/assets/
  cvUrl: './assets/Thet_Naing_Oo_CV.pdf',
};

export const aboutContent = {
  lead: 'I approach technology from two complementary angles: engineering reliable full-stack software and using data to understand the problems behind the systems I build.',
  paragraphs: [
    'As a B.Sc. Digital Technology & Innovation student at Kasem Bundit University (Expected 2027), building on a Diploma in Web Development from KMD Institute (2023), I learn best by shipping real software—from community portals and POS e-commerce platforms to real-time university collaboration apps.',
    'In December 2026, my six-member team (Team Projector X) won 1st Place at KBU Hackathon 2026 by designing, building, and deploying KBYOU—a bilingual Thai/English campus social platform powered by React, TypeScript, Tailwind CSS, and Supabase—in 48 hours and presenting it to a panel of university professors.',
    'Alongside full-stack engineering, completing IBM’s Data Science with Python certificate on Coursera (2026) strengthened my analytical foundation. I am seeking an internship, research opportunity, or entry-level software role where I can apply my academic foundation, contribute to production systems, and keep growing.',
  ],
  highlights: [
    { label: 'Latest Honor', value: '1st · KBU Hack 2026' },
    { label: 'Cumulative GPA', value: '3.62 / 4.00' },
    { label: 'Expected Graduation', value: '2027' },
    { label: 'Focus Areas', value: 'Full-Stack & Data' },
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
    demoUrl: 'https://kbyou.vercel.app',
    repoUrl: 'https://github.com/lwinminsoe/kbyou',
  },
];

export const skillCategories = [
  {
    id: 'frontend',
    title: 'Front End',
    text: 'HTML, CSS, Bootstrap, Tailwind CSS, React JS, TypeScript',
    items: ['HTML', 'CSS', 'Bootstrap', 'Tailwind CSS', 'React JS', 'TypeScript'],
  },
  {
    id: 'backend',
    title: 'Backend',
    text: 'Python, PHP, Django, Laravel, Flask, Oracle, MongoDB, MySQL, PostgreSQL, Supabase',
    items: [
      'Python',
      'PHP',
      'Django',
      'Laravel',
      'Flask',
      'Oracle',
      'MongoDB',
      'MySQL',
      'PostgreSQL',
      'Supabase',
    ],
  },
  {
    id: 'backend-api',
    title: 'API Development',
    text: 'RESTful API Development, API Integration, Microservices Architecture',
    items: ['RESTful API Development', 'API Integration', 'Microservices Architecture'],
  },
  {
    id: 'cloud-devops',
    title: 'Cloud & DevOps',
    text: 'Docker & Containerization, Cloud-Native Application Concepts, Software Architecture',
    items: [
      'Docker & Containerization',
      'Cloud-Native Application Concepts',
      'Software Architecture',
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    text: 'Git, GitHub, VS Code, Vercel, Namecheap, Telegram bot notifications',
    items: ['Git', 'GitHub', 'VS Code', 'Vercel', 'Namecheap', 'Telegram bot notifications'],
  },
  {
    id: 'soft-skills',
    title: 'Soft Skills',
    text: 'Problem Solving, Organizational, Communication',
    items: ['Problem Solving', 'Organizational', 'Communication'],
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
      'I build responsive websites, bilingual applications, and interactive user interfaces with a focus on usability, speed, and clean design.',
    deliverables: [
      'Responsive multi-device & bilingual (TH/EN) interfaces',
      'Type-safe React & TypeScript single-page applications',
      'Clean component-based frontend architecture',
      'Modern editorial, community, and service websites',
    ],
    technologies: ['React JS', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Bootstrap', 'HTML5 & CSS3'],
    relatedProjects: [
      { title: 'KBYOU', href: '#projects' },
      { title: 'Student Connect', href: '#projects' },
      { title: 'Vanta Tech', href: '#projects' },
      { title: 'Afaaf Store', href: '#projects' },
    ],
    accent: 'light',
  },
  {
    id: 'backend-systems',
    number: '02',
    title: 'Backend Development & Application Systems',
    eyebrow: 'Server Logic, Auth & Realtime Data',
    summary:
      'I develop functional systems behind websites—covering business logic, authentication, Row Level Security, relational & NoSQL databases, and API integrations.',
    deliverables: [
      'Database-driven web apps & real-time group chat systems',
      'Authentication, role-based access & Row Level Security (RLS)',
      'E-commerce checkout, product variants & inventory management',
      'RESTful API integrations & Telegram bot order workflows',
    ],
    technologies: ['PHP', 'Python', 'Django', 'Laravel', 'Flask', 'Supabase', 'PostgreSQL', 'MySQL', 'MongoDB'],
    relatedProjects: [
      { title: 'KBYOU', href: '#projects' },
      { title: 'Student Connect', href: '#projects' },
      { title: 'Afaaf Store', href: '#projects' },
      { title: "Myanmar Da'wah Center", href: '#projects' },
    ],
    accent: 'light',
  },
  {
    id: 'data-analysis',
    number: '03',
    title: 'Data Analysis & Data Science',
    eyebrow: 'Analytical Foundation · IBM Coursera (2026)',
    summary:
      'I am interested in understanding data, identifying patterns, extracting meaningful insights, and using analytical approaches to support decision-making. I completed IBM’s Data Science with Python coursework through Coursera.',
    deliverables: [
      'Data analysis fundamentals',
      'Data exploration & interpretation',
      'Data visualization fundamentals',
      'Data-driven problem-solving',
    ],
    technologies: [
      'Python',
      'Data Analysis Fundamentals',
      'Data Exploration',
      'Data Visualization Fundamentals',
    ],
    relatedProjects: [],
    note: 'Developing foundational analytical skills through university coursework and IBM’s Data Science with Python program.',
    accent: 'navy',
  },
  {
    id: 'workflow-tools',
    number: '04',
    title: 'Development Workflow, Deployment & Tools',
    eyebrow: 'Build, Ship & Maintain',
    summary:
      'I manage projects from local development to live production—handling version control, cloud & cPanel hosting, domain setup, and rapid hackathon delivery.',
    deliverables: [
      'Live cloud & web deployments on Vercel and Namecheap',
      'Domain, DNS, SSL, and production database configuration',
      'Git & GitHub team collaboration (6-member hackathon workflow)',
      'Local server testing, debugging, and troubleshooting',
    ],
    technologies: [
      'Vercel',
      'Namecheap / cPanel',
      'Git & GitHub',
      'Docker Concepts',
      'VS Code',
      'Telegram Bot Webhooks',
    ],
    relatedProjects: [
      { title: 'KBYOU', href: '#projects' },
      { title: 'Afaaf Store', href: '#projects' },
      { title: "Myanmar Da'wah Center", href: '#projects' },
      { title: 'Vanta Tech', href: '#projects' },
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
      'Co-developed with a six-member team in a 48-hour university hackathon and awarded 1st Place by a panel of Kasem Bundit University professors. KBYOU helps students discover campus activities, find buddies with shared interests, and join organizer-approved group chats in Thai and English.',
    features: [
      'Bilingual Thai / English campus interface',
      'Activity discovery & interest-based buddy matching',
      'Organizer-approved real-time group chats',
      'Supabase Auth, Realtime & Row Level Security (RLS)',
      'Live production deployment on Vercel',
    ],
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Supabase', 'PostgreSQL', 'Vercel'],
    liveUrl: 'https://kbyou.vercel.app',
    githubUrl: 'https://github.com/lwinminsoe/kbyou',
    eventUrl: 'https://hackathon.kbu.ac.th',
    eventLabel: 'KBU Hackathon',
    image: null,
    visualType: 'kbyou',
    layout: 'featured',
  },
  {
    id: 'student-connect',
    number: '02',
    title: 'Student Connect',
    category: 'University Collaboration Platform',
    context: 'Full-Stack Web Application · KBU',
    overview:
      'A web-based collaboration platform for Kasem Bundit University students to discover projects, match with teammates across experience levels, and work together inside private team workspaces.',
    features: [
      'Filtered project discovery & system-based team matching',
      'Role-based authentication & member approval',
      'Private team workspace with group chat',
      'Task management & team file sharing',
      'Multi-language support (English, Thai, Simplified Chinese)',
    ],
    tech: ['React', 'Vite', 'Python', 'Django', 'Django REST Framework'],
    liveUrl: null,
    githubUrl: null,
    image: null,
    visualType: 'student-connect',
    layout: 'split-left',
  },
  {
    id: 'afaaf-store',
    number: '03',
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
    layout: 'split-right',
  },
  {
    id: 'myanmar-dawah',
    number: '04',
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
    layout: 'wide',
  },
  {
    id: 'vanta-tech',
    number: '05',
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
    number: '06',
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
    githubUrl: null,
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
    name: 'Machine Learning',
    area: 'Emerging',
    description: 'Building foundational understanding of predictive modeling and data-driven learning systems.',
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