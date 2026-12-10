'use client';

import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  type PanInfo,
} from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  Pause,
  Play,
  RotateCw,
  Trophy,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { usePageVisible } from '@/hooks/usePageVisible';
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
  autoAdvanceMs?: number;
}

const DIAL_SIZE = 380;
const DIAL_CENTER = DIAL_SIZE / 2;
const TEXT_RING_RADIUS = 154;
const NODE_RING_RADIUS = 178;
const PROGRESS_RING_RADIUS = 114;
const PROGRESS_RING_CIRCUMFERENCE = 2 * Math.PI * PROGRESS_RING_RADIUS;
const TICK_COUNT = 36;
const DEFAULT_AUTO_ADVANCE_MS = 4500;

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
  autoAdvanceMs = DEFAULT_AUTO_ADVANCE_MS,
}: InteractiveAwardsFeatureProps) {
  const reduce = useSafeReducedMotion();
  const pageVisible = usePageVisible();
  const ringPathId = useId();

  const [selectedYear, setSelectedYear] = useState<string>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [dialRotation, setDialRotation] = useState<number>(0);
  const [autoPlay, setAutoPlay] = useState<boolean>(true);
  const [isHovered, setIsHovered] = useState<boolean>(false);

  const didSwipeRef = useRef(false);

  // 3D pointer tilt motion values for the center medallion
  const rawTiltX = useMotionValue(0);
  const rawTiltY = useMotionValue(0);
  const tiltX = useSpring(rawTiltX, { stiffness: 180, damping: 22 });
  const tiltY = useSpring(rawTiltY, { stiffness: 180, damping: 22 });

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

  const total = filteredItems.length;
  const safeIndex = total > 0 ? Math.min(activeIndex, total - 1) : 0;
  const activeItem = filteredItems[safeIndex] ?? null;
  const stepAngle = total > 0 ? 360 / total : 0;

  const selectIndex = useCallback(
    (nextIdx: number, explicitDelta?: 1 | -1) => {
      if (total <= 1) return;
      const wrapped = ((nextIdx % total) + total) % total;
      if (wrapped === safeIndex) return;

      let deltaSteps = wrapped - safeIndex;
      if (explicitDelta === 1 && deltaSteps <= 0) {
        deltaSteps += total;
      } else if (explicitDelta === -1 && deltaSteps >= 0) {
        deltaSteps -= total;
      } else if (!explicitDelta) {
        if (deltaSteps > total / 2) deltaSteps -= total;
        if (deltaSteps < -total / 2) deltaSteps += total;
      }

      setDirection(deltaSteps >= 0 ? 1 : -1);
      setActiveIndex(wrapped);
      setDialRotation((prev) => prev - deltaSteps * stepAngle);
    },
    [safeIndex, stepAngle, total],
  );

  const step = useCallback(
    (delta: 1 | -1) => {
      selectIndex(safeIndex + delta, delta);
    },
    [safeIndex, selectIndex],
  );

  const handleYearChange = (year: string) => {
    setSelectedYear(year);
    setActiveIndex(0);
    setDialRotation(0);
  };

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    setActiveIndex(0);
    setDialRotation(0);
  };

  const isAutoRunning =
    autoPlay && !isHovered && !reduce && pageVisible && total > 1;

  useEffect(() => {
    if (!isAutoRunning) return;
    const timer = window.setTimeout(() => {
      step(1);
    }, autoAdvanceMs);
    return () => window.clearTimeout(timer);
  }, [isAutoRunning, autoAdvanceMs, safeIndex, step]);

  const handleDialPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduce) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    rawTiltY.set(nx * 18);
    rawTiltX.set(-ny * 18);
  };

  const handleDialPointerLeave = () => {
    rawTiltX.set(0);
    rawTiltY.set(0);
  };

  const handleSwipeEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo,
  ) => {
    if (total <= 1) return;
    const swipedLeft = info.offset.x < -42 || info.velocity.x < -280;
    const swipedRight = info.offset.x > 42 || info.velocity.x > 280;
    if (swipedLeft || swipedRight) {
      didSwipeRef.current = true;
      step(swipedLeft ? 1 : -1);
      window.setTimeout(() => {
        didSwipeRef.current = false;
      }, 150);
    }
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
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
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

      {/* Evident auto-advance progress rail */}
      {total > 1 ? (
        <div
          aria-hidden="true"
          className="relative h-[2px] w-full overflow-hidden bg-[var(--border)]"
        >
          {isAutoRunning ? (
            <motion.div
              key={`bar-${activeItem?.id ?? 'none'}-${selectedYear}-${selectedCategory}`}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: autoAdvanceMs / 1000, ease: 'linear' }}
              style={{ transformOrigin: 'left center' }}
              className="h-full w-full bg-[var(--accent)]"
            />
          ) : (
            <div
              className="h-full bg-[var(--accent)]/55 transition-all duration-300"
              style={{ width: `${((safeIndex + 1) / total) * 100}%` }}
            />
          )}
        </div>
      ) : null}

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
              setDialRotation(0);
            }}
            className="meta-text editorial-link"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="grid items-stretch lg:grid-cols-[minmax(0,440px)_minmax(0,1fr)]">
          {/* Left: Interactive 3D circular dial */}
          <div className="relative flex flex-col items-center justify-center border-b border-[var(--border)] p-6 sm:p-8 lg:border-b-0 lg:border-r">
            <div className="mb-4 flex w-full items-center justify-between gap-2">
              <span className="meta-text inline-flex items-center gap-1.5 uppercase tracking-[0.14em] text-[var(--text-muted)]">
                <RotateCw
                  size={12}
                  strokeWidth={1.5}
                  className={isAutoRunning ? 'animate-[spin_9s_linear_infinite] text-[var(--accent)]' : undefined}
                  aria-hidden
                />
                {isAutoRunning
                  ? 'Auto Cycling'
                  : autoPlay && isHovered
                    ? 'Paused on Hover'
                    : 'Manual Dial'}
              </span>
              <span className="meta-text tabular-nums text-[var(--text-secondary)]">
                {String(safeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
              </span>
            </div>

            <motion.div
              className="relative aspect-square w-full max-w-[360px] select-none [perspective:900px] touch-pan-y cursor-grab active:cursor-grabbing"
              drag={total > 1 && !reduce ? 'x' : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.14}
              onDragEnd={handleSwipeEnd}
              onPointerMove={handleDialPointerMove}
              onPointerLeave={handleDialPointerLeave}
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
                    : { type: 'spring', stiffness: 120, damping: 19, mass: 0.9 }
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

              {/* Fixed outer ring + countdown progress arc + clickable station nodes */}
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

                {/* Inner countdown progress track around medallion */}
                <circle
                  cx={DIAL_CENTER}
                  cy={DIAL_CENTER}
                  r={PROGRESS_RING_RADIUS}
                  fill="none"
                  stroke="var(--border)"
                  strokeOpacity={0.5}
                  strokeWidth="1.5"
                />
                {isAutoRunning ? (
                  <motion.circle
                    key={`ring-${activeItem.id}-${selectedYear}-${selectedCategory}`}
                    cx={DIAL_CENTER}
                    cy={DIAL_CENTER}
                    r={PROGRESS_RING_RADIUS}
                    fill="none"
                    stroke="var(--accent)"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeDasharray={PROGRESS_RING_CIRCUMFERENCE}
                    initial={{ strokeDashoffset: PROGRESS_RING_CIRCUMFERENCE }}
                    animate={{ strokeDashoffset: 0 }}
                    transition={{ duration: autoAdvanceMs / 1000, ease: 'linear' }}
                    transform={`rotate(-90 ${DIAL_CENTER} ${DIAL_CENTER})`}
                  />
                ) : null}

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
                      onClick={() => selectIndex(idx)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          selectIndex(idx);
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

              {/* Center 3D interactive medallion preview */}
              <motion.div
                style={
                  reduce
                    ? undefined
                    : {
                        rotateX: tiltX,
                        rotateY: tiltY,
                        transformStyle: 'preserve-3d',
                      }
                }
                className="pointer-events-none absolute left-1/2 top-1/2 h-[54%] w-[54%] -translate-x-1/2 -translate-y-1/2"
              >
                <AnimatePresence mode="wait" custom={direction}>
                  <motion.button
                    key={activeItem.id}
                    type="button"
                    onClick={() => {
                      if (!didSwipeRef.current) onOpen(activeItem);
                    }}
                    initial={
                      reduce
                        ? false
                        : {
                            opacity: 0,
                            rotateY: direction > 0 ? 55 : -55,
                            scale: 0.9,
                          }
                    }
                    animate={{ opacity: 1, rotateY: 0, scale: 1 }}
                    exit={
                      reduce
                        ? undefined
                        : {
                            opacity: 0,
                            rotateY: direction > 0 ? -55 : 55,
                            scale: 0.9,
                          }
                    }
                    transition={{ duration: reduce ? 0 : 0.36, ease: EASE_OUT_QUART }}
                    whileHover={reduce ? undefined : { scale: 1.04 }}
                    whileTap={reduce ? undefined : { scale: 0.97 }}
                    aria-label={`Open full certificate for ${activeItem.title}`}
                    className="pointer-events-auto group relative flex h-full w-full items-center justify-center overflow-hidden rounded-full border border-[var(--border-strong)] bg-[var(--bg-base)] p-3 shadow-[0_18px_45px_-20px_rgba(0,0,0,0.85)] transition-colors hover:border-[var(--accent)]"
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
                  </motion.button>
                </AnimatePresence>
              </motion.div>
            </motion.div>

            {/* Dial navigation & autoplay controls */}
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={() => step(-1)}
                disabled={total <= 1}
                aria-label="Previous recognition"
                className="inline-flex h-9 w-9 items-center justify-center border border-[var(--border)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--text-primary)] disabled:opacity-40"
              >
                <ArrowLeft size={15} strokeWidth={1.5} aria-hidden />
              </button>

              {total > 1 ? (
                <button
                  type="button"
                  onClick={() => setAutoPlay((prev) => !prev)}
                  aria-pressed={autoPlay}
                  aria-label={autoPlay ? 'Pause auto-cycling' : 'Resume auto-cycling'}
                  className={cn(
                    'inline-flex h-9 items-center gap-1.5 border px-3 meta-text uppercase tracking-[0.12em] transition-colors',
                    autoPlay
                      ? 'border-[var(--accent)] bg-[var(--accent-soft)] !text-[var(--text-primary)]'
                      : 'border-[var(--border)] text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]',
                  )}
                >
                  {autoPlay ? (
                    <Pause size={12} strokeWidth={1.5} aria-hidden />
                  ) : (
                    <Play size={12} strokeWidth={1.5} aria-hidden />
                  )}
                  {autoPlay ? 'Auto' : 'Paused'}
                </button>
              ) : (
                <span className="meta-text px-2 uppercase tracking-[0.12em] text-[var(--text-muted)]">
                  Single entry
                </span>
              )}

              <button
                type="button"
                onClick={() => step(1)}
                disabled={total <= 1}
                aria-label="Next recognition"
                className="inline-flex h-9 w-9 items-center justify-center border border-[var(--border)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--text-primary)] disabled:opacity-40"
              >
                <ArrowRight size={15} strokeWidth={1.5} aria-hidden />
              </button>
            </div>
            <p className="mt-2 meta-text text-[0.625rem] uppercase tracking-[0.12em] text-[var(--text-muted)]">
              Drag dial or swipe card to rotate
            </p>
          </div>

          {/* Right: Swipeable 3D recognition details + quick index selector */}
          <div className="flex flex-col justify-between p-6 sm:p-8 md:p-10 [perspective:1000px]">
            <motion.div
              drag={total > 1 && !reduce ? 'x' : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.12}
              onDragEnd={handleSwipeEnd}
              className="touch-pan-y"
            >
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={activeItem.id}
                  initial={
                    reduce
                      ? false
                      : {
                          opacity: 0,
                          x: direction * 28,
                          rotateY: direction * 6,
                        }
                  }
                  animate={{ opacity: 1, x: 0, rotateY: 0 }}
                  exit={
                    reduce
                      ? undefined
                      : {
                          opacity: 0,
                          x: -direction * 28,
                          rotateY: -direction * 6,
                        }
                  }
                  transition={{ duration: reduce ? 0 : 0.32, ease: EASE_OUT_QUART }}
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
            </motion.div>

            {/* Interactive list selector synced with dial */}
            <div className="mt-8 border-t border-[var(--border)] pt-5">
              <p className="meta-text mb-3 uppercase tracking-[0.12em] text-[var(--text-muted)]">
                Index ({total})
              </p>
              <div className="grid max-h-[260px] gap-1.5 overflow-y-auto pr-1 sm:grid-cols-2">
                {filteredItems.map((item, idx) => {
                  const selected = idx === safeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => selectIndex(idx)}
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
