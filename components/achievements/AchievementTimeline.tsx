'use client';

import React, { useMemo } from 'react';
import Image from 'next/image';
import { Award } from 'lucide-react';
import { motion } from 'framer-motion';
import { useSafeReducedMotion } from '@/hooks/useSafeReducedMotion';
import {
  getAchievementMonth,
  getAchievementYear,
  sortAchievements,
  type AchievementInput,
} from '@/lib/achievements';
import type { Achievement } from '@/types';

interface AchievementTimelineProps {
  items: readonly AchievementInput[];
  onOpen: (item: Achievement) => void;
}

export default function AchievementTimeline({ items, onOpen }: AchievementTimelineProps) {
  const reduce = useSafeReducedMotion();
  const sorted = useMemo(() => sortAchievements(items), [items]);

  if (sorted.length === 0) {
    return (
      <section className="border-t border-[var(--border)] pt-10 pb-8">
        <p className="meta-text text-[var(--text-muted)]">No recognitions listed yet.</p>
      </section>
    );
  }

  return (
    <section className="border-t border-[var(--border)] pt-12 pb-8 relative">
      {/* Continuous mobile rail along the left edge */}
      <div className="md:hidden absolute left-[11px] top-12 bottom-8 w-px bg-[var(--border)]" aria-hidden="true" />

      <ol className="flex flex-col gap-y-10 md:gap-y-12 relative" role="list">
        {sorted.map((item, index) => {
          const month = getAchievementMonth(item.date);
          const year = getAchievementYear(item.date);
          const isLast = index === sorted.length - 1;
          const animDelay = reduce ? 0 : Math.min(index, 6) * 0.06;

          return (
            <li key={item.id} className="relative pl-9 md:pl-0">
              {/* Mobile milestone marker on the left rail */}
              <div
                className="md:hidden absolute left-[6px] top-[5px] z-10 h-3 w-3 rounded-full border-2 border-[var(--accent)] bg-[var(--bg-base)]"
                aria-hidden="true"
              />

              {/* Internal layout: desktop 3-col grid, mobile stacked column */}
              <div className="grid gap-x-4 gap-y-2 items-start relative md:grid-cols-[90px_32px_1fr]">
                {/* Column 1: Date */}
                <motion.div
                  initial={reduce ? false : { opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{
                    duration: reduce ? 0 : 0.45,
                    delay: animDelay,
                    ease: [0.25, 1, 0.5, 1],
                  }}
                  className="z-10 text-left md:text-right leading-none"
                >
                  {month ? (
                    <p className="text-[0.7rem] font-medium uppercase tracking-[0.05em] text-[var(--text-muted)]">
                      {month}
                    </p>
                  ) : null}
                  {year ? (
                    <p className="text-[0.95rem] font-semibold text-[var(--text-primary)] tracking-tight mt-0.5">
                      {year}
                    </p>
                  ) : null}
                </motion.div>

                {/* Column 2: Timeline rail (desktop) */}
                <motion.div
                  initial={reduce ? false : { opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{
                    duration: reduce ? 0 : 0.45,
                    delay: animDelay,
                    ease: [0.25, 1, 0.5, 1],
                  }}
                  className="z-10 relative hidden md:block self-stretch"
                  aria-hidden="true"
                >
                  {!isLast && (
                    <div className="absolute left-1/2 -translate-x-1/2 w-px top-4 -bottom-12 bg-[var(--border)]" />
                  )}
                  <div className="absolute left-1/2 -translate-x-1/2 top-[4px] w-3 h-3 rounded-full border-2 border-[var(--accent)] bg-[var(--bg-base)]" />
                </motion.div>

                {/* Column 3: Achievement details + certificate preview */}
                <motion.div
                  initial={reduce ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{
                    duration: reduce ? 0 : 0.45,
                    delay: animDelay,
                    ease: [0.25, 1, 0.5, 1],
                  }}
                  className="z-10 min-w-0 relative md:pl-6"
                >
                  <button
                    type="button"
                    onClick={() => onOpen(item)}
                    className="group block w-full text-left focus-visible:outline-none"
                    aria-label={`View ${item.title} certificate`}
                  >
                    <div className="mb-2">
                      <span className="inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-[var(--accent)] text-[0.65rem] font-medium uppercase tracking-[0.08em] border-[color:color-mix(in_srgb,var(--accent)_40%,transparent)] bg-[color:color-mix(in_srgb,var(--accent)_10%,transparent)]">
                        {item.category}
                      </span>
                    </div>
                    <h3 className="text-[1rem] font-semibold text-[var(--text-primary)] leading-snug mb-1 group-hover:text-[var(--accent)] transition-colors">
                      {item.title}
                    </h3>
                    {item.organization ? (
                      <p className="text-[0.78rem] font-medium text-[var(--text-secondary)] uppercase tracking-[0.03em] mb-3">
                        {item.organization}
                      </p>
                    ) : null}
                    {item.description ? (
                      <p className="text-[0.85rem] leading-[1.65] text-[var(--text-muted)] max-w-[650px] mb-5">
                        {item.description}
                      </p>
                    ) : null}
                    {item.image_url ? (
                      <div className="relative inline-block border border-[var(--border)] bg-[var(--surface-subtle)] rounded-sm overflow-hidden transition-colors group-hover:border-[var(--accent)]/60">
                        <Image
                          src={item.image_url}
                          alt={`Certificate: ${item.title}${item.organization ? ` issued by ${item.organization}` : ''}`}
                          width={240}
                          height={320}
                          className="object-contain block max-w-[240px] max-h-[300px] mx-auto"
                          sizes="(min-width: 1024px) 240px, (min-width: 768px) 200px, 100vw"
                          loading="lazy"
                        />
                      </div>
                    ) : (
                      <div className="inline-flex items-center gap-2 border border-[var(--border)] bg-[var(--surface-subtle)] px-4 py-3 meta-text rounded-sm transition-colors group-hover:border-[var(--accent)]/60">
                        <Award size={14} strokeWidth={1.5} aria-hidden />
                        Inspect details
                      </div>
                    )}
                  </button>
                </motion.div>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
