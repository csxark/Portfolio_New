'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { usePageVisible } from '@/hooks/usePageVisible';
import { useSafeReducedMotion } from '@/hooks/useSafeReducedMotion';
import { EASE_OUT_QUART } from '@/lib/motion';

interface RoleRotatorProps {
  roles: readonly string[];
  intervalMs?: number;
  className?: string;
}

export default function RoleRotator({
  roles,
  intervalMs = 2800,
  className,
}: RoleRotatorProps) {
  const [index, setIndex] = useState(0);
  const reduce = useSafeReducedMotion();
  const visible = usePageVisible();

  useEffect(() => {
    if (reduce || !visible || roles.length <= 1) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % roles.length);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [intervalMs, reduce, roles.length, visible]);

  const current = roles[index] ?? roles[0] ?? '';

  if (reduce || roles.length <= 1) {
    return <p className={className}>{current}</p>;
  }

  return (
    <div
      className={cn('relative min-h-[1.25em] overflow-hidden', className)}
      aria-live="polite"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.p
          key={current}
          initial={{ opacity: 0, y: '45%', filter: 'blur(4px)' }}
          animate={{ opacity: 1, y: '0%', filter: 'blur(0px)' }}
          exit={{ opacity: 0, y: '-45%', filter: 'blur(4px)' }}
          transition={{ duration: 0.42, ease: EASE_OUT_QUART }}
          className="m-0"
        >
          {current}
        </motion.p>
      </AnimatePresence>
    </div>
  );
}
