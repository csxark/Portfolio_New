'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Award, Trophy, GitBranch, Users } from 'lucide-react';
import { useSafeReducedMotion } from '@/hooks/useSafeReducedMotion';

interface Achievement {
  id: string;
  title: string;
  organization: string;
  category: string;
  description: string;
  date: string;
  image_url: string;
  type: 'certification' | 'award';
}

interface AchievementTimelineProps {
  items: Achievement[];
}

const CATEGORY_ICON: Record<string, typeof Award> = {
  Awards: Award,
  Certifications: Trophy,
  'Open Source': GitBranch,
  Leadership: Users,
};

const CATEGORY_LABEL_COLOR: Record<string, string> = {
  Awards: 'var(--text-primary)',
  Certifications: 'var(--text-primary)',
  'Open Source': 'var(--text-secondary)',
  Leadership: 'var(--text-secondary)',
};

export default function AchievementTimeline({ items }: AchievementTimelineProps) {
  const reduce = useSafeReducedMotion();
  const sorted = [...items].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return (
    <section className="border-t border-[rgba(242,238,235,0.11)] pt-12 pb-8">
      <div className="mb-8 flex items-center gap-2">
        <span className="w-px h-5 border-[rgba(242,238,235,0.11)]" />
        <h3 className="text-[0.75rem] font-semibold uppercase tracking-[0.12em] text-[#A69D98]">
          Timeline
        </h3>
      </div>

      <ol className="grid grid-cols-[110px]_32px_minmax(0,1fr) gap-y-6 relative" role="list">
        {sorted.map((item, index) => {
          const year = new Date(item.date).getFullYear();
          const month = new Date(item.date).toLocaleDateString('en-US', { month: 'short' });
          const Icon = CATEGORY_ICON[item.category] ?? Award;
          const isLast = index === sorted.length - 1;

          return (
            <React.Fragment key={item.id}>
              {/* Column 1: Date */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: reduce ? 0 : 0.5,
                  delay: reduce ? 0 : index * 0.08,
                  ease: [0.25, 1, 0.5, 1],
                }}
                style={{ gridRow: `${index + 1}` }}
                className="z-10 text-right text-[#A69D98] font-medium text-[0.75rem] uppercase tracking-[0.05em] leading-none"
              >
                <p>{month}</p>
                <p className="text-[#F2EEEB] font-semibold text-[0.9rem] tracking-tight">{year}</p>
              </motion.div>

              {/* Column 2: Timeline rail */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: reduce ? 0 : 0.5,
                  delay: reduce ? 0 : index * 0.08,
                  ease: [0.25, 1, 0.5, 1],
                }}
                style={{ gridRow: `${index + 1}` }}
                className="z-10 relative group col-start-2"
              >
                {!isLast && (
                  <div className="absolute left-1/2 -translate-x-1/2 w-px top-0 bottom-0 border-[rgba(242,238,235,0.11)]" />
                )}
                <div
                  className="absolute left-1/2 -translate-x-1/2 top-0 w-3 h-3 rounded-full border-2 border-[#B85A45] bg-[#0B0B0D] transition-all duration-300 group-hover:border-[#CC725A] group-hover:ring-2 group-hover:ring-[#B85A45]/20 group-hover:ring-offset-2"
                />
              </motion.div>

              {/* Column 3: Achievement details */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: reduce ? 0 : 0.5,
                  delay: reduce ? 0 : index * 0.08,
                  ease: [0.25, 1, 0.5, 1],
                }}
                style={{ gridRow: `${index + 1}` }}
                className={`z-10 min-w-0 ${isLast ? 'pb-0' : 'pb-6'}`}
              >
                <div className="flex items-center gap-2 mb-1">
                  <Icon size={13} strokeWidth={1.5} className="text-[#A69D98]" aria-hidden />
                  <span
                    className="text-[0.6875rem] font-medium uppercase tracking-[0.06em]"
                    style={{ color: CATEGORY_LABEL_COLOR[item.category] ?? 'var(--text-secondary)' }}
                  >
                    {item.category}
                  </span>
                </div>
                <h4 className="text-[1rem] font-semibold text-[#F2EEEB] leading-none mb-2 group-hover:text-[#B85A45] transition-colors">
                  {item.title}
                </h4>
                <p className="text-[0.75rem] font-medium text-[#A69D98] uppercase tracking-[0.03em] mb-3">
                  {item.organization}
                </p>
                <p className="text-[0.875rem] leading-[1.65] text-[#A69D98] max-w-[48rem]">
                  {item.description}
                </p>
              </motion.div>
            </React.Fragment>
          );
        })}
      </ol>
    </section>
  );
}
