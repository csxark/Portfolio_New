'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Trophy } from 'lucide-react';
import { motion } from 'framer-motion';
import achievementsData from './achievements.json';
import CertModal from '@/components/cert-modal';
import Footer from '@/components/Footer';
import Reveal from '@/components/ui/Reveal';
import { useSafeReducedMotion } from '@/hooks/useSafeReducedMotion';
import CategoryFilter from '@/components/achievements/CategoryFilter';
import FeaturedAchievement from '@/components/achievements/FeaturedAchievement';
import CertificateCard from '@/components/achievements/CertificateCard';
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

type CategoryId = 'all' | 'Awards' | 'Certifications' | 'Open Source' | 'Leadership';

export default function Awards() {
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [selected, setSelected] = useState<Achievement | null>(null);
  const [open, setOpen] = useState(false);
  const [filter, setFilter] = useState<CategoryId>('all');
  const reduce = useSafeReducedMotion();

  useEffect(() => {
    const data = [...(achievementsData as Achievement[])].sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );
    setAchievements(data);
  }, []);

  const awards = useMemo(
    () => achievements.filter((a) => a.type === 'award'),
    [achievements]
  );
  const featured = awards[0];
  const galleryItems = useMemo(() => {
    const rest = achievements.filter((a) => a.id !== featured?.id);
    if (filter === 'all') return rest;
    return rest.filter((a) => a.category === filter);
  }, [achievements, featured, filter]);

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
        <div className="absolute inset-0 -z-10 pointer-events-none">
          <div
            className="absolute top-[20%] left-[10%] w-[400px] h-[400px] rounded-full bg-[#B85A45]/06 blur-[96px] opacity-0 animate-[shader-fade_8s_ease-in-out_infinite_alternate]"
          />
          <div
            className="absolute bottom-[10%] right-[10%] w-[500px] h-[500px] rounded-full bg-[#141315] blur-[112px] opacity-0 animate-[shader-fade_10s_ease-in-out_infinite_alternate] delay-[2s]"
          />
        </div>

        <Reveal>
          <p className="section-overline">Recognition / 06</p>
          <h1 className="section-title">Awards &amp; Certifications</h1>
          <p className="section-intro">A curated record of technical achievements, academic recognition, open-source contributions and professional growth.</p>
        </Reveal>

        {featured && (
          <Reveal delay={0.08}>
            <section className="mt-12">
              <FeaturedAchievement item={featured} index={0} />
            </section>
          </Reveal>
        )}

        <Reveal delay={0.14}>
          <section className="mt-14">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
              <div>
                <p className="section-overline">Certificate Archive</p>
                <h2 className="text-[1.5rem] font-semibold tracking-tight text-[#F2EEEB]">Certificates &amp; Recognitions</h2>
              </div>
              <CategoryFilter active={filter} onChange={setFilter} />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {galleryItems.length > 0 ? (
                galleryItems.map((item, index) => (
                  <CertificateCard key={item.id} item={item} index={index} onSelect={onOpen} />
                ))
              ) : (
                <div className="col-span-3 flex flex-col items-center justify-center py-24 text-center">
                  <Trophy size={44} strokeWidth={1.5} className="mb-5 text-[#A69D98]" aria-hidden />
                  <h3 className="text-[1.125rem] font-semibold text-[#F2EEEB]">No results found</h3>
                  <p className="mt-2 text-[0.9rem] text-[#A69D98]">Try adjusting the filter to see more achievements.</p>
                </div>
              )}
            </div>
          </section>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="mt-16 max-w-[1080px] mx-auto">
            <AchievementTimeline items={achievements} />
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
