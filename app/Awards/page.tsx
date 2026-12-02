'use client';

import { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, Award, Trophy, Calendar, Filter, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import achievementsData from './achievements.json';
import CertModal from '@/components/cert-modal';
import Footer from '@/components/Footer';
import Reveal from '@/components/ui/Reveal';
import { useSafeReducedMotion } from '@/hooks/useSafeReducedMotion';

interface Achievement {
  id: string;
  title: string;
  description: string;
  date: string;
  image_url: string;
  type: 'certification' | 'award';
}

type FilterId = 'all' | 'certification' | 'award';

const FILTERS: { id: FilterId; label: string; icon: React.ElementType }[] = [
  { id: 'all', label: 'All', icon: Filter },
  { id: 'certification', label: 'Certifications', icon: Trophy },
  { id: 'award', label: 'Awards', icon: Award },
];

function AchievementCard({
  item,
  index,
  reduce,
  onOpen,
}: {
  item: Achievement;
  index: number;
  reduce: boolean;
  onOpen: (item: Achievement) => void;
}) {
  const isAward = item.type === 'award';
  const Icon = isAward ? Award : Trophy;
  const border = isAward ? 'border-[var(--accent)]/40' : 'border-[var(--border-strong)]/50';
  const glow = isAward ? 'shadow-[0_0_20px_rgba(254,127,45,0.12)]' : 'shadow-sm';
  const chipBg = isAward ? 'bg-[var(--accent-soft)]/60' : 'bg-[var(--surface-subtle)]';
  const chipBorder = isAward ? 'border-[var(--accent)]/50' : 'border-[var(--border)]/60';
  const chipText = isAward ? 'text-[var(--accent)]' : 'text-[var(--text-secondary)]';

  return (
    <motion.button
      type="button"
      onClick={() => onOpen(item)}
      aria-label={`View details for ${item.title}`}
      initial={reduce ? false : { opacity: 0, y: 18 }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{
        duration: 0.5,
        delay: Math.min(index, 8) * 0.05,
        ease: [0.25, 1, 0.5, 1],
      }}
      whileHover={reduce ? undefined : { y: -8 }}
      whileTap={{ scale: 0.98 }}
      className="group relative flex flex-col overflow-hidden border border-[var(--border)] bg-[var(--surface)]/95 rounded-2xl shadow-sm transition-all duration-300 hover:border-[var(--border-strong)] hover:bg-[var(--surface)] hover:shadow-[0_20px_40px_-12px_rgba(0,0,0,0.35)]"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-[var(--surface-subtle)]">
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-base)]/80 via-transparent to-transparent opacity-60" />
        <Image
          src={item.image_url}
          alt={item.title}
          fill
          className="object-cover transition-transform duration-1000 group-hover:scale-105"
          sizes="(min-width: 1024px) 380px, (min-width: 768px) 48vw, 100vw"
        />
        <span className="absolute top-4 right-4 z-10 inline-flex items-center gap-1.5 rounded-md border px-2.5 py-0.5 text-[0.6875rem] font-semibold tracking-tight uppercase transition-colors">
          <Icon size={10} strokeWidth={1.5} aria-hidden />
          {item.type}
        </span>
        <span
          className={`absolute bottom-4 left-4 z-10 inline-flex items-center gap-1.5 rounded-md border px-2.5 py-0.5 text-[0.6875rem] font-medium tracking-tight transition-colors ${chipBorder} ${chipBg} ${chipText}`}
          aria-hidden
        >
          <Calendar size={10} strokeWidth={1.5} aria-hidden />
          {new Date(item.date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
        </span>
      </div>
      <div className="p-5 flex-1 flex flex-col">
        <h3 className="text-[1.0625rem] font-semibold tracking-[-0.015em] text-[var(--text-primary)] line-clamp-1 group-hover:text-[var(--accent)] transition-colors">
          {item.title}
        </h3>
        <p className="mt-3 line-clamp-3 text-[0.9rem] leading-[1.7] text-[var(--text-secondary)] flex-1">
          {item.description}
        </p>
        <div className="mt-6 pt-4 border-t border-[var(--border)]/40 flex items-center justify-between">
          <span className="meta-text text-[var(--text-muted)]">
            {new Date(item.date).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
          </span>
          <ChevronRight size={14} strokeWidth={1.5} className="text-[var(--text-muted)] group-hover:text-[var(--accent)] transition-colors" aria-hidden />
        </div>
      </div>
    </motion.button>
  );
}

export default function Awards() {
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [selected, setSelected] = useState<Achievement | null>(null);
  const [open, setOpen] = useState(false);
  const [filter, setFilter] = useState<FilterId>('all');
  const reduce = useSafeReducedMotion();

  useEffect(() => {
    const data = [...(achievementsData as Achievement[])].sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );
    setAchievements(data);
  }, []);

  const filtered = useMemo(() => {
    if (filter === 'all') return achievements;
    return achievements.filter((a) => a.type === filter);
  }, [achievements, filter]);

  const counts = useMemo(
    () => ({
      all: achievements.length,
      certification: achievements.filter((a) => a.type === 'certification').length,
      award: achievements.filter((a) => a.type === 'award').length,
    }),
    [achievements]
  );

  const onOpen = (item: Achievement) => {
    setSelected(item);
    setOpen(true);
  };

  return (
    <div className="min-h-screen bg-transparent text-[var(--text-primary)]">
      <header className="border-b border-[var(--border)] backdrop-blur-sm bg-[var(--bg-base)]/85 sticky top-0 z-20">
        <div className="editorial-container flex items-center justify-between py-4">
          <Link href="/" className="inline-flex items-center gap-2 meta-text editorial-link">
            <ArrowLeft size={14} strokeWidth={1.5} aria-hidden /> Back to portfolio
          </Link>
          <span className="meta-text uppercase tracking-[0.12em]">Awards &amp; Certifications</span>
        </div>
      </header>
      <main className="editorial-container relative py-[clamp(3rem,6vw,5rem)] z-0">
        <div className="absolute inset-0 -z-10 pointer-events-none">
          <div
            className="absolute top-[20%] left-[10%] w-[400px] h-[400px] rounded-full bg-[var(--accent)]/10 blur-[96px] opacity-0 animate-[shader-fade_8s_ease-in-out_infinite_alternate]"
          />
          <div
            className="absolute bottom-[10%] right-[10%] w-[500px] h-[500px] rounded-full bg-[var(--border-strong)]/10 blur-[112px] opacity-0 animate-[shader-fade_10s_ease-in-out_infinite_alternate] delay-[2s]"
          />
        </div>

        <Reveal>
          <p className="section-overline">Record</p>
          <h1 className="section-title">Awards &amp; certifications</h1>
          <p className="section-intro">Certifications, program participations, and recognitions. Select a card for details.</p>
        </Reveal>

        <Reveal delay={0.14}>
          <div className="mt-10 flex flex-wrap gap-2">
            {FILTERS.map((f) => {
              const active = filter === f.id;
              const Icon = f.icon;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFilter(f.id)}
                  aria-pressed={active}
                  className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-[0.8rem] font-medium transition-colors ${
                    active
                      ? 'border-[var(--accent)] bg-[var(--accent-soft)]/60 text-[var(--accent)] shadow-[0_0_0_1px_var(--accent-soft)]'
                      : 'border-[var(--border)]/60 bg-[var(--surface)]/40 text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  <Icon size={13} strokeWidth={1.5} aria-hidden />
                  {f.label}
                  {active && counts[f.id] > 0 && <span className="ml-1.5 text-[0.65rem] font-semibold">{counts[f.id]}</span>}
                </button>
              );
            })}
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.length > 0 ? (
              filtered.map((item, index) => (
                <AchievementCard key={item.id} item={item} index={index} reduce={reduce} onOpen={onOpen} />
              ))
            ) : (
              <div className="col-span-3 flex flex-col items-center justify-center py-24 text-center">
                <Trophy size={44} strokeWidth={1.5} className="mb-5 text-[var(--text-muted)]" aria-hidden />
                <h3 className="text-[1.125rem] font-semibold text-[var(--text-primary)]">No results found</h3>
                <p className="mt-2 text-[0.9rem] text-[var(--text-secondary)]">Try adjusting the filter to see more achievements.</p>
              </div>
            )}
          </div>
        </Reveal>
      </main>
      <CertModal
        open={open}
        onClose={() => {
          setOpen(false);
          setTimeout(() => setSelected(null), 300);
        }}
        achievement={selected}
      />
      <Footer />
    </div>
  );
}
