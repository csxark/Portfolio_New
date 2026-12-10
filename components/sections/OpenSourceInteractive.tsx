'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';
import { MOTION } from '@/lib/motion';
import { cn } from '@/lib/utils';
import type { OpenSourceItem } from '@/types';

const ROLE_LABELS: Record<OpenSourceItem['type'], string> = {
  'project-admin': 'Project Admin',
  maintainer: 'Maintainer',
  contribution: 'Contributor',
  award: 'Recognition',
};

export default function OpenSourceInteractive({
  items,
}: {
  items: readonly OpenSourceItem[];
}) {
  const [activeFilter, setActiveFilter] = useState<'all' | OpenSourceItem['type']>('all');

  const filterTabs = useMemo(() => {
    const typesPresent = Array.from(new Set(items.map((item) => item.type)));
    return [
      { id: 'all' as const, label: 'All', count: items.length },
      ...typesPresent.map((t) => ({
        id: t,
        label: ROLE_LABELS[t] ?? t,
        count: items.filter((item) => item.type === t).length,
      })),
    ];
  }, [items]);

  const visibleItems = useMemo(() => {
    if (activeFilter === 'all') return items;
    return items.filter((item) => item.type === activeFilter);
  }, [items, activeFilter]);

  return (
    <div className="min-w-0">
      <div
        className="mb-4 flex flex-wrap items-center gap-2 border-b border-[var(--border)] pb-4"
        role="tablist"
        aria-label="Filter open-source roles"
      >
        {filterTabs.map((tab) => {
          const active = activeFilter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveFilter(tab.id)}
              className={cn(
                'meta-text inline-flex items-center gap-1.5 rounded-sm border px-2.5 py-1 uppercase tracking-[0.1em] transition-colors',
                active
                  ? 'border-[var(--accent)] bg-[var(--accent-soft)] !text-[var(--text-primary)]'
                  : 'border-[var(--border)] text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]',
              )}
            >
              <span>{tab.label}</span>
              <span className="tabular-nums opacity-75">{tab.count}</span>
            </button>
          );
        })}
      </div>

      <div>
        {visibleItems.map((item, index) => {
          const isTodo =
            item.title.toLowerCase().includes('todo') ||
            item.description.toLowerCase().includes('todo');
          return (
            <Reveal
              key={item.id}
              as="article"
              y={MOTION.ySmall}
              delay={Math.min(index, 4) * MOTION.stagger.group}
              className="grid gap-3 border-b border-[var(--border)] py-6 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-start sm:gap-8"
            >
              <div className="min-w-0">
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <span
                    className={cn(
                      'meta-text inline-flex items-center rounded-sm border px-2 py-0.5 text-[0.625rem] uppercase tracking-[0.1em]',
                      item.type === 'project-admin' || item.type === 'maintainer'
                        ? 'border-[color:color-mix(in_srgb,var(--accent)_45%,transparent)] bg-[color:color-mix(in_srgb,var(--accent)_10%,transparent)] !text-[var(--accent)]'
                        : 'border-[var(--border)] text-[var(--text-secondary)]',
                    )}
                  >
                    {ROLE_LABELS[item.type] ?? item.type}
                  </span>
                </div>
                <h3 className="text-[1.0625rem] font-semibold leading-[1.25] tracking-[-0.018em] text-[var(--text-primary)]">
                  {item.title}
                </h3>
                <p className="mt-2 max-w-[46rem] text-[0.9375rem] leading-[1.72] text-[var(--text-muted)]">
                  {item.description}
                </p>
                {item.url ? (
                  item.url.startsWith('/') ? (
                    <Link
                      href={item.url}
                      className="meta-text editorial-link mt-3 inline-flex items-center gap-1.5"
                    >
                      {isTodo ? 'Reference (if available)' : 'View recognition'}
                      <ArrowUpRight size={13} strokeWidth={1.5} aria-hidden />
                    </Link>
                  ) : (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="meta-text editorial-link mt-3 inline-flex items-center gap-1.5"
                    >
                      {isTodo ? 'Reference (if available)' : 'Reference'}
                      <ArrowUpRight size={13} strokeWidth={1.5} aria-hidden />
                    </a>
                  )
                ) : null}
              </div>
              <p className="meta-text shrink-0 sm:text-right">{item.period}</p>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}
