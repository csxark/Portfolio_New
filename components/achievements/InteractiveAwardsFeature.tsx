'use client';

import { useId, useMemo, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, Award, RotateCw, Trophy } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useSafeReducedMotion } from '@/hooks/useSafeReducedMotion';
import { EASE_OUT_QUART } from '@/lib/motion';
import {
  formatAchievementMonthYear,
  getAchievementYear,
  normalizeAchievements,
  type AchievementInput,
} from '@/lib/achievements';
import type { Achievement } from '@/types';

interface InteractiveAwardsFeatureProps {
  items: readonly AchievementInput[];
  onOpen: (item: Achievement) => void;
}

const DIAL_SIZE = 380;
const DIAL_CENTER = DIAL_SIZE / 2;
const TEXT_RING_RADIUS = 154;
const NODE_RING_RADIUS = 178;
const TICK_COUNT = 36;

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: Number((cx + r * Math.cos(rad)).toFixed(3)),
    y: Number((cy + r * Math.sin(rad)).toFixed(3)),
  };
}

export default function InteractiveAwardsFeature({
  items,
  onOpen,
}: InteractiveAwardsFeatureProps) {
  const reduce = useSafeReducedMotion();
  const ringPathId = useId();
  const [selectedYear, setSelectedYear] = useState<string>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeIndex, setActiveIndex] = useState<number>(0);

  const normalizedItems = useMemo(() => normalizeAchievements(items), [items]);

  const years = useMemo(() => {
    const unique = Array.from(
      new Set(
        normalizedItems
          .map((item) => getAchievementYear(item.date))
          .filter((year): year is string => Boolean(year)),
      ),
    ).sort((a, b) => Number(b) - Number(a));
    return ['all', ...unique];
  }, [normalizedItems]);

  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(
        normalizedItems
          .map((item) => item.category)
          .filter((cat): cat is string => Boolean(cat)),
      ),
    );
    return ['all', ...unique];
  }, [normalizedItems]);

  const filteredItems = useMemo(() => {
    return normalizedItems.filter((item) => {
      const itemYear = getAchievementYear(item.date);
      const yearMatch = selectedYear === 'all' || itemYear === selectedYear;
      const categoryMatch =
        selectedCategory === 'all' || item.category === selectedCategory;
      return yearMatch && categoryMatch;
    });
  }, [normalizedItems, selectedYear, selectedCategory]);

  const safeIndex =
    filteredItems.length > 0 ? Math.min(activeIndex, filteredItems.length - 1) : 0;
  const activeItem = filteredItems[safeIndex] ?? null;

  const stepAngle = filteredItems.length > 0 ? 360 / filteredItems.length : 0;
  const dialRotation = -(safeIndex * stepAngle);

  const handleYearChange = (year: string) => {
    setSelectedYear(year);
    setActiveIndex(0);
  };

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    setActiveIndex(0);
  };

  const step = (delta: number) => {
    if (filteredItems.length <= 1) return;
    setActiveIndex((prev) => {
      const base = Math.min(prev, filteredItems.length - 1);
      return (base + delta + filteredItems.length) % filteredItems.length;
    });
  };

  const circularText = useMemo(() => {
    if (!activeItem) return 'RECOGNITION · ARCHIVE · ';
    const year = getAchievementYear(activeItem.date);
    const parts = [activeItem.organization, activeItem.category, year].filter(Boolean);
    const joined = parts.join(' · ').toUpperCase();
    const safe = joined.length > 64 ? `${joined.slice(0, 61)}...` : joined;
    return `${safe} · `;
  }, [activeItem]);

  const ticks = useMemo(() => {
    return Array.from({ length: TICK_COUNT }, (_, i) => {
      const angle = (i * 360) / TICK_COUNT;
      const isMajor = i % 3 === 0;
      const inner = polarToCartesian(
        DIAL_CENTER,
        DIAL_CENTER,
        isMajor ? 124 : 128,
        angle,
      );
      const outer = polarToCartesian(DIAL_CENTER, DIAL_CENTER, 134, angle);
      return { i, inner, outer, isMajor };
    });
  }, []);

  const ringCirclePath = useMemo(() => {
    const r = TEXT_RING_RADIUS;
    return `M ${DIAL_CENTER}, ${DIAL_CENTER} m -${r}, 0 a ${r},${r} 0 1,1 ${r * 2},0 a ${r},${r} 0 1,1 -${r * 2},0`;
  }, []);

  if (normalizedItems.length === 0) return null;

  const formattedDate = activeItem ? formatAchievementMonthYear(activeItem.date) : '';

  return (
    <section
      aria-label="Interactive awards showcase"
      className="mt-10 border border-[var(--border)] bg-[color:color-mix(in_srgb,var(--surface)_45%,transparent)] backdrop-blur-sm"
    >
      {/* Filter toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border)] px-5 py-4 md:px-8">
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by year">
          <span className="meta-text mr-1 uppercase tracking-[0.12em] text-[var(--text-muted)]">
            Year
          </span>
          {years.map((year) => {
            const active = selectedYear === year;
            return (
              <button
                key={year}
                type="button"
                onClick={() => handleYearChange(year)}
                aria-pressed={active}
                className={cn(
                  'meta-text rounded-sm border px-2.5 py-1 uppercase tracking-[0.1em] transition-colors',
                  active
                    ? 'border-[var(--accent)] bg-[var(--accent-soft)] !text-[var(--text-primary)]'
                    : 'border-[var(--border)] text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]',
                )}
              >
                {year === 'all' ? 'All' : year}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by category">
          <span className="meta-text mr-1 uppercase tracking-[0.12em] text-[var(--text-muted)]">
            Track
          </span>
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => handleCategoryChange(cat)}
                aria-pressed={active}
                className={cn(
                  'meta-text rounded-sm border px-2.5 py-1 uppercase tracking-[0.1em] transition-colors',
                  active
                    ? 'border-[var(--accent)] bg-[var(--accent-soft)] !text-[var(--text-primary)]'
                    : 'border-[var(--border)] text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]',
                )}
              >
                {cat === 'all' ? 'All' : cat}
              </button>
            );
          })}
        </div>
      </div>

      {filteredItems.length === 0 || !activeItem ? (
        <div className="flex flex-col items-center justify-center gap-3 px-6 py-16 text-center">
          <p className="text-[0.9375rem] text-[var(--text-secondary)]">
            No recognitions match both filters ({selectedYear} / {selectedCategory}).
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedYear('all');
              setSelectedCategory('all');
              setActiveIndex(0);
            }}
            className="meta-text editorial-link"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="grid items-stretch lg:grid-cols-[minmax(0,440px)_minmax(0,1fr)]">
          {/* Left: Interactive circular dial */}
          <div className="relative flex flex-col items-center justify-center border-b border-[var(--border)] p-6 sm:p-8 lg:border-b-0 lg:border-r">
            <div className="mb-4 flex w-full items-center justify-between">
              <span className="meta-text inline-flex items-center gap-1.5 uppercase tracking-[0.14em] text-[var(--text-muted)]">
                <RotateCw size={12} strokeWidth={1.5} aria-hidden />
                Interactive Dial
              </span>
              <span className="meta-text tabular-nums text-[var(--text-secondary)]">
                {String(safeIndex + 1).padStart(2, '0')} /{' '}
                {String(filteredItems.length).padStart(2, '0')}
              </span>
            </div>

            <div
              className="relative aspect-square w-full max-w-[360px] select-none"
              onKeyDown={(e) => {
                if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
                  e.preventDefault();
                  step(1);
                } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
                  e.preventDefault();
                  step(-1);
                }
              }}
            >
              {/* Rotating circular text + precision ticks */}
              <motion.svg
                viewBox={`0 0 ${DIAL_SIZE} ${DIAL_SIZE}`}
                aria-hidden="true"
                animate={{ rotate: reduce ? 0 : dialRotation }}
                transition={
                  reduce
                    ? { duration: 0 }
                    : { type: 'spring', stiffness: 120, damping: 20, mass: 0.9 }
                }
                className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
              >
                <defs>
                  <path id={ringPathId} d={ringCirclePath} />
                </defs>
                <circle
                  cx={DIAL_CENTER}
                  cy={DIAL_CENTER}
                  r={134}
                  fill="none"
                  stroke="var(--border)"
                  strokeWidth="1"
                />
                {ticks.map((tick) => (
                  <line
                    key={tick.i}
                    x1={tick.inner.x}
                    y1={tick.inner.y}
                    x2={tick.outer.x}
                    y2={tick.outer.y}
                    stroke={tick.isMajor ? 'var(--accent)' : 'var(--border-strong)'}
                    strokeOpacity={tick.isMajor ? 0.75 : 0.6}
                    strokeWidth={tick.isMajor ? 1.4 : 1}
                  />
                ))}
                <text
                  fill="var(--text-secondary)"
                  fontSize="10.2"
                  fontFamily="var(--font-mono), monospace"
                  letterSpacing="2.4"
                >
                  <textPath href={`#${ringPathId}`} startOffset="0%">
                    {circularText}
                  </textPath>
                </text>
              </motion.svg>

              {/* Fixed outer ring + clickable station nodes */}
              <svg
                viewBox={`0 0 ${DIAL_SIZE} ${DIAL_SIZE}`}
                className="relative h-full w-full overflow-visible"
                role="img"
                aria-label={`Recognition dial showing ${activeItem.title}`}
              >
                {/* Outer perimeter ring */}
                <circle
                  cx={DIAL_CENTER}
                  cy={DIAL_CENTER}
                  r={NODE_RING_RADIUS}
                  fill="none"
                  stroke="var(--border)"
                  strokeWidth="1"
                  strokeDasharray="3 5"
                />

                {/* Top active pointer */}
                <polygon
                  points={`${DIAL_CENTER},4 ${DIAL_CENTER - 5},13 ${DIAL_CENTER + 5},13`}
                  fill="var(--accent)"
                />

                {/* Radial station nodes */}
                {filteredItems.map((item, idx) => {
                  const angle = idx * stepAngle;
                  const pos = polarToCartesian(
                    DIAL_CENTER,
                    DIAL_CENTER,
                    NODE_RING_RADIUS,
                    angle,
                  );
                  const isActive = idx === safeIndex;
                  return (
                    <g
                      key={item.id}
                      onClick={() => setActiveIndex(idx)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setActiveIndex(idx);
                        }
                      }}
                      role="button"
                      tabIndex={0}
                      aria-label={`Select ${item.title}`}
                      aria-pressed={isActive}
                      className="cursor-pointer focus:outline-none"
                    >
                      <title>{item.title}</title>
                      <circle cx={pos.x} cy={pos.y} r={14} fill="transparent" />
                      <circle
                        cx={pos.x}
                        cy={pos.y}
                        r={isActive ? 6.5 : 4}
                        fill={isActive ? 'var(--accent)' : 'var(--bg-base)'}
                        stroke={isActive ? 'var(--accent)' : 'var(--border-strong)'}
                        strokeWidth={1.5}
                      />
                    </g>
                  );
                })}
              </svg>

              {/* Center circular medallion preview */}
              <button
                type="button"
                onClick={() => onOpen(activeItem)}
                aria-label={`Open full certificate for ${activeItem.title}`}
                className="group absolute left-1/2 top-1/2 flex h-[54%] w-[54%] -translate-x-1/2 -translate-y-1/2 items-center justify-center overflow-hidden rounded-full border border-[var(--border-strong)] bg-[var(--bg-base)] p-3 shadow-[0_18px_45px_-20px_rgba(0,0,0,0.85)] transition-colors hover:border-[var(--accent)]"
              >
                <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-[#F1EEE7]">
                  {activeItem.image_url ? (
                    <Image
                      src={activeItem.image_url}
                      alt={activeItem.title}
                      fill
                      sizes="220px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <Award size={36} strokeWidth={1.25} className="text-[#233d4d]" aria-hidden />
                  )}
                </div>
                <span className="pointer-events-none absolute inset-x-0 bottom-2 mx-auto w-fit rounded-full border border-[var(--border)] bg-[var(--nav-bg)] px-2.5 py-0.5 meta-text text-[0.625rem] uppercase tracking-[0.12em] !text-[var(--text-primary)] opacity-0 transition-opacity group-hover:opacity-100">
                  Inspect
                </span>
              </button>
            </div>

            {/* Dial navigation controls */}
            <div className="mt-5 flex items-center gap-3">
              <button
                type="button"
                onClick={() => step(-1)}
                disabled={filteredItems.length <= 1}
                aria-label="Previous recognition"
                className="inline-flex h-9 w-9 items-center justify-center border border-[var(--border)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--text-primary)] disabled:opacity-40"
              >
                <ArrowLeft size={15} strokeWidth={1.5} aria-hidden />
              </button>
              <span className="meta-text px-2 uppercase tracking-[0.12em] text-[var(--text-muted)]">
                Rotate selection
              </span>
              <button
                type="button"
                onClick={() => step(1)}
                disabled={filteredItems.length <= 1}
                aria-label="Next recognition"
                className="inline-flex h-9 w-9 items-center justify-center border border-[var(--border)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--text-primary)] disabled:opacity-40"
              >
                <ArrowRight size={15} strokeWidth={1.5} aria-hidden />
              </button>
            </div>
          </div>

          {/* Right: Active recognition details + quick index selector */}
          <div className="flex flex-col justify-between p-6 sm:p-8 md:p-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeItem.id}
                initial={reduce ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: reduce ? 0 : 0.28, ease: EASE_OUT_QUART }}
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-sm border border-[color:color-mix(in_srgb,var(--accent)_40%,transparent)] bg-[color:color-mix(in_srgb,var(--accent)_10%,transparent)] px-2.5 py-0.5 meta-text uppercase tracking-[0.1em] !text-[var(--accent)]">
                    {activeItem.type.toLowerCase().includes('award') ? (
                      <Award size={12} strokeWidth={1.5} aria-hidden />
                    ) : (
                      <Trophy size={12} strokeWidth={1.5} aria-hidden />
                    )}
                    {activeItem.category}
                  </span>
                  {formattedDate ? (
                    <span className="meta-text uppercase tracking-[0.12em]">
                      {formattedDate}
                    </span>
                  ) : null}
                </div>

                <h2 className="mt-5 text-[clamp(1.625rem,2.5vw,2.375rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-[var(--text-primary)] text-balance">
                  {activeItem.title}
                </h2>
                {activeItem.organization ? (
                  <p className="mt-2 meta-text uppercase tracking-[0.12em] text-[var(--text-secondary)]">
                    {activeItem.organization}
                  </p>
                ) : null}

                {activeItem.description ? (
                  <p className="mt-5 max-w-[40rem] body-lead text-[0.95rem]">
                    {activeItem.description}
                  </p>
                ) : null}

                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onOpen(activeItem)}
                    className="inline-flex items-center gap-2 border border-[var(--text-primary)] bg-[var(--text-primary)] px-4 py-2 text-[0.8125rem] font-medium text-[var(--bg-base)] transition-colors hover:border-[var(--accent-hover)] hover:bg-[var(--accent-hover)]"
                  >
                    View certificate
                    <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden />
                  </button>
                  {activeItem.credentialId ? (
                    <span className="meta-text text-[var(--text-muted)]">
                      ID: {activeItem.credentialId}
                    </span>
                  ) : null}
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Interactive list selector synced with dial */}
            <div className="mt-8 border-t border-[var(--border)] pt-5">
              <p className="meta-text mb-3 uppercase tracking-[0.12em] text-[var(--text-muted)]">
                Index ({filteredItems.length})
              </p>
              <div className="grid max-h-[260px] gap-1.5 overflow-y-auto pr-1 sm:grid-cols-2">
                {filteredItems.map((item, idx) => {
                  const selected = idx === safeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={cn(
                        'flex items-baseline gap-2.5 rounded-sm border px-3 py-2 text-left transition-colors',
                        selected
                          ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--text-primary)]'
                          : 'border-transparent text-[var(--text-secondary)] hover:border-[var(--border)] hover:bg-[var(--surface-subtle)] hover:text-[var(--text-primary)]',
                      )}
                    >
                      <span className="meta-text shrink-0 tabular-nums text-[var(--accent)]">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="truncate text-[0.8125rem] font-medium">
                        {item.title}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
