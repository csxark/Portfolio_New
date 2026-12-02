import type {
  BuildingItem,
  ExperienceItem,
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
    liveUrl: 'https://pbl-project-umber.vercel.app/',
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
    liveUrl: 'https://crypto-viz-liart.vercel.app/',
  },
];

export const toolkit: ToolkitCategory[] = [
  { title: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Framer Motion', 'Tailwind CSS'] },
  { title: 'Backend', items: ['Node.js', 'Supabase', 'Prisma', 'Drizzle', 'PostgreSQL'] },
  { title: 'Databases', items: ['PostgreSQL', 'Pinecone', 'Neo4j'] },
  { title: 'AI / ML', items: ['LangChain', 'LangGraph', 'TensorFlow', 'Neo4j'] },
  { title: 'DevOps / Cloud', items: ['Vercel', 'Docker', 'Git', 'GitHub'] },
  { title: 'Languages', items: ['JavaScript', 'Python', 'TypeScript', 'C'] },
  { title: 'Data & Analytics', items: ['Power BI', 'NumPy', 'Pandas', 'Matplotlib', 'scikit-learn', 'Google Colab'] },
  { title: 'Tools', items: ['VS Code', 'npm'] },
];

export const experience: ExperienceItem[] = [
  {
    id: 'edu-muj',
    organization: 'Manipal University Jaipur',
    role: 'B.Tech, Computer Science & Engineering',
    period: '2024 - 2028',
    location: 'Jaipur, India',
    summary: 'Undergraduate study in computer science and engineering.',
    highlights: ['Coursework and projects in software development and data/AI topics (TODO: add specific coursework if desired).'],
    type: 'education',
  },
  {
    id: 'learnit',
    organization: 'LearnIT',
    role: 'Senior Coordinator, Web Developer',
    period: 'May 2025 - Apr 2026',
    location: 'TODO: Add location/mode',
    summary: 'Worked on student-facing web interfaces and team coordination.',
    highlights: [
      'Built and maintained React/Node.js interfaces for student-facing workflows.',
      'Supported deployment and release processes for club web projects.',
    ],
    type: 'experience',
    logo: '/images/experience/LearnIT.svg',
  },
  {
    id: 'ewoc-admin',
    organization: 'EliteCoders Winter of Code 2026',
    role: 'Project Admin',
    period: 'Jan 2026 - Mar 2026',
    summary: 'Managed an open-source project during EliteCoders Winter of Code 2026.',
    highlights: [
      'Reviewed contributions and coordinated issue triage for project repositories.',
      'Recognized among the top 6 project admins (award listed on Awards page).',
    ],
    type: 'experience',
    logo: '/images/experience/ewoc.png',
  },
  {
    id: 'gssoc',
    organization: 'GirlScript Summer of Code 2025',
    role: 'Open Source Contributor',
    period: 'Jul 2025 - Oct 2025',
    summary: 'Contributed to open-source repositories during GSSoC 2025.',
    highlights: [
      'Submitted fixes and improvements across participating repositories.',
      'Worked with maintainers through pull requests and reviews.',
    ],
    type: 'experience',
    logo: '/images/experience/Gssoc.jpg',
  },
];

export const openSource: OpenSourceItem[] = [
  {
    id: 'ewoc-top-admin',
    title: 'Top 6 Project Admin - EliteCoders Winter of Code 2026',
    period: 'Mar 2026',
    description: 'Recognized for project administration during EliteCoders Winter of Code 2026.',
    url: '/Awards',
    type: 'project-admin',
  },
  {
    id: 'gssoc-contributor',
    title: 'GirlScript Summer of Code 2025 - Contributor',
    period: 'Jul - Nov 2025',
    description: 'Open-source contributions during GSSoC 2025.',
    url: '/Awards',
    type: 'contribution',
  },
  {
    id: 'devblocks',
    title: 'DevBlocks — GitHub README Components & Developer Profile Builder',
    period: 'Currently Building',
    description: 'Component-driven toolkit for rich GitHub READMEs and developer profiles: shared core, component registry, React component library, SVG rendering engine, CLI tooling, and optional GitHub data integration.',
    url: 'https://github.com/csxark/DevBlocks',
    type: 'project-admin',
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
  { label: 'Resume', value: 'TODO: Add resume PDF link', href: 'TODO' },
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
    detail:
      'Open-source contributions and technical communities have shaped how I work. Through programs like GirlScript Summer of Code 2025 and EliteCoders Winter of Code 2026, I have contributed to projects, taken on maintenance responsibilities, and learned to work with collaborative engineering teams.',
  },
];
