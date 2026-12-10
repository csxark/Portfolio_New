'use client';

import Image from 'next/image';
import { Award, Trophy } from 'lucide-react';
import { motion } from 'framer-motion';
import { getAchievementYear } from '@/lib/achievements';
import type { Achievement } from '@/types';

interface FeaturedAchievementProps {
  item: Achievement;
  index: number;
}

export default function FeaturedAchievement({ item, index }: FeaturedAchievementProps) {
  const Icon = item.type.toLowerCase().includes('award') ? Award : Trophy;
  const year = getAchievementYear(item.date);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.25, 1, 0.5, 1] }}
      className="relative flex flex-col lg:flex-row gap-0 overflow-hidden border border-[var(--border)] bg-[var(--surface-subtle)] rounded-xl shadow-[0_20px_40px_-12px_rgba(0,0,0,0.35)]"
    >
      <div className="relative flex-1 min-w-[280px] min-h-[240px] lg:w-[42%] overflow-hidden bg-[var(--bg-base)] flex items-center justify-center">
        {item.image_url ? (
          <Image
            src={item.image_url}
            alt={item.title}
            fill
            className="object-cover p-0"
            sizes="(min-width: 1024px) 420px, 100vw"
          />
        ) : (
          <Icon size={40} strokeWidth={1.25} className="text-[var(--text-muted)]" aria-hidden />
        )}
      </div>
      <div className="flex-1 flex flex-col justify-center p-6 lg:p-10 min-w-[280px]">
        <div className="flex flex-col lg:flex-row lg:items-start lg:gap-4 mb-5">
          <div className="inline-flex items-center gap-2 rounded-md border px-2.5 py-0.5 text-[var(--accent)] font-semibold tracking-tight uppercase border-[color:color-mix(in_srgb,var(--accent)_40%,transparent)] bg-[color:color-mix(in_srgb,var(--accent)_10%,transparent)]">
            <Icon size={11} strokeWidth={1.5} aria-hidden />
            {item.category}
          </div>
          <span className="mt-2 lg:mt-0 lg:ml-auto text-[0.8rem] font-medium tracking-[0.05em] text-[var(--text-muted)] uppercase">
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>
        <h2 className="text-[1.5rem] font-semibold tracking-tight text-[var(--text-primary)] leading-[1.2] mb-4">
          {item.title}
        </h2>
        {item.description ? (
          <p className="mb-6 text-[0.9rem] leading-[1.75] text-[var(--text-secondary)] max-w-[42rem]">
            {item.description}
          </p>
        ) : null}
        <div className="flex flex-col gap-3">
          {item.organization ? (
            <div className="flex items-center gap-3 text-[0.8rem]">
              <span className="text-[var(--text-muted)] uppercase tracking-[0.08em] font-medium">Organization</span>
              <span className="text-[var(--text-primary)]">{item.organization}</span>
            </div>
          ) : null}
          {year ? (
            <div className="flex items-center gap-3 text-[0.8rem]">
              <span className="text-[var(--text-muted)] uppercase tracking-[0.08em] font-medium">Year</span>
              <span className="text-[var(--text-primary)]">{year}</span>
            </div>
          ) : null}
        </div>
      </div>
    </motion.div>
  );
}
