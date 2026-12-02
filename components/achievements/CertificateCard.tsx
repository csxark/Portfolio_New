'use client';

import Image from 'next/image';
import { Calendar, Award, Trophy } from 'lucide-react';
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
  credentialId?: string;
  verificationUrl?: string;
}

interface CertificateCardProps {
  item: Achievement;
  index: number;
  onSelect: (item: Achievement) => void;
}

const TYPE_ICON: Record<string, typeof Award> = {
  award: Award,
  certification: Trophy,
};

export default function CertificateCard({ item, index, onSelect }: CertificateCardProps) {
  const Icon = TYPE_ICON[item.type] ?? Award;
  const year = new Date(item.date).getFullYear();

  return (
    <motion.button
      type="button"
      onClick={() => onSelect(item)}
      aria-label={`View ${item.title} details`}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.45, delay: Math.min(index, 8) * 0.04, ease: [0.25, 1, 0.5, 1] }}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.98 }}
      className="group flex flex-col overflow-hidden border border-[rgba(242,238,235,0.11)] bg-[#141315] rounded-xl shadow-sm transition-all duration-300 hover:border-[#B85A45]/60 hover:bg-[#1B191A]"
    >
      {/* Card header: category badge */}
      <div className="p-4">
        <span className="inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-[#B85A45] font-semibold tracking-tight uppercase border-[#B85A45]/40 bg-[#B85A45]/10">
          <Icon size={10} strokeWidth={1.5} aria-hidden />
          {item.category}
        </span>
      </div>

      {/* Certificate preview */}
      <div className="relative flex-1 overflow-hidden bg-[#F1EEE7]">
        <Image
          src={item.image_url}
          alt={item.title}
          fill
          className="object-contain p-6"
          sizes="(min-width: 1024px) 320px, (min-width: 768px) 48vw, 100vw"
        />
      </div>

      {/* Information footer */}
      <div className="p-4 flex-1 flex flex-col">
        <h3 className="text-[0.95rem] font-semibold tracking-[-0.01em] text-[#F2EEEB] line-clamp-2 group-hover:text-[#B85A45] transition-colors mb-2">
          {item.title}
        </h3>
        <p className="mt-0.5 text-[0.75rem] text-[#A69D98] uppercase tracking-[0.05em] font-medium mb-auto">
          {item.organization}
        </p>
        <div className="mt-auto pt-3 border-t border-[rgba(242,238,235,0.11)] flex items-center justify-between">
          <span className="flex items-center gap-1 text-[0.7rem] text-[#A69D98]">
            <Calendar size={11} strokeWidth={1.5} aria-hidden />
            {year}
          </span>
          <span className="text-[0.7rem] text-[#A69D98]">View</span>
        </div>
      </div>
    </motion.button>
  );
}
