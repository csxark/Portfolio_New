import type {
  BuildingItem,
  ExperienceItem,
  LeadershipItem,
  NavItem,
  OpenSourceItem,
  ProfileMetadata,
  Project,
  ToolkitCategory,
  WhyWorkItem,
} from '@/types';

export const profileMetadata: ProfileMetadata = {
  name: 'Ark Tandon',
  role: 'Software Developer',
  location: 'Jaipur, India',
  email: 'arktandoncs@gmail.com',
  availability: 'Open to software development internships and collaborations',
  tagline: 'I build web applications and developer tools with a focus on clarity, maintainability, and practical AI features.',
  bio: 'I study Computer Science & Engineering at Manipal University Jaipur (2024-2028). My recent work includes frontend products, full-stack applications, and open-source contributions through programs like GSSoC and EliteCoders Winter of Code.',
  focus: ['Full-stack web development', 'Data and generative AI applications', 'Open-source collaboration'],
  socials: [
    { platform: 'github', label: 'GitHub', url: 'https://github.com/csxark' },
    { platform: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/csxark/' },
    { platform: 'x', label: 'X', url: 'https://x.com/ark_tandon' },
    { platform: 'email', label: 'Email', url: 'mailto:arktandoncs@gmail.com' },
  ],
};

export const navItems: NavItem[] = [
  { id: 'about', label: 'About', href: '#about' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'open-source', label: 'Open Source', href: '#open-source' },
  { id: 'contact', label: 'Contact', href: '#contact' },
  { id: 'awards', label: 'Awards', href: '/Awards' },
];

export const projects: Project[] = [
  {
    id: 'dosha-predictor-ai',
    title: 'Ayurvedic Dosha Predictor AI',
    year: '2026',
    category: 'Machine Learning / Artificial Intelligence',
    description:
      'A machine-learning workflow for Ayurvedic Dosha classification predicting Vata, Pitta, and Kapha constitutions from structured assessment data. Covers dataset preprocessing, exploratory data analysis, feature analysis, model training, and comparative evaluation of classification algorithms, including CatBoost and XGBoost experimentation.',
    stack: ['React', 'TypeScript', 'Python', 'FastAPI', 'XGBoost', 'Tailwind CSS', 'Vite', 'Framer Motion', 'Recharts', 'Appwrite', 'Vercel', 'Railway'],
    githubUrl: 'https://github.com/csxark/Dosha-Predictor',
    liveUrl: 'https://doshapredictor.vercel.app/',
    featured: true,
  },
  {
    id: 'vedicwell',
    title: 'VedicWell — AI-Powered Ayurvedic Wellness Platform',
    year: '2026',
    category: 'Generative AI / Full Stack / RAG',
    description:
      'An AI-powered Ayurvedic wellness platform that pairs Dosha assessment with context-aware conversational assistance grounded in each user\u2019s Dosha profile, rather than relying on generic LLM responses.',
    stack: ['React', 'TypeScript', 'Python', 'FastAPI', 'Supabase', 'Tailwind CSS', 'Vite', 'XGBoost', 'Google Gemini', 'Railway', 'shadcn/ui', 'Framer Motion'],
    githubUrl: 'https://github.com/csxark/VedicWell',
    liveUrl: 'https://vedicwell.xyz/',
  },
  {
    id: 'algoviz',
    title: 'AlgoViz',
    year: '2025',
    category: 'Developer Tools / Computer Science Education',
    description:
      'An interactive algorithm visualization platform that steps through data-structure and algorithm execution, with play/pause, rewind, step-frame control, and adjustable playback speed (0.5x\u201320x) across 16+ visualizations.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Web Audio API'],
    githubUrl: 'https://github.com/csxark/AlgoViz',
    liveUrl: 'https://algo-viz-nine.vercel.app/',
  },
  {
    id: 'cryptoviz',
    title: 'CryptoViz — Interactive Cryptography & Cybersecurity Platform',
    year: '2026',
    category: 'Cybersecurity / Open Source / Developer Education',
    description:
      'An open-source cryptography education platform organizing 218 registered algorithms\u2014classical, symmetric, asymmetric, and hash\u2014with step-by-step visual trace execution in browser Web Workers, plus an MDX docs module and curated resources library.',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Radix UI', 'Framer Motion', 'Zustand', 'WebCrypto API', '@noble/hashes', '@noble/curves', 'next-mdx-remote', 'Pagefind'],
    githubUrl: 'https://github.com/csxark/CryptoViz',
    liveUrl: 'https://www.cryptovizapp.xyz/',
    // Target site sets X-Frame-Options: DENY and CSP frame-ancestors 'none'; use live homepage snapshot
    previewMode: 'snapshot',
  },
];

export const toolkit: ToolkitCategory[] = [
  { title: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Framer Motion', 'Tailwind CSS'] },
  { title: 'Backend', items: ['Node.js', 'FastAPI', 'Express.js', 'Supabase', 'Prisma', 'Drizzle', 'PostgreSQL'] },
  { title: 'Databases', items: ['PostgreSQL', 'Neon Postgres', 'Appwrite', 'Pinecone', 'Neo4j'] },
  { title: 'AI / ML', items: ['PyTorch', 'LangChain', 'LangGraph', 'RAG Pipelines', 'XGBoost', 'TensorFlow', 'Neo4j'] },
  { title: 'DevOps / Cloud', items: ['Vercel', 'Docker', 'GitHub Actions', 'Git', 'GitHub'] },
  { title: 'Languages', items: ['JavaScript', 'Python', 'TypeScript', 'C'] },
  { title: 'Data & Analytics', items: ['Power BI', 'NumPy', 'Pandas', 'Matplotlib', 'scikit-learn', 'Google Colab'] },
  { title: 'Tools', items: ['VS Code', 'npm'] },
];

export const experience: ExperienceItem[] = [
  {
    id: 'maximus-atlas',
    organization: 'Maximus Atlas',
    role: 'Frontend Developer Intern',
    period: '21 May 2026 – 21 July 2026',
    location: 'Remote',
    summary: 'Completed a two-month remote internship in the Information Technology department, contributing to frontend development activities and assigned development tasks.',
    highlights: [
      'Participated in frontend development activities and contributed to assigned development tasks.',
      'Demonstrated practical software development skills, professionalism, and collaborative working capabilities.',
      'Successfully completed the internship and received an official internship completion certificate.',
    ],
    type: 'experience',
  },
];

export const leadership: LeadershipItem[] = [
  {
    id: 'cscl-head-technical',
    organization: 'Cyber Space Club, Manipal University Jaipur',
    designation: 'Head-Technical',
    period: 'November 2025 – March 2026',
    summary: 'Led technical operations and student-focused technical initiatives for the campus technical club.',
    responsibilities: [
      'Led technical operations and student-focused technical initiatives.',
      'Coordinated technical activities, workshops, and collaborative events.',
    ],
  },
  {
    id: 'cscl-senior-coordinator-technical',
    organization: 'Cyber Space Club, Manipal University Jaipur',
    designation: 'Senior Coordinator Technical',
    period: 'May 2025 – November 2025',
    summary: 'Supported technical event organization and development initiatives within the campus technical club.',
    responsibilities: [
      'Supported technical event organization and development initiatives.',
      'Coordinated technical sessions and student activities.',
    ],
  },
  {
    id: 'learnit-senior-coordinator-webdev',
    organization: 'LearnIT — Department of Information Technology',
    designation: 'Senior Coordinator – Web Development',
    period: 'May 2025 – April 2026',
    summary: 'Led frontend development initiatives and collaborative learning activities, mentoring students and organizing technical events for the department technical group.',
    responsibilities: [
      'Led frontend development initiatives.',
      'Mentored 20+ students in frontend development and API integration.',
      'Organized 6+ technical events.',
      'Supported events involving 100+ participants.',
      'Supported web application development and deployment.',
    ],
  },
  {
    id: 'iic-technical-director',
    organization: 'International Innovation Challenge 3.0',
    designation: 'Technical Director',
    period: 'May 2026 – September 2026',
    summary: 'Held technical leadership responsibilities for the innovation challenge and supported event execution.',
    responsibilities: [
      'Held technical leadership responsibilities for the innovation challenge.',
      'Coordinated technical activities and supported event execution.',
      'Contributed to the technical organization of the initiative.',
    ],
  },
  {
    id: 'ecsoc-campus-ambassador',
    organization: 'Elite Coders Summer of Code 2026 (ECSoC 2026)',
    designation: 'Campus Ambassador',
    summary: 'Represented the program at the campus level and promoted open-source participation and developer community engagement.',
    responsibilities: [
      'Represented the program at the campus level.',
      'Promoted open-source participation and developer community engagement.',
      'Supported awareness and participation in the program.',
    ],
  },
  {
    id: 'perplexity-campus-ambassador',
    organization: 'Perplexity',
    designation: 'Campus Ambassador',
    summary: 'Campus-level representation of Perplexity, driving technology awareness and community engagement among students.',
    responsibilities: [
      'Campus-level representation of Perplexity.',
      'Technology awareness and community engagement.',
      'Promoting awareness and adoption of AI-powered tools among students.',
    ],
  },
  {
    id: 'osc-global-campus-lead',
    organization: 'Open Source Connect Global 2026',
    designation: 'Campus Lead',
    summary: 'Led a campus community of 100+ students for approximately six months, promoting open-source participation and community building.',
    responsibilities: [
      'Led a campus community of 100+ students for approximately six months.',
      'Represented the initiative at the campus level.',
      'Supported open-source community engagement.',
      'Encouraged student participation in collaborative development initiatives.',
    ],
  },
];

export const openSource: OpenSourceItem[] = [
  {
    id: 'ewoc-project-admin',
    title: 'Elite Coders Winter of Code 2026 — Project Administrator',
    period: 'Jan 2026 – Mar 2026',
    description:
      'Reviewed 100+ pull requests and mentored 50+ contributors. Guided contributors on code quality, Git workflows, and development standards, and introduced structured feedback templates to improve PR turnaround. Achievement: Top 6 Project Admin.',
    url: '/Awards',
    type: 'project-admin',
  },
  {
    id: 'ecsoc-project-admin',
    title: 'Elite Coders Summer of Code 2026 — Project Administrator',
    period: '2026',
    description:
      'Maintained CryptoViz and coordinated contributors and repository activities. Built and debugged GitHub Actions workflows, automated contributor welcome messages, issue/PR labeling, stale assignment cleanup, and bulk issue creation from Markdown files. Achievement: Top 5 Project Admin.',
    url: '/Awards',
    type: 'project-admin',
  },
  {
    id: 'gssoc-contributor',
    title: 'GirlScript Summer of Code 2025 — Contributor',
    period: 'Jul 2025 – Oct 2025',
    description:
      'Contributed to open-source repositories through feature development, bug fixing, documentation improvements, pull request contributions, and collaborative development.',
    url: '/Awards',
    type: 'contribution',
  },
  {
    id: 'osc-contributor',
    title: 'Open Source Connect Global 2026 — Contributor',
    period: '2026',
    description:
      'Contributed to open-source repositories through feature development, bug fixing, documentation improvements, pull request contributions, and collaborative development.',
    type: 'contribution',
  },
  {
    id: 'ecsoc-contributor',
    title: 'Elite Coders Summer of Code 2026 — Contributor',
    period: '2026',
    description:
      'Contributed to open-source repositories through feature development, bug fixing, documentation improvements, pull request contributions, and collaborative development.',
    type: 'contribution',
  },
];

export const currentlyBuilding: BuildingItem[] = [
  {
    id: 'devblocks',
    title: 'DevBlocks — GitHub README Components & Developer Profile Builder',
    status: 'Currently Building',
    description: 'Component-driven toolkit for rich GitHub READMEs and developer profiles: shared core, component registry, React component library, SVG rendering engine, CLI tooling, and optional GitHub data integration.',
    stack: ['TypeScript', 'React', 'Node.js', 'Vite', 'satori', 'Vitest', 'Playwright'],
    url: 'https://github.com/csxark/DevBlocks',
  },
];

export const contactLinks = [
  { label: 'Email', value: 'arktandoncs@gmail.com', href: 'mailto:arktandoncs@gmail.com' },
  { label: 'GitHub', value: 'github.com/csxark', href: 'https://github.com/csxark' },
  { label: 'LinkedIn', value: 'linkedin.com/in/csxark', href: 'https://www.linkedin.com/in/csxark/' },
  // { label: 'Resume', value: 'TODO: Add resume PDF link', href: 'TODO' },
];


export const whyWorkWithMe: WhyWorkItem[] = [
  {
    id: 'clarity',
    statement: 'I build for clarity, maintainability, and reliability.',
    detail:
      'I prefer readable code, thoughtful architecture, and well-defined interfaces. Whether building a full-stack application or a developer tool, I focus on making systems understandable, testable, and easier to extend.',
  },
  {
    id: 'practical-ai',
    statement: 'I use AI where it solves real problems.',
    detail:
      'I explore LLMs, RAG pipelines, and agentic workflows to build useful product experiences. I care about retrieval quality, reliable outputs, latency, cost, and appropriate guardrails—not simply adding AI for the sake of it.',
  },
  {
    id: 'iterative',
    statement: 'I learn by building, testing, and iterating.',
    detail:
      'I turn ideas and technical concepts into working projects, then improve them through experimentation, debugging, evaluation, and performance testing. I believe practical implementation is an important part of becoming a better engineer.',
  },
  {
    id: 'open-source',
    statement: 'I collaborate openly and take ownership.',
    detail: '',
  },
];
