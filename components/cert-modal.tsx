'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { X, Calendar, Award, Trophy, ExternalLink } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useSafeReducedMotion } from '@/hooks/useSafeReducedMotion';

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

interface CertModalProps {
  open: boolean;
  onClose: () => void;
  achievement?: Achievement | null;
}

export default function CertModal({ open, onClose, achievement }: CertModalProps) {
  const reduce = useSafeReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);
  const previouslyFocused = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const original = document.body.style.overflow;
    if (open) document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = original;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    previouslyFocused.current = document.activeElement as HTMLElement;
    const raf = requestAnimationFrame(() => panelRef.current?.focus());
    return () => {
      cancelAnimationFrame(raf);
      previouslyFocused.current?.focus?.();
    };
  }, [open, achievement]);

  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  useEffect(() => {
    if (!open) return;
    function trapTab(e: KeyboardEvent) {
      if (e.key !== 'Tab') return;
      const panel = panelRef.current;
      if (!panel) return;
      const focusable = panel.querySelectorAll<HTMLElement>(
        'a, button, input, textarea, select, [tabindex]:not([tabindex="-1"])'
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
    window.addEventListener('keydown', trapTab);
    return () => window.removeEventListener('keydown', trapTab);
  }, [open]);

  if (!achievement) return null;

  const isAward = achievement.type === 'award';
  const Icon = isAward ? Award : Trophy;
  const year = new Date(achievement.date).getFullYear();

  return (
    <AnimatePresence>
      {open ? (
        <div
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label={achievement.title}
          tabIndex={-1}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 outline-none"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.2 }}
            className="absolute inset-0 bg-[color:color-mix(in_srgb,var(--text-primary)_30%,transparent)] backdrop-blur-[4px] -z-10"
            onClick={onClose}
            aria-hidden
          />
          <motion.div
            initial={reduce ? false : { opacity: 0, scale: 0.96, y: 12 }}
            animate={reduce ? undefined : { opacity: 1, scale: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: reduce ? 0 : 0.25, ease: [0.25, 1, 0.5, 1] }}
            className="relative z-10 w-full max-w-5xl border border-[rgba(242,238,235,0.11)] bg-[#141315] backdrop-blur-md rounded-xl shadow-[0_24px_60px_-20px_rgba(0,0,0,0.7)]"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[rgba(242,238,235,0.11)] p-6">
              <div>
                <div className="inline-flex items-center gap-1.5 rounded-md border px-2.5 py-0.5 text-[#B85A45] font-semibold tracking-tight uppercase border-[#B85A45]/40 bg-[#B85A45]/10 mb-2">
                  <Icon size={11} strokeWidth={1.5} aria-hidden />
                  {achievement.category}
                </div>
                <h3 className="text-[1.125rem] font-semibold tracking-[-0.015em] text-[#F2EEEB] leading-none">
                  {achievement.title}
                </h3>
                <p className="mt-1 text-[0.8rem] text-[#A69D98] uppercase tracking-[0.05em] font-medium">
                  {achievement.organization}
                </p>
              </div>
              <button type="button" onClick={onClose} aria-label="Close dialog" className="inline-flex items-center justify-center border border-[rgba(242,238,235,0.11)] p-2 rounded-md text-[#A69D98] transition-colors hover:text-[#F2EEEB] hover:border-[#A69D98]/40">
                <X size={16} strokeWidth={1.5} aria-hidden />
              </button>
            </div>
            <div className="grid gap-6 p-6 md:grid-cols-2">
              <div className="relative border border-[rgba(242,238,235,0.11)] bg-[#F1EEE7] overflow-hidden rounded-xl min-h-[340px] lg:min-h-[420px] flex-1">
                <Image
                  src={achievement.image_url}
                  alt={achievement.title}
                  fill
                  className="object-contain p-4 lg:p-8"
                  sizes="(min-width: 768px) 40vw, 100vw"
                />
              </div>
              <div className="flex flex-col justify-center">
                <p className="text-[0.9375rem] leading-[1.75] text-[#F2EEEB] whitespace-pre-line">
                  {achievement.description}
                </p>
                <div className="mt-6 pt-6 border-t border-[rgba(242,238,235,0.11)] space-y-3">
                  {achievement.credentialId && (
                    <div className="flex items-start gap-3 text-[0.85rem]">
                      <span className="shrink-0 text-[#A69D98] uppercase tracking-[0.05em] font-medium text-[0.7rem]">Credential ID</span>
                      <span className="text-[#F2EEEB]">{achievement.credentialId}</span>
                    </div>
                  )}
                  <div className="flex items-center gap-3 text-[0.85rem]">
                    <span className="shrink-0 text-[#A69D98] uppercase tracking-[0.05em] font-medium text-[0.7rem]">Year</span>
                    <span className="text-[#F2EEEB]">{year}</span>
                  </div>
                  {achievement.verificationUrl && (
                    <Link
                      href={achievement.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#B85A45]/40 bg-[#B85A45]/10 px-3 py-1.5 text-[0.8rem] font-medium text-[#B85A45] transition-colors hover:bg-[#B85A45]/20 hover:text-[#CC725A]"
                    >
                      <ExternalLink size={13} strokeWidth={1.5} aria-hidden />
                      Verify credential
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
