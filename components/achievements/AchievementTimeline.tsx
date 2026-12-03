'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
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
  onOpen: (item: Achievement) => void;
}

export default function AchievementTimeline({ items, onOpen }: AchievementTimelineProps) {
  const reduce = useSafeReducedMotion();
  const sorted = [...items].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return (
    <section className="border-t border-[rgba(242,238,235,0.11)] pt-12 pb-8 relative">
      {/* Continuous mobile rail along the left edge */}
      <div className="md:hidden absolute left-[44px] top-0 bottom-[4px] w-[1px] border-[rgba(242,238,235,0.11)]" />

      <ol className="gap-y-8 md:gap-y-10 relative" role="list">
        {sorted.map((item, index) => {
          const date = new Date(item.date);
          const month = date.toLocaleDateString('en-US', { month: 'short' }).toUpperCase();
          const year = date.getFullYear();
          const isLast = index === sorted.length - 1;

          return (
            <li key={item.id} className="relative">
              {/* Internal layout: desktop 3-col grid, mobile stacked column */}
              <div
                className="grid gap-x-4 gap-y-2 items-start relative md:grid-cols-[90px]_32px_1fr"
              >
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
                  className="z-10 text-right leading-none"
                >
                  <p className="text-[0.7rem] font-medium uppercase tracking-[0.05em] text-[#A69D98]">
                    {month}
                  </p>
                  <p className="text-[0.95rem] font-semibold text-[#F2EEEB] tracking-tight">
                    {year}
                  </p>
                </motion.div>

                {/* Column 2: Timeline rail (desktop) */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: reduce ? 0 : 0.5,
                    delay: reduce ? 0 : index * 0.08,
                    ease: [0.25, 1, 0.5, 1],
                  }}
                  className="z-10 relative hidden md:block"
                >
                  {!isLast && (
                    <div className="absolute left-1/2 -translate-x-1/2 w-[1px] top-0 bottom-0 border-[rgba(242,238,235,0.11)]" />
                  )}
                  <div
                    className="absolute left-1/2 -translate-x-1/2 top-[4px] w-3 h-3 rounded-full border-2 border-[#B85A45] bg-[#0B0B0D]"
                  />
                </motion.div>

                {/* Column 3: Achievement details + certificate preview */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: reduce ? 0 : 0.5,
                    delay: reduce ? 0 : index * 0.08,
                    ease: [0.25, 1, 0.5, 1],
                  }}
                  className="z-10 min-w-0 group relative md:pl-6"
                  onClick={() => onOpen(item)}
                >
                  {/* Mobile milestone marker on the left rail */}
                  <div
                    className="md:hidden absolute left-[40px] top-[10px] w-3 h-3 rounded-full border-2 border-[#B85A45] bg-[#0B0B0D]"
                  />

                  <div className="mb-2">
                    <span
                      className="inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-[#B85A45] text-[0.65rem] font-medium uppercase tracking-[0.08em] border-[#B85A45]/40 bg-[#B85A45]/10"
                    >
                      {item.category}
                    </span>
                  </div>
                  <h3 className="text-[1rem] font-semibold text-[#F2EEEB] leading-none mb-1 group-hover:text-[#B85A45] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-[0.78rem] font-medium text-[#A69D98] uppercase tracking-[0.03em] mb-3">
                    {item.organization}
                  </p>
                  <p className="text-[0.85rem] leading-[1.65] text-[#A69D98] max-w-[650px] mb-5">
                    {item.description}
                  </p>
                  <div
                    className="relative inline-block border border-[rgba(242,238,235,0.11)] bg-[#141315]/50 rounded-sm overflow-hidden cursor-pointer"
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpen(item);
                    }}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onOpen(item);
                      }
                    }}
                    aria-label={`View ${item.title} certificate`}
                  >
                    <Image
                      src={item.image_url}
                      alt={`Certificate: ${item.title} issued by ${item.organization}`}
                      width={240}
                      height={320}
                      className="object-contain block max-w-[240px] max-h-[300px] mx-auto"
                      sizes="(min-width: 1024px) 240px, (min-width: 768px) 200px, 100vw"
                      loading="lazy"
                    />
                  </div>
                </motion.div>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
