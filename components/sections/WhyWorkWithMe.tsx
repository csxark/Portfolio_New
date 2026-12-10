'use client';

import { motion } from 'framer-motion';
import Reveal from '@/components/ui/Reveal';
import RevealText from '@/components/ui/RevealText';
import { whyWorkWithMe } from '@/lib/data';
import { useSafeReducedMotion } from '@/hooks/useSafeReducedMotion';

export default function WhyWorkWithMe() {
  const reduce = useSafeReducedMotion();

  return (
    <section id="why-work" className="section-anchor section-block">
      <div className="editorial-container">
        <Reveal>
          <p className="section-overline">06 / Why work with me</p>
          <h2 className="principle-section-title">A few working principles</h2>
          <p className="section-intro">What to expect when collaborating on a project, stated plainly.</p>
        </Reveal>

        <ol className="mt-12 border-t border-[var(--border)]">
          {whyWorkWithMe.map((item, index) => {
            const number = String(index + 1).padStart(2, '0');
            return (
              <li key={item.id} className="border-b border-[var(--border)] py-10 last:border-b-0 md:py-12">
                <Reveal delay={index * 0.05} amount={0.2}>
                  <motion.article
                    whileHover={reduce ? undefined : { x: 4 }}
                    transition={{ duration: 0.25, ease: 'easeOut' }}
                    className="grid grid-cols-[64px_1fr] items-start gap-x-4 md:grid-cols-[90px_1fr] md:gap-x-8"
                  >
                    <span className="meta-text shrink-0 tabular-nums text-right text-[var(--text-muted)]">
                      {number}
                    </span>
                    <div className="min-w-0">
                      <RevealText text={item.statement} as="h3" className="principle-heading" />
                      {item.detail ? (
                        <p className="mt-4 max-w-[850px] text-[0.9375rem] leading-[1.65] text-[var(--text-secondary)]">
                          {item.detail}
                        </p>
                      ) : null}
                    </div>
                  </motion.article>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
