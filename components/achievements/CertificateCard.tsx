'use client';

import Image from 'next/image';
import { Calendar, Award, Trophy } from 'lucide-react';
import { motion } from 'framer-motion';
import { getAchievementYear } from '@/lib/achievements';
import type { Achievement } from '@/types';

interface CertificateCardProps {
  item: Achievement;
  index: number;
  onSelect: (item: Achievement) => void;
}

export default function CertificateCard({ item, index, onSelect }: CertificateCardProps) {
  const Icon = item.type.toLowerCase().includes('award') ? Award : Trophy;
  const year = getAchievementYear(item.date);

  return (
    <motion.button
      type="button"
      onClick={() => onSelect(item)}
      aria-label={`View ${item.title} details`}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.45, delay: Math.min(index, 8) * 0.04, ease: [0.25, 1, 0.5, 1] }}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.98 }}
      className="group flex flex-col overflow-hidden border border-[var(--border)] bg-[var(--surface-subtle)] rounded-xl shadow-sm transition-all duration-300 hover:border-[var(--accent)]/60 hover:bg-[var(--surface)] text-left"
    >
      {/* Card header: category badge */}
      <div className="p-4">
        <span className="inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-[var(--accent)] text-[0.7rem] font-semibold tracking-tight uppercase border-[color:color-mix(in_srgb,var(--accent)_40%,transparent)] bg-[color:color-mix(in_srgb,var(--accent)_10%,transparent)]">
          <Icon size={10} strokeWidth={1.5} aria-hidden />
          {item.category}
        </span>
      </div>

      {/* Certificate preview */}
      <div className="relative flex-1 min-h-[180px] w-full overflow-hidden bg-[var(--bg-base)] flex items-center justify-center">
        {item.image_url ? (
          <Image
            src={item.image_url}
            alt={item.title}
            fill
            className="object-cover p-0"
            sizes="(min-width: 1024px) 320px, (min-width: 768px) 48vw, 100vw"
          />
        ) : (
          <Icon size={32} strokeWidth={1.25} className="text-[var(--text-muted)]" aria-hidden />
        )}
      </div>

      {/* Information footer */}
      <div className="p-4 w-full flex-1 flex flex-col">
        <h3 className="text-[0.95rem] font-semibold tracking-[-0.01em] text-[var(--text-primary)] line-clamp-2 group-hover:text-[var(--accent)] transition-colors mb-2">
          {item.title}
        </h3>
        {item.organization ? (
          <p className="mt-0.5 text-[0.75rem] text-[var(--text-secondary)] uppercase tracking-[0.05em] font-medium mb-auto">
            {item.organization}
          </p>
        ) : null}
        <div className="mt-auto pt-3 border-t border-[var(--border)] flex items-center justify-between">
          <span className="flex items-center gap-1 text-[0.7rem] text-[var(--text-muted)]">
            <Calendar size={11} strokeWidth={1.5} aria-hidden />
            {year ?? '—'}
          </span>
          <span className="text-[0.7rem] text-[var(--text-muted)]">View</span>
        </div>
      </div>
    </motion.button>
  );
}
