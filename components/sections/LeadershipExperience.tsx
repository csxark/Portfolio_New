'use client';

import { leadership } from '@/lib/data';
import Reveal from '@/components/ui/Reveal';
import RevealText from '@/components/ui/RevealText';
import { MOTION } from '@/lib/motion';

export default function LeadershipExperience() {
  return (
    <section id="leadership-experience" className="section-anchor section-block" aria-label="Leadership experience">
      <div className="editorial-container">
        <Reveal as="header" y={MOTION.ySmall} amount={0.2}>
          <p className="section-overline">Campus &amp; community leadership</p>
          <RevealText as="h2" text="Leadership Experience" className="section-title" />
          <p className="section-intro">
            Organizational, technical, and campus representation roles beyond formal employment.
          </p>
        </Reveal>

        <div className="mt-12 border-t border-[var(--border)]">
          {leadership.map((item, index) => (
            <Reveal
              key={item.id}
              as="article"
              y={MOTION.ySmall}
              delay={Math.min(index, 4) * MOTION.stagger.group}
              className="grid gap-5 border-b border-[var(--border)] py-8 md:grid-cols-[minmax(180px,240px)_minmax(0,1fr)] md:gap-10 lg:py-9"
            >
              <div className="meta-text md:pt-0.5">
                {item.period ? (
                  <p className="uppercase tracking-[0.12em] text-[var(--text-primary)]">
                    {item.period}
                  </p>
                ) : null}
                <p className="mt-3">Leadership</p>
              </div>

              <div className="min-w-0">
                <div className="flex items-start gap-4">
                  <div className="min-w-0">
                    <h3 className="text-[clamp(1.0625rem,1rem+0.35vw,1.25rem)] font-semibold leading-[1.15] tracking-[-0.02em] text-[var(--text-primary)]">
                      {item.designation}
                    </h3>
                    <p className="mt-1 text-[0.9375rem] leading-[1.55] text-[var(--text-secondary)]">
                      {item.organization}
                    </p>
                  </div>
                </div>

                {item.summary ? (
                  <p className="mt-5 max-w-[48rem] text-[0.9375rem] leading-[1.78] text-[var(--text-primary)]">
                    {item.summary}
                  </p>
                ) : null}

                {item.responsibilities.length ? (
                  <ul className="mt-5 space-y-2">
                    {item.responsibilities.map((responsibility) => (
                      <li
                        key={responsibility}
                        className="flex gap-3 text-[0.9375rem] leading-[1.68] text-[var(--text-muted)]"
                      >
                        <span className="mt-[0.62rem] h-px w-3.5 shrink-0 bg-[var(--border-strong)]" aria-hidden />
                        <span>{responsibility}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
