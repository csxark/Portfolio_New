'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import achievementsData from './achievements.json';
import CertModal from '@/components/cert-modal';
import Footer from '@/components/Footer';
import Reveal from '@/components/ui/Reveal';
import { useSafeReducedMotion } from '@/hooks/useSafeReducedMotion';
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

export default function Awards() {
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [selected, setSelected] = useState<Achievement | null>(null);
  const [open, setOpen] = useState(false);
  const reduce = useSafeReducedMotion();

  useEffect(() => {
    const data = [...(achievementsData as Achievement[])].sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );
    setAchievements(data);
  }, []);

  const onOpen = (item: Achievement) => {
    setSelected(item);
    setOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#0B0B0D] text-[#F2EEEB]">
      <header className="border-b border-[rgba(242,238,235,0.11)] backdrop-blur-sm bg-[#0B0B0D]/90 sticky top-0 z-20">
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
            <AchievementTimeline items={achievements} onOpen={onOpen} />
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
        <Footer />
      </main>
    </div>
  );
}
