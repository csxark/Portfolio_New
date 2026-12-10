'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import achievementsData from './achievements.json';
import CertModal from '@/components/cert-modal';
import Footer from '@/components/Footer';
import Reveal from '@/components/ui/Reveal';
import AchievementTimeline from '@/components/achievements/AchievementTimeline';

interface Achievement {
  id: string;
  title: string;
  organization: string;
  category: string;
  description: string;
  date: string;
  image_url: string;
  type: 'certification' | 'award';
  credentialId?: string;
  verificationUrl?: string;
}

const sortedAchievements: Achievement[] = [...(achievementsData as Achievement[])].sort(
  (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
);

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
          <p className="section-overline">Recognition / 06</p>
          <h1 className="section-title">Certificates &amp; Recognition</h1>
          <p className="section-intro">A record of learning, building, and recognition.</p>
        </Reveal>

        <Reveal delay={0.14}>
          <div className="mt-16 max-w-[1080px] mx-auto">
            <AchievementTimeline items={sortedAchievements} onOpen={onOpen} />
          </div>
        </Reveal>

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
