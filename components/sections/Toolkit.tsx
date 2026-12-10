'use client';

import { motion } from 'framer-motion';
import Reveal from '@/components/ui/Reveal';
import RevealText from '@/components/ui/RevealText';
import { toolkit } from '@/lib/data';
import { useSafeReducedMotion } from '@/hooks/useSafeReducedMotion';
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiFramer,
  SiNodedotjs,
  SiFastapi,
  SiExpress,
  SiPostgresql,
  SiNeon,
  SiPrisma,
  SiDrizzle,
  SiSupabase,
  SiAppwrite,
  SiPytorch,
  SiLangchain,
  SiLanggraph,
  SiTensorflow,
  SiNeo4J,
  SiPython,
  SiVercel,
  SiDocker,
  SiGithub,
  SiGithubactions,
  SiGit,
  SiNpm,
  SiJavascript,
  SiC,
  SiNumpy,
  SiPandas,
  SiScikitlearn,
  SiGooglecolab,
} from 'react-icons/si';
import {
  BrainCircuit,
  ChartNoAxesCombined,
  ChartSpline,
  Code2,
  Database,
  FileCode,
  Trees,
} from 'lucide-react';
import type { SVGProps } from 'react';
import { cn } from '@/lib/utils';

type TechLogo = {
  id: string;
  label: string;
  Icon: TechIcon;
  color?: string;
};

type TechIconProps = SVGProps<SVGSVGElement> & {
  size?: number | string;
  color?: string;
};
type TechIcon = React.ComponentType<TechIconProps>;

const BRAND_COLORS: Record<string, string> = {
  React: '#61DAFB',
  'Next.js': 'var(--text-primary)',
  TypeScript: '#3178C6',
  'Tailwind CSS': '#06B6D4',
  'Framer Motion': '#F24E1E',
  'Node.js': '#339933',
  FastAPI: '#009688',
  'Express.js': 'var(--text-primary)',
  PostgreSQL: '#336791',
  'Neon Postgres': '#00D18C',
  Prisma: '#5A67D8',
  Drizzle: '#C5F74F',
  Supabase: '#3ECF8E',
  Appwrite: '#FD366E',
  Pinecone: '#00A98F',
  Neo4j: '#018BFF',
  PyTorch: '#EE4C2C',
  LangChain: '#1C42E8',
  LangGraph: '#6C5CE7',
  'RAG Pipelines': '#8B5CF6',
  XGBoost: '#189FDD',
  TensorFlow: '#FF6F00',
  Python: '#3776AB',
  Vercel: 'var(--text-primary)',
  Docker: '#2496ED',
  'GitHub Actions': '#2088FF',
  Git: '#F05032',
  GitHub: 'var(--text-primary)',
  npm: '#CB3837',
  'VS Code': '#007ACC',
  JavaScript: '#F7DF1E',
  C: '#A8B9CC',
  'Power BI': '#F2C811',
  NumPy: '#4DABCF',
  Pandas: '#6E7BF2',
  Matplotlib: '#3B9ED8',
  'scikit-learn': '#F7931E',
  'Google Colab': '#F9AB00',
};

const LOGO_ICONS: Record<string, TechIcon> = {
  React: SiReact,
  'Next.js': SiNextdotjs,
  TypeScript: SiTypescript,
  'Tailwind CSS': SiTailwindcss,
  'Framer Motion': SiFramer,
  'Node.js': SiNodedotjs,
  FastAPI: SiFastapi,
  'Express.js': SiExpress,
  PostgreSQL: SiPostgresql,
  'Neon Postgres': SiNeon,
  Prisma: SiPrisma,
  Drizzle: SiDrizzle,
  Supabase: SiSupabase,
  Appwrite: SiAppwrite,
  Pinecone: Database,
  Neo4j: SiNeo4J,
  PyTorch: SiPytorch,
  LangChain: SiLangchain,
  LangGraph: SiLanggraph,
  'RAG Pipelines': BrainCircuit,
  XGBoost: Trees,
  TensorFlow: SiTensorflow,
  Python: SiPython,
  Vercel: SiVercel,
  Docker: SiDocker,
  'GitHub Actions': SiGithubactions,
  Git: SiGit,
  GitHub: SiGithub,
  npm: SiNpm,
  'VS Code': FileCode,
  JavaScript: SiJavascript,
  C: SiC,
  'Power BI': ChartNoAxesCombined,
  NumPy: SiNumpy,
  Pandas: SiPandas,
  Matplotlib: ChartSpline,
  'scikit-learn': SiScikitlearn,
  'Google Colab': SiGooglecolab,
};

const techLogos: TechLogo[] = Array.from(
  new Set(toolkit.flatMap((group) => group.items)),
).map((label) => ({
  id: label.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
  label,
  color: BRAND_COLORS[label],
  Icon: LOGO_ICONS[label] ?? Code2,
}));

type SpherePosition = {
  x: number;
  y: number;
  z: number;
};

function spherePosition(index: number, total: number): SpherePosition {
  const phi = Math.acos(-1 + (2 * index + 1) / total);
  const theta = Math.PI * (1 + Math.sqrt(5)) * index;

  return {
    x: Math.sin(phi) * Math.cos(theta),
    y: Math.sin(phi) * Math.sin(theta),
    z: Math.cos(phi),
  };
}

const SPHERE_POSITIONS = techLogos.map((_, index) =>
  spherePosition(index, techLogos.length),
);

const SPHERE_RADIUS_CQW = 37;

function TechTile({
  tech,
  index,
  reduce,
  position,
}: {
  tech: TechLogo;
  index: number;
  reduce: boolean;
  position: SpherePosition;
}) {
  const x = Number((position.x * SPHERE_RADIUS_CQW).toFixed(4));
  const y = Number((position.y * SPHERE_RADIUS_CQW).toFixed(4));
  const z = Number((position.z * SPHERE_RADIUS_CQW).toFixed(4));
  const rotationX = Number((Math.asin(-position.y) * (180 / Math.PI)).toFixed(4));
  const rotationY = Number((Math.atan2(position.x, position.z) * (180 / Math.PI)).toFixed(4));

  return (
    <div
      className="absolute left-1/2 top-1/2"
      style={{
        transform: `translate(-50%, -50%) translate3d(${x}cqw, ${y}cqw, ${z}cqw) rotateY(${rotationY}deg) rotateX(${rotationX}deg)`,
        transformStyle: 'preserve-3d',
        backfaceVisibility: 'hidden',
      }}
    >
      <motion.div
        initial={reduce ? false : { opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.35, delay: (index % 8) * 0.035 }}
      >
        <motion.div
          animate={reduce ? undefined : { y: [0, -3, 0] }}
          transition={{
            duration: 4 + (index % 5) * 0.35,
            delay: (index % 6) * 0.18,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          whileHover={{ scale: 1.12 }}
          title={tech.label}
          className="group flex h-[clamp(2.5rem,12.2cqw,3.875rem)] w-[clamp(2.5rem,12.2cqw,3.875rem)] flex-col items-center justify-center gap-0.5 rounded-xl border border-[var(--border-strong)]/70 bg-[var(--surface)]/90 px-1 text-center shadow-[0_12px_30px_-18px_rgba(0,0,0,0.8)] backdrop-blur-md transition-colors hover:border-[var(--accent)]/60 hover:bg-[var(--surface)]"
        >
          <tech.Icon
            color={tech.color ?? 'var(--text-primary)'}
            aria-hidden="true"
            className="h-[clamp(1rem,4.5cqw,1.45rem)] w-[clamp(1rem,4.5cqw,1.45rem)] shrink-0 transition-transform duration-300 group-hover:scale-110"
          />
          <span className="max-w-full truncate text-[clamp(0.45rem,1.9cqw,0.625rem)] font-medium leading-tight text-[var(--text-secondary)] group-hover:text-[var(--text-primary)]">
            {tech.label}
          </span>
        </motion.div>
      </motion.div>
    </div>
  );
}

export default function Toolkit() {
  const reduce = useSafeReducedMotion();

  return (
    <section id="toolkit" className="section-anchor section-block">
      <div className="editorial-container">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
        >
          <Reveal>
            <p className="section-overline">03 / Toolkit</p>
            <RevealText
              text="Technical inventory"
              as="h2"
              className="statement-xl block mt-4 md:mt-6 mb-4 md:mb-6"
            />
            <p className="section-intro max-w-2xl">
              A compact view of the languages, frameworks, data tools, and
              platforms I use to build.
            </p>
          </Reveal>

          <div className="mt-14 md:mt-18 border-t border-[var(--border)] pt-8 md:pt-10">
            <div
              className={cn(
                'grid grid-cols-1 items-start gap-12',
                'md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-12',
              )}
            >
              <div className="flex flex-col gap-8">
                {toolkit.map((group, index) => {
                  const number = String(index + 1).padStart(2, '0');
                  return (
                    <motion.article
                      key={group.title}
                      initial={reduce ? false : { opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: '-60px' }}
                      transition={{ duration: 0.4, delay: index * 0.04 }}
                      className="grid gap-4 border-b border-[var(--border)] py-6 md:grid-cols-[minmax(6.5rem,0.75fr)_minmax(0,1.25fr)] md:gap-5 md:py-7"
                    >
                      <div className="flex flex-col gap-1">
                        <span className="meta-text tabular-nums text-[var(--accent)]">
                          {number}
                        </span>
                        <h3
                          className="text-[clamp(1.125rem,1rem+0.35vw,1.4375rem)] font-medium text-[var(--text-primary)] leading-[1.25] tracking-tight"
                        >
                          {group.title}
                        </h3>
                      </div>
                      <div className="flex flex-wrap gap-2.5">
                        {group.items.map((item) => (
                            <span
                              key={item}
                              className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border)]/55 px-3 py-1.5 text-[0.8125rem] leading-none whitespace-nowrap text-[var(--text-secondary)] transition-colors duration-200 hover:border-[var(--text-primary)]/70 hover:text-[var(--text-primary)]"
                            >
                              {item}
                            </span>
                        ))}
                      </div>
                    </motion.article>
                  );
                })}
              </div>

              <aside
                aria-label="Technology stack"
                className="relative isolate flex items-center justify-center md:sticky md:top-24 md:self-start"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute right-0 -top-12 -z-10 h-[clamp(11rem,45vw,18rem)] w-[clamp(11rem,45vw,18rem)] rounded-full bg-[var(--accent-soft)] opacity-70 blur-3xl md:-right-10 md:-top-16"
                />
                <div
                  role="group"
                  aria-label="Technology logos arranged in a rotating sphere"
                  className="relative mx-auto aspect-square w-full max-w-[min(88vw,360px)] sm:max-w-[min(80vw,440px)] md:max-w-[min(100%,64vh,500px)] lg:max-w-[min(100%,68vh,580px)] [perspective:1050px]"
                  style={{ containerType: 'inline-size' }}
                >
                  <div
                    aria-hidden="true"
                    className="absolute inset-[12%] rounded-full border border-[var(--border)]/50"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-[20%] rounded-full border border-dashed border-[var(--border)]/35"
                    style={{ transform: 'rotateX(72deg)' }}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute left-1/2 top-1/2 h-[48%] w-[48%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--accent-soft)] opacity-75 blur-3xl"
                  />
                  <motion.div
                    initial={reduce ? false : { opacity: 0 }}
                    whileInView={{
                      opacity: 1,
                      rotateY: reduce ? 0 : 360,
                      rotateX: reduce ? 0 : 8,
                    }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={
                      reduce
                        ? { opacity: { duration: 0.5 } }
                        : {
                            opacity: { duration: 0.5 },
                            rotateY: { duration: 52, ease: 'linear', repeat: Infinity },
                            rotateX: {
                              duration: 18,
                              ease: 'easeInOut',
                              repeat: Infinity,
                              repeatType: 'reverse',
                            },
                          }
                    }
                    style={{ transformStyle: 'preserve-3d' }}
                    className="absolute inset-0"
                  >
                    {techLogos.map((tech, index) => (
                      <TechTile
                        key={tech.id}
                        tech={tech}
                        index={index}
                        reduce={reduce}
                        position={SPHERE_POSITIONS[index]}
                      />
                    ))}
                  </motion.div>
                </div>
              </aside>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
