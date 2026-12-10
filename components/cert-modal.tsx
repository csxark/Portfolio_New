'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { X, Award, Trophy, ExternalLink } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useSafeReducedMotion } from '@/hooks/useSafeReducedMotion';
import { formatAchievementMonthYear } from '@/lib/achievements';
import type { Achievement } from '@/types';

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

  const isAward = achievement?.type?.toLowerCase().includes('award') ?? false;
  const Icon = isAward ? Award : Trophy;
  const formattedDate = achievement ? formatAchievementMonthYear(achievement.date) : '';

  return (
    <AnimatePresence>
      {open && achievement ? (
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
            className="absolute inset-0 bg-black/70 backdrop-blur-[4px] -z-10"
            onClick={onClose}
            aria-hidden
          />
          <motion.div
            initial={reduce ? false : { opacity: 0, scale: 0.96, y: 12 }}
            animate={reduce ? undefined : { opacity: 1, scale: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: reduce ? 0 : 0.25, ease: [0.25, 1, 0.5, 1] }}
            className="relative z-10 w-full max-w-5xl max-h-[90vh] overflow-y-auto border border-[var(--border)] bg-[var(--bg-base)] rounded-xl shadow-[0_24px_60px_-20px_rgba(0,0,0,0.7)]"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border)] p-6">
              <div>
                <div className="inline-flex items-center gap-1.5 rounded-md border px-2.5 py-0.5 text-[var(--accent)] text-[0.7rem] font-semibold tracking-tight uppercase border-[color:color-mix(in_srgb,var(--accent)_40%,transparent)] bg-[color:color-mix(in_srgb,var(--accent)_10%,transparent)] mb-2">
                  <Icon size={11} strokeWidth={1.5} aria-hidden />
                  {achievement.category}
                </div>
                <h3 className="text-[1.125rem] font-semibold tracking-[-0.015em] text-[var(--text-primary)] leading-snug">
                  {achievement.title}
                </h3>
                {achievement.organization ? (
                  <p className="mt-1 text-[0.8rem] text-[var(--text-secondary)] uppercase tracking-[0.05em] font-medium">
                    {achievement.organization}
                  </p>
                ) : null}
              </div>
              <button type="button" onClick={onClose} aria-label="Close dialog" className="inline-flex items-center justify-center border border-[var(--border)] p-2 rounded-md text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)] hover:border-[var(--border-strong)]">
                <X size={16} strokeWidth={1.5} aria-hidden />
              </button>
            </div>
            <div className="grid gap-6 p-6 md:grid-cols-2">
              <div className="relative flex items-center justify-center border border-[var(--border)] bg-[#F1EEE7] overflow-hidden rounded-xl min-h-[240px] sm:min-h-[340px] lg:min-h-[420px]">
                {achievement.image_url ? (
                  <Image
                    src={achievement.image_url}
                    alt={achievement.title}
                    fill
                    className="object-contain p-4 lg:p-8"
                    sizes="(min-width: 768px) 40vw, 100vw"
                  />
                ) : (
                  <Icon size={48} strokeWidth={1.25} className="text-[#233d4d]" aria-hidden />
                )}
              </div>
              <div className="flex flex-col justify-center">
                {achievement.description ? (
                  <p className="text-[0.9375rem] leading-[1.75] text-[var(--text-primary)] whitespace-pre-line">
                    {achievement.description}
                  </p>
                ) : null}
                <div className="mt-6 pt-6 border-t border-[var(--border)] space-y-3">
                  {achievement.credentialId && (
                    <div className="flex flex-wrap items-start gap-3 text-[0.85rem]">
                      <span className="shrink-0 text-[var(--text-muted)] uppercase tracking-[0.05em] font-medium text-[0.7rem]">Credential ID</span>
                      <span className="break-all text-[var(--text-primary)]">{achievement.credentialId}</span>
                    </div>
                  )}
                  {formattedDate ? (
                    <div className="flex items-center gap-3 text-[0.85rem]">
                      <span className="shrink-0 text-[var(--text-muted)] uppercase tracking-[0.05em] font-medium text-[0.7rem]">Issued</span>
                      <span className="text-[var(--text-primary)]">{formattedDate}</span>
                    </div>
                  ) : null}
                  {achievement.verificationUrl && (
                    <Link
                      href={achievement.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[color:color-mix(in_srgb,var(--accent)_40%,transparent)] bg-[color:color-mix(in_srgb,var(--accent)_10%,transparent)] px-3 py-1.5 text-[0.8rem] font-medium text-[var(--accent)] transition-colors hover:bg-[color:color-mix(in_srgb,var(--accent)_20%,transparent)]"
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
