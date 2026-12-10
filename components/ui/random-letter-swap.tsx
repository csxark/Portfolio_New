'use client';

import { useCallback, useMemo, useRef } from 'react';
import { motion, useAnimate, type Transition } from 'framer-motion';
import { cn } from '@/lib/utils';
import { useSafeReducedMotion } from '@/hooks/useSafeReducedMotion';

export interface RandomLetterSwapProps {
  label: string;
  reverse?: boolean;
  transition?: Transition;
  staggerDuration?: number;
  className?: string;
  onClick?: () => void;
}

function shuffledOrder(length: number): number[] {
  const order = Array.from({ length }, (_, index) => index);
  for (let i = order.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}

export function RandomLetterSwap({
  label,
  reverse = true,
  transition = { duration: 0.6, type: 'spring' },
  staggerDuration = 0.025,
  className,
  onClick,
}: RandomLetterSwapProps) {
  const [scope, animate] = useAnimate<HTMLSpanElement>();
  const reduce = useSafeReducedMotion();
  const isHoveredRef = useRef(false);

  const characters = useMemo(() => Array.from(label), [label]);

  const runSwap = useCallback(
    (entering: boolean) => {
      if (reduce || !scope.current) return;
      const primaryEls = scope.current.querySelectorAll<HTMLElement>('[data-letter="primary"]');
      const secondaryEls = scope.current.querySelectorAll<HTMLElement>('[data-letter="secondary"]');
      const order = shuffledOrder(primaryEls.length);

      const primaryTarget = entering ? (reverse ? '100%' : '-100%') : '0%';
      const secondaryTarget = entering ? '0%' : reverse ? '-100%' : '100%';

      primaryEls.forEach((el, index) => {
        const delay = order[index] * staggerDuration;
        void animate(el, { y: primaryTarget }, { ...transition, delay });
      });

      secondaryEls.forEach((el, index) => {
        const delay = order[index] * staggerDuration;
        void animate(el, { y: secondaryTarget }, { ...transition, delay });
      });
    },
    [animate, reduce, reverse, scope, staggerDuration, transition],
  );

  const handleHoverStart = useCallback(() => {
    if (isHoveredRef.current) return;
    isHoveredRef.current = true;
    runSwap(true);
  }, [runSwap]);

  const handleHoverEnd = useCallback(() => {
    if (!isHoveredRef.current) return;
    isHoveredRef.current = false;
    runSwap(false);
  }, [runSwap]);

  if (reduce) {
    return (
      <span className={cn('inline-flex items-center justify-center', className)} onClick={onClick}>
        {label}
      </span>
    );
  }

  return (
    <motion.span
      ref={scope}
      className={cn('relative inline-flex items-center justify-center overflow-hidden', className)}
      onHoverStart={handleHoverStart}
      onHoverEnd={handleHoverEnd}
      onClick={onClick}
    >
      <span className="sr-only">{label}</span>
      {characters.map((letter, index) => {
        const displayChar = letter === ' ' ? '\u00A0' : letter;
        return (
          <span
            key={`${index}-${letter}`}
            aria-hidden="true"
            className="relative inline-block overflow-hidden whitespace-pre leading-[1.2]"
          >
            <motion.span
              data-letter="primary"
              style={{ y: '0%' }}
              className="relative inline-block"
            >
              {displayChar}
            </motion.span>
            <motion.span
              data-letter="secondary"
              style={{ y: reverse ? '-100%' : '100%' }}
              className="absolute left-0 top-0 inline-block"
            >
              {displayChar}
            </motion.span>
          </span>
        );
      })}
    </motion.span>
  );
}
