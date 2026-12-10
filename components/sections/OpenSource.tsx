import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { openSource, profileMetadata } from '@/lib/data';
import Reveal from '@/components/ui/Reveal';
import RevealText from '@/components/ui/RevealText';
import { MOTION } from '@/lib/motion';
import GitHubCalendar from '@/components/GitHubCalendar';
import GitHubOpenSourceLive from '@/components/sections/GitHubOpenSourceLive';
import OpenSourceInteractive from '@/components/sections/OpenSourceInteractive';

const IMPACT_HIGHLIGHTS = [
  { label: 'PRs Reviewed', value: '100+', note: 'EWoC 2026 Project Admin' },
  { label: 'Contributors Mentored', value: '50+', note: 'Code quality & Git workflows' },
  { label: 'Admin Rankings', value: 'Top 5 & 6', note: 'ECSoC & EWoC 2026' },
  { label: 'Open-Source Programs', value: '3', note: 'GSSoC · EWoC · ECSoC' },
];

export default function OpenSource() {
  const github = profileMetadata.socials.find((item) => item.platform === 'github');
  const verifiedRecognitions = openSource.filter(
    (item) => item.type !== 'contribution' || !item.title.toLowerCase().includes('todo'),
  );

  return (
    <section
      id="open-source"
      className="section-anchor section-block"
      aria-label="Contributions and recognition"
    >
      <div className="editorial-container">
        <Reveal as="header" y={MOTION.ySmall} amount={0.2}>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="section-overline">05 / Open Source</p>
              <RevealText as="h2" text="Contributions & recognition" className="section-title" />
            </div>
            <Link
              href="/Awards"
              className="meta-text editorial-link inline-flex items-center gap-1.5"
            >
              Certificates &amp; archive
              <ArrowUpRight size={13} strokeWidth={1.5} aria-hidden />
            </Link>
          </div>
        </Reveal>

        {/* Verified program impact strip */}
        <div className="mt-10 grid gap-4 border-t border-[var(--border)] pt-6 sm:grid-cols-2 lg:grid-cols-4">
          {IMPACT_HIGHLIGHTS.map((stat, idx) => (
            <div
              key={stat.label}
              className="border border-[var(--border)] bg-[color:color-mix(in_srgb,var(--surface)_28%,transparent)] p-4"
            >
              <p className="meta-text uppercase tracking-[0.12em]">
                <span className="mr-2 text-[var(--accent)]">0{idx + 1}</span>
                {stat.label}
              </p>
              <p className="mt-2 text-[1.75rem] font-semibold tracking-[-0.03em] leading-none text-[var(--text-primary)]">
                {stat.value}
              </p>
              <p className="mt-2 meta-text text-[var(--text-muted)]">{stat.note}</p>
            </div>
          ))}
        </div>

        {/* Interactive GitHub contribution heatmap */}
        <Reveal
          as="div"
          y={MOTION.ySmall}
          delay={MOTION.stagger.group}
          className="mt-10 border-y border-[var(--border)] py-7"
        >
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="meta-text uppercase tracking-[0.12em]">GitHub activity</p>
              <p className="mt-2 text-[1.0625rem] font-medium text-[var(--text-primary)]">
                Public contributions from @csxark
              </p>
            </div>
            {github ? (
              <a
                href={github.url}
                target="_blank"
                rel="noopener noreferrer"
                className="meta-text editorial-link inline-flex items-center gap-1.5"
              >
                View profile
                <ArrowUpRight size={13} strokeWidth={1.5} aria-hidden />
              </a>
            ) : null}
          </div>

          <GitHubCalendar username="csxark" />
        </Reveal>

        {/* Live GitHub stats, languages, maintained repositories & recent PRs */}
        <GitHubOpenSourceLive username="csxark" />

        {/* Programs & roles grid */}
        <div className="mt-12 grid gap-12 border-t border-[var(--border)] pt-10 md:grid-cols-[minmax(220px,0.82fr)_minmax(0,1.18fr)] md:gap-14 lg:gap-16">
          <Reveal as="aside" y={MOTION.ySmall} delay={MOTION.stagger.group} className="md:pr-2">
            <p className="text-[clamp(1.25rem,1.1rem+1vw,1.875rem)] font-medium leading-[1.2] tracking-[-0.03em] text-[var(--text-primary)] text-balance">
              Open-source work through structured programs, with references kept to what is verified.
            </p>

            {github ? (
              <a
                href={github.url}
                target="_blank"
                rel="noopener noreferrer"
                className="meta-text editorial-link mt-6 inline-flex items-center gap-1.5"
              >
                {github.label}
                <ArrowUpRight size={13} strokeWidth={1.5} aria-hidden />
              </a>
            ) : null}

            <div className="mt-10 border-t border-[var(--border)] pt-5">
              <p className="meta-text uppercase tracking-[0.12em]">Verified recognitions</p>
              {verifiedRecognitions.length ? (
                <ul className="mt-4 space-y-3">
                  {verifiedRecognitions.map((item) => (
                    <li key={item.id} className="text-[0.9375rem] leading-[1.6] text-[var(--text-secondary)]">
                      <span className="text-[var(--text-primary)]">{item.title}</span>
                      {item.period && item.period !== 'TODO' ? (
                        <span className="meta-text mt-1 block">{item.period}</span>
                      ) : null}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-4 text-[0.9375rem] leading-[1.65] text-[var(--text-muted)]">
                  No additional verified contribution details are listed in the current data.
                </p>
              )}
              <p className="meta-text mt-6 leading-[1.65] text-[var(--text-muted)]">
                The calendar reflects public GitHub activity and may take time to update after new contributions.
              </p>
            </div>
          </Reveal>

          <OpenSourceInteractive items={openSource} />
        </div>
      </div>
    </section>
  );
}
