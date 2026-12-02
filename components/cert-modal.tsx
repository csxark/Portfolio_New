'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { X, Calendar, Award, Trophy } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useSafeReducedMotion } from '@/hooks/useSafeReducedMotion';

interface Achievement {
  id: string;
  title: string;
  description: string;
  date: string;
  image_url: string;
  type: 'certification' | 'award';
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
  const border = isAward ? 'border-[var(--accent)]/50' : 'border-[var(--border-strong)]/50';
  const bg = isAward ? 'bg-[var(--accent-soft)]/40' : 'bg-[var(--surface)]';
  const text = isAward ? 'text-[var(--accent)]' : 'text-[var(--text-primary)]';
  const chip = isAward
    ? 'border-[var(--accent)]/60 bg-[var(--accent-soft)]/60 text-[var(--accent)]'
    : 'border-[var(--border)]/60 bg-[var(--surface-subtle)] text-[var(--text-secondary)]';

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
            className="absolute inset-0 bg-[color:color-mix(in_srgb,var(--text-primary)_25%,transparent)] backdrop-blur-[4px] -z-10"
            onClick={onClose}
            aria-hidden
          />
          <motion.div
            initial={reduce ? false : { opacity: 0, scale: 0.96, y: 12 }}
            animate={reduce ? undefined : { opacity: 1, scale: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: reduce ? 0 : 0.25, ease: [0.25, 1, 0.5, 1] }}
            className="relative z-10 w-full max-w-5xl border border-[var(--border)]/70 bg-[var(--surface)]/95 backdrop-blur-md rounded-2xl shadow-[0_24px_60px_-20px_rgba(0,0,0,0.7)]"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border)]/50 p-6">
              <div>
                <div className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-0.5 text-[0.6875rem] font-semibold tracking-tight uppercase transition-colors mb-2 ${chip}`}>
                  <Icon size={11} strokeWidth={1.5} aria-hidden />
                  {achievement.type}
                </div>
                <h3 className="text-[1.125rem] font-semibold tracking-[-0.015em] text-[var(--text-primary)]">{achievement.title}</h3>
              </div>
              <button type="button" onClick={onClose} aria-label="Close dialog" className="inline-flex items-center justify-center border border-[var(--border)] p-2 rounded-md text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)] hover:border-[var(--border-strong)]">
                <X size={16} strokeWidth={1.5} aria-hidden />
              </button>
            </div>
            <div className="grid gap-6 p-6 md:grid-cols-2">
              <div className="relative aspect-[4/3] border border-[var(--border)]/60 bg-[var(--surface-subtle)]/50 overflow-hidden rounded-xl">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[var(--bg-base)]/40" />
                <Image src={achievement.image_url} alt={achievement.title} fill className="object-cover p-1 transition-transform duration-700 hover:scale-105" sizes="(min-width: 768px) 45vw, 100vw" />
              </div>
              <div className="flex flex-col">
                <p className="text-[0.9375rem] leading-[1.75] text-[var(--text-primary)] whitespace-pre-line">{achievement.description}</p>
                <div className="mt-6 pt-6 border-t border-[var(--border)]/50">
                  <p className="inline-flex items-center gap-2 meta-text text-[var(--text-muted)]">
                    <Calendar size={14} strokeWidth={1.5} aria-hidden />
                    {new Date(achievement.date).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
