import type {
  NavItem,
  Project,
  SkillCategory,
  EngineeringPillar,
  AchievementItem,
  EducationItem,
} from '../types';

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', shortcut: '1' },
  { id: 'about', label: 'About', shortcut: '2' },
  { id: 'skills', label: 'Skills', shortcut: '3' },
  { id: 'projects', label: 'Projects', shortcut: '4' },
  { id: 'engineering', label: 'Engineering', shortcut: '5' },
  { id: 'achievements', label: 'Achievements', shortcut: '6' },
  { id: 'education', label: 'Education', shortcut: '7' },
  { id: 'contact', label: 'Contact', shortcut: '8' },
];

export const HERO_DATA = {
  name: 'Arjun Balaji S',
  title: 'Aspiring Software Development Engineer | Full Stack Developer',
  introduction:
    'I am a third-year M.Sc. Software Systems student at Coimbatore Institute of Technology (CIT), passionate about software engineering, problem-solving, and building efficient, reliable, and meaningful applications.',
  subIntroduction:
    'I enjoy developing full-stack applications, designing interactive user experiences, and solving technical challenges through programming.',
  location: 'Coimbatore, Tamil Nadu, India',
  institution: 'Coimbatore Institute of Technology (CIT)',
  program: 'M.Sc. Software Systems (3rd Year)',
  phone: '+91 9789645766',
  email: 'sbalajiarjun@gmail.com',
  github: 'https://github.com/Arjunbalaji123',
  linkedin: 'https://www.linkedin.com/in/arjun-balaji-s-288b9331b/',
  status: 'Open to SDE / Full-Stack Roles & Internships',
};

export const ABOUT_DATA = {
  headline: 'Engineering reliable full-stack systems with structured architecture and clear problem-solving.',
  paragraphs: [
    'As a third-year M.Sc. Software Systems student at Coimbatore Institute of Technology (CIT), my academic and project work focuses on bridging backend reliability with responsive frontend interfaces.',
    'From relational database design in PostgreSQL and MySQL to JWT-secured REST APIs with Node.js and Express.js, and interactive client applications in React and Angular, I approach every project with clean architecture, input validation, and maintainability in mind.',
  ],
  focusAreas: [
    {
      label: 'Target Roles',
      value: 'SDE · Full Stack · Frontend · Backend · Internships',
    },
    {
      label: 'Core Foundation',
      value: 'Data Structures, Algorithms, OOP & Relational Databases',
    },
    {
      label: 'Primary Stack',
      value: 'React, Angular, TypeScript, Node.js, Express.js, PostgreSQL',
    },
    {
      label: 'Current Academic Standing',
      value: 'M.Sc. Software Systems at CIT (CGPA: 7.93)',
    },
  ],
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    subtitle: 'Core languages for algorithms, systems, and web engineering',
    items: [
      { name: 'Python', context: 'Scripting & algorithmic problem-solving' },
      { name: 'Java', context: 'Object-oriented design & core programming' },
      { name: 'C', context: 'Memory fundamentals & procedural systems' },
      { name: 'C++', context: 'Data Structures, Algorithms & OOP' },
      { name: 'JavaScript', context: 'Interactive browser & server logic' },
      { name: 'TypeScript', context: 'Type-safe frontend & application models' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    subtitle: 'Responsive component architectures and interactive interfaces',
    items: [
      { name: 'HTML', context: 'Semantic, accessible document structure' },
      { name: 'CSS', context: 'Responsive layouts, grid & visual systems' },
      { name: 'React', context: 'Component-driven UI & state management' },
      { name: 'Angular', context: 'Modular SPAs, Signals, Router & Forms' },
      { name: 'Bootstrap', context: 'Rapid responsive UI & grid styling' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    subtitle: 'Server-side business logic, authentication, and API endpoints',
    items: [
      { name: 'Node.js', context: 'Asynchronous JavaScript server runtime' },
      { name: 'Express.js', context: 'Routing, middleware & API orchestration' },
      { name: 'REST APIs', context: 'Structured CRUD endpoints & status handling' },
    ],
  },
  {
    id: 'databases',
    title: 'Database Management',
    subtitle: 'Relational schema design, querying, and persistence',
    items: [
      { name: 'MySQL', context: 'Relational modeling & structured queries' },
      { name: 'PostgreSQL', context: 'Normalized schemas & backend persistence' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools and Platforms',
    subtitle: 'Version control, collaboration, and containerization',
    items: [
      { name: 'Git', context: 'Local commits, branching & history workflows' },
      { name: 'GitHub', context: 'Version control, pull requests & code hosting' },
      { name: 'Docker', context: 'Containerized runtime environments' },
    ],
  },
];

export const PROJECTS_DATA: Project[] = [
  {
    id: 'skillproof',
    number: '01',
    title: 'SKILLPROOF',
    subtitle: 'Skill Verification & Portfolio Platform',
    category: 'Full-Stack Web Platform',
    previewType: 'dashboard',
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80',
    shortDescription:
      'Full-stack platform for skill verification, assessments, certification tracking, and portfolio management.',
    bullets: [
      'Developed a full-stack platform for skill verification and professional portfolio management, implementing authentication, REST APIs, and PostgreSQL-based user and assessment management.',
      'Built project verification and certification tracking features to help users manage and showcase their verified skills.',
    ],
    technologies: ['React', 'Node.js', 'Express.js', 'PostgreSQL', 'JWT', 'REST APIs'],
    year: '2025',
    role: 'Full-Stack Developer',
    overview:
      'SKILLPROOF is a full-stack web application built to structure how developers verify technical competencies and present authenticated portfolio records through a unified dashboard.',
    problem:
      'Self-reported resumes often lack structured verification linking user profiles, completed assessments, project submissions, and certifications in a single database-backed system.',
    solution:
      'Designed and built a React frontend paired with a Node.js and Express.js REST API secured via JSON Web Tokens (JWT) and persisted in PostgreSQL, enabling structured assessment tracking and verified skill portfolios.',
    architecture: [
      'Client Layer: React dashboard managing profile views, skill boards, and assessment workflows.',
      'API & Security Layer: Express.js REST endpoints with JWT authentication middleware protecting user and verification routes.',
      'Data Persistence Layer: PostgreSQL relational tables modeling user profiles, skills, assessments, projects, and certifications.',
    ],
    implementedFeatures: [
      'JWT-based user authentication and protected profile management endpoints',
      'Dynamic skill dashboard integrating assessments and verified project records',
      'Certification tracking and structured database-driven CRUD workflows',
      'RESTful API integration between React frontend and PostgreSQL backend',
    ],
    githubUrl: 'https://github.com/Arjunbalaji123/SkillProof',
    repositoryNote: 'Source repository hosted at github.com/Arjunbalaji123/SkillProof',
  },
  {
    id: 'drop',
    number: '02',
    title: 'DROP',
    subtitle: 'Peer-to-Peer Storage Marketplace',
    category: 'Angular SPA & Marketplace',
    previewType: 'marketplace',
    image:
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1000&q=80',
    shortDescription:
      'Responsive peer-to-peer marketplace for listing and discovering unused local storage spaces.',
    bullets: [
      'Developed a responsive peer-to-peer storage marketplace using Angular and TypeScript.',
      'Implemented application routing, authentication, CAPTCHA verification, reactive form validation, search, and filtering functionality using Angular Signals.',
    ],
    technologies: ['Angular', 'TypeScript', 'Bootstrap', 'Angular Signals', 'Angular Router'],
    year: '2025',
    role: 'Frontend & Angular Developer',
    overview:
      'DROP is a peer-to-peer storage marketplace enabling hosts to list available storage spaces and renters to discover, filter, and validate listings within a structured Angular application.',
    problem:
      'Connecting individuals who have unused storage space with people seeking local capacity requires clean multi-view navigation, reliable input validation, bot protection, and responsive filtering.',
    solution:
      'Engineered an Angular and TypeScript single-page application using Angular Router for view orchestration, Angular Signals for reactive search/filter state, CAPTCHA verification, and Bootstrap for responsive layout consistency.',
    architecture: [
      'Routing Architecture: Angular Router organizing marketplace discovery, listing submission, and authentication views.',
      'Reactive State Layer: Angular Signals powering instantaneous client-side search and multi-criteria filtering.',
      'Validation & Security: Reactive form validation rules paired with CAPTCHA verification and authentication flows.',
    ],
    implementedFeatures: [
      'Peer-to-peer listing creation and storage space discovery interface',
      'Reactive search and filtering driven by Angular Signals',
      'Authentication flow with CAPTCHA verification and reactive form validation',
      'Responsive grid and form UI styled with Bootstrap',
    ],
    githubUrl: 'https://github.com/Arjunbalaji123/Angular-Storage-Management',
    repositoryNote: 'Source repository hosted at github.com/Arjunbalaji123/Angular-Storage-Management',
  },
  {
    id: 'aether',
    number: '03',
    title: 'AETHER',
    subtitle: 'Interactive Digital Museum of the Future',
    category: 'Interactive Frontend Experience',
    previewType: 'museum',
    image:
      'https://images.unsplash.com/photo-1518998053901-5348d3961a04?auto=format&fit=crop&w=1000&q=80',
    shortDescription:
      'Interactive digital museum featuring digital exhibitions, timeline navigation, favorites, and archive browsing.',
    bullets: [
      'Developed an interactive digital museum featuring digital exhibitions, timelines, favorites, and archive browsing.',
      'Implemented dynamic user interactions and responsive UI components using JavaScript, HTML, and CSS.',
    ],
    technologies: ['HTML', 'CSS', 'JavaScript', 'Responsive Web Design'],
    year: '2026',
    role: 'Frontend Developer',
    overview:
      'AETHER is a browser-based interactive digital museum designed to present curated exhibitions, chronological timelines, saved favorites, and searchable archives with zero framework overhead.',
    problem:
      'Static archive pages fail to engage visitors exploring chronological exhibits and curated collections across different screen sizes.',
    solution:
      'Crafted a responsive HTML, CSS, and vanilla JavaScript application featuring interactive exhibition views, timeline navigation controls, persistent favorite toggling, and archive browsing.',
    architecture: [
      'Presentation Layer: Semantic HTML and modular CSS delivering responsive layouts across desktop and mobile viewports.',
      'Interaction Layer: Vanilla JavaScript managing exhibition filtering, timeline transitions, archive browsing, and favorites state.',
    ],
    implementedFeatures: [
      'Interactive digital exhibitions with structured detail exploration',
      'Chronological timeline navigation across museum eras',
      'Favorites collection management and archive browsing controls',
      'Responsive UI layout engineered for mobile, tablet, and desktop screens',
    ],
    githubUrl: 'https://github.com/Arjunbalaji123/AETHER-Interactive-Digital-Museum-of-the-Future',
    repositoryNote:
      'Source repository hosted at github.com/Arjunbalaji123/AETHER-Interactive-Digital-Museum-of-the-Future',
  },
];

export const ENGINEERING_PILLARS: EngineeringPillar[] = [
  {
    id: 'dsa',
    title: 'Data Structures and Algorithms',
    tag: 'Core CS',
    summary:
      'Applying arrays, linked lists, trees, graphs, hash maps, sorting, and searching strategies to reason about time and space complexity.',
    application:
      'Used to structure efficient search, filtering, and archive lookups across interactive client and backend workflows.',
    concepts: ['Complexity Analysis', 'Trees & Graphs', 'Hash Maps', 'Sorting & Searching'],
  },
  {
    id: 'problem-solving',
    title: 'Problem-Solving',
    tag: 'Analytical Thinking',
    summary:
      'Decomposing ambiguous requirements into deterministic steps, edge-case checks, and testable modules under hackathon and project constraints.',
    application:
      'Practiced through national hackathons (Edutunter Finalist, Innovatex Second Round) and applied software builds.',
    concepts: ['Decomposition', 'Edge-Case Handling', 'Root-Cause Debugging', 'Iterative Refinement'],
  },
  {
    id: 'oop',
    title: 'Object-Oriented Programming',
    tag: 'Design Paradigm',
    summary:
      'Structuring software using encapsulation, abstraction, inheritance, and polymorphism in C++, TypeScript, and JavaScript.',
    application:
      'Applied in modular Angular services, typed domain models, and maintainable backend service layers.',
    concepts: ['Encapsulation', 'Abstraction', 'Type Safety', 'Modular Services'],
  },
  {
    id: 'dbms',
    title: 'Database Management',
    tag: 'Persistence',
    summary:
      'Designing normalized relational schemas, primary/foreign key constraints, and structured SQL queries in PostgreSQL and MySQL.',
    application:
      'Implemented in SKILLPROOF to link user profiles, skill records, assessments, projects, and certifications cleanly.',
    concepts: ['PostgreSQL', 'MySQL', 'Schema Normalization', 'Relational Integrity'],
  },
  {
    id: 'api-dev',
    title: 'API Development',
    tag: 'Backend Services',
    summary:
      'Building predictable REST APIs with Express.js and Node.js featuring clear route hierarchies, request validation, and proper HTTP status codes.',
    application:
      'Connected React and Angular client layers to persistent server resources through structured JSON contracts.',
    concepts: ['Node.js', 'Express.js', 'RESTful Routing', 'Input Validation'],
  },
  {
    id: 'auth',
    title: 'Authentication and Authorization',
    tag: 'Security',
    summary:
      'Protecting application routes and user actions with token-based authentication, form validation, and anti-bot verification.',
    application:
      'Implemented JWT authentication in SKILLPROOF and route-guarded auth with CAPTCHA verification in DROP.',
    concepts: ['JWT Tokens', 'Route Protection', 'CAPTCHA Verification', 'Form Validation'],
  },
  {
    id: 'fullstack',
    title: 'Full-Stack Application Development',
    tag: 'End-to-End',
    summary:
      'Owning the complete lifecycle from semantic UI components and reactive client state to API endpoints and relational database persistence.',
    application:
      'Delivered end-to-end applications across React, Angular, Express.js, Node.js, PostgreSQL, and MySQL.',
    concepts: ['React & Angular', 'Express & Node.js', 'Client-Server Sync', 'Responsive UI'],
  },
  {
    id: 'architecture',
    title: 'Software Architecture',
    tag: 'Systems Design',
    summary:
      'Separating presentation, state management, API orchestration, and data layers so applications stay readable, scalable, and easy to evolve.',
    application:
      'Applied clean separation of concerns across portfolio engines, Angular Signals state, and multi-tier backend APIs.',
    concepts: ['Separation of Concerns', 'Layered Design', 'Docker Containers', 'Maintainability'],
  },
];

export const ACHIEVEMENTS_DATA: AchievementItem[] = [
  {
    id: 'sih',
    title: 'Smart India Hackathon (SIH) — 2025 & 2026',
    category: 'National Hackathon',
    highlight: '2025 & 2026',
    description:
      'Participated in national-level problem-solving challenges at Smart India Hackathon.',
  },
  {
    id: 'edutunter',
    title: 'Edutunter – Hackathon Finalist',
    category: 'Hackathon Recognition',
    highlight: 'Finalist / 250 Teams',
    description:
      'Advanced to the final round among 250 participating teams by developing and presenting a technical solution to a real-world problem.',
  },
  {
    id: 'innovatex',
    title: 'Innovatex – Second-Round Selection',
    category: 'Technical Innovation',
    highlight: 'Round 2 Selected',
    description:
      'Advanced to the second round through innovative problem-solving and technical project development.',
  },
  {
    id: 'ncc',
    title: 'NCC – A Certificate Holder',
    category: 'Leadership & Discipline',
    highlight: 'Lance Corporal (2nd Rank)',
    description:
      'Achieved Lance Corporal rank and secured 2nd rank in school.',
  },
  {
    id: 'badminton',
    title: 'Ball Badminton – District-Level Player',
    category: 'Athletics & Teamwork',
    highlight: 'District Runner-up',
    description:
      'Earned District-Level Runner-up recognition.',
  },
  {
    id: 'cricket',
    title: 'Cricket – CIT Alumni Trophy',
    category: 'Inter-College Athletics',
    highlight: 'Runner-up',
    description:
      'Earned Runner-up recognition in the CIT Alumni Trophy cricket tournament.',
  },
];

export const EDUCATION_DATA: EducationItem[] = [
  {
    id: 'cit',
    degree: 'M.Sc. Software Systems',
    institution: 'Coimbatore Institute of Technology (CIT)',
    scoreLabel: 'CGPA: 7.93',
    period: 'Third-Year Student',
    summary:
      'Focused on software engineering, data structures and algorithms, database management systems, operating systems, and full-stack web development.',
  },
  {
    id: 'hsc',
    degree: 'Higher Secondary Certificate (Class XII)',
    institution: 'Vidhya Vikashni',
    scoreLabel: '86%',
    period: 'Class XII',
    summary: 'Completed higher secondary education with strong analytical and quantitative foundations.',
  },
  {
    id: 'sslc',
    degree: 'Secondary School Leaving Certificate (Class X)',
    institution: 'Vidhya Vikashni',
    scoreLabel: '81%',
    period: 'Class X',
    summary: 'Completed secondary education with consistent academic performance.',
  },
];
