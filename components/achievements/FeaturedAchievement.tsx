'use client';

import Image from 'next/image';
import { Award, Trophy, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';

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

interface FeaturedAchievementProps {
  item: Achievement;
  index: number;
}

const TYPE_ICON: Record<string, typeof Award> = {
  award: Award,
  certification: Trophy,
};

export default function FeaturedAchievement({ item, index }: FeaturedAchievementProps) {
  const Icon = TYPE_ICON[item.type] ?? Award;
  const year = new Date(item.date).getFullYear();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.25, 1, 0.5, 1] }}
      className="relative flex flex-col lg:flex-row gap-0 overflow-hidden border border-[rgba(242,238,235,0.11)] bg-[#141315] rounded-xl shadow-[0_20px_40px_-12px_rgba(0,0,0,0.35)]"
    >
      <div className="relative flex-1 min-w-[320px] lg:w-[42%] overflow-hidden bg-[#F1EEE7]">
        <Image
          src={item.image_url}
          alt={item.title}
          fill
          className="object-contain p-8 lg:p-12"
          sizes="(min-width: 1024px) 420px, 100vw"
        />
      </div>
      <div className="flex-1 flex flex-col justify-center p-6 lg:p-10 min-w-[300px]">
        <div className="flex flex-col lg:flex-row lg:items-start lg:gap-4 mb-5">
          <div className="inline-flex items-center gap-2 rounded-md border px-2.5 py-0.5 text-[#B85A45] font-semibold tracking-tight uppercase border-[#B85A45]/40 bg-[#B85A45]/10">
            <Icon size={11} strokeWidth={1.5} aria-hidden />
            {item.category}
          </div>
          <span className="mt-2 lg:mt-0 lg:ml-auto text-[0.8rem] font-medium tracking-[0.05em] text-[#A69D98] uppercase">
            0{String(index + 1).padStart(2, '0')}
          </span>
        </div>
        <h2 className="text-[1.5rem] font-semibold tracking-tight text-[#F2EEEB] leading-[1.2] mb-4">
          {item.title}
        </h2>
        <p className="mb-6 text-[0.9rem] leading-[1.75] text-[#A69D98] max-w-[42rem]">
          {item.description}
        </p>
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-3 text-[0.8rem]">
            <span className="text-[#A69D98] uppercase tracking-[0.08em] font-medium">Organization</span>
            <span className="text-[#F2EEEB]">{item.organization}</span>
          </div>
          <div className="flex items-center gap-3 text-[0.8rem]">
            <span className="text-[#A69D98] uppercase tracking-[0.08em] font-medium">Year</span>
            <span className="text-[#F2EEEB]">{year}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
