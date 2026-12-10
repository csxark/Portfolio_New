'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import achievementsData from './achievements.json';
import CertModal from '@/components/cert-modal';
import Footer from '@/components/Footer';
import Reveal from '@/components/ui/Reveal';
import AchievementTimeline from '@/components/achievements/AchievementTimeline';
import InteractiveAwardsFeature from '@/components/achievements/InteractiveAwardsFeature';
import { sortAchievements, type AchievementInput } from '@/lib/achievements';
import type { Achievement } from '@/types';

const sortedAchievements = sortAchievements(achievementsData as AchievementInput[]);

export default function Awards() {
  const [selected, setSelected] = useState<Achievement | null>(null);
  const [open, setOpen] = useState(false);

  const onOpen = (item: Achievement) => {
    setSelected(item);
    setOpen(true);
  };

  return (
    <div className="min-h-screen text-[var(--text-primary)]">
      <header className="sticky top-0 z-20 border-b border-[var(--nav-border)] bg-[var(--nav-bg)] backdrop-blur-sm supports-[backdrop-filter]:backdrop-blur-sm">
        <div className="editorial-container flex items-center justify-between py-4">
          <Link href="/" className="inline-flex items-center gap-2 meta-text editorial-link">
            <ArrowLeft size={14} strokeWidth={1.5} aria-hidden /> Back to portfolio
          </Link>
          <span className="meta-text uppercase tracking-[0.12em]">Achievement Archive</span>
        </div>
      </header>
      <main className="editorial-container relative py-[clamp(3rem,6vw,5rem)] z-0">
        <Reveal>
          <p className="section-overline">Recognition / {String(sortedAchievements.length).padStart(2, '0')}</p>
          <h1 className="section-title">Certificates &amp; Recognition</h1>
          <p className="section-intro">A record of learning, building, and recognition.</p>
        </Reveal>

        <InteractiveAwardsFeature items={sortedAchievements} onOpen={onOpen} />

        <div className="mt-20">
          <p className="section-overline mb-6">Chronological Archive</p>
          <AchievementTimeline items={sortedAchievements} onOpen={onOpen} />
        </div>

        <CertModal
          open={open}
          onClose={() => {
            setOpen(false);
            setTimeout(() => setSelected(null), 300);
          }}
          achievement={selected}
        />
      </main>
      <Footer />
    </div>
  );
}
