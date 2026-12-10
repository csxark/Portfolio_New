'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { useSafeReducedMotion } from '@/hooks/useSafeReducedMotion';

export interface SquigglyNavItem {
  id?: string;
  name: string;
  href?: string;
}

interface SquigglyUnderlineProps {
  items?: SquigglyNavItem[];
  activeId?: string;
  onItemSelect?: (item: SquigglyNavItem) => void;
  renderLabel?: (item: SquigglyNavItem, isSelected: boolean) => React.ReactNode;
  className?: string;
  itemClassName?: string;
  strokeColor?: string;
  layoutId?: string;
}

const DEFAULT_ITEMS: SquigglyNavItem[] = [
  { name: 'Home', href: '#' },
  { name: 'About', href: '#' },
  { name: 'Services', href: '#' },
];

export const SquigglyUnderline = ({
  items,
  activeId,
  onItemSelect,
  renderLabel,
  className,
  itemClassName,
  strokeColor = 'var(--accent)',
  layoutId = 'squiggly',
}: SquigglyUnderlineProps) => {
  const navigation = items ?? DEFAULT_ITEMS;
  const [internalSelected, setInternalSelected] = useState(
    navigation[0]?.id ?? navigation[0]?.name ?? '',
  );
  const reduce = useSafeReducedMotion();

  const selectedKey = activeId ?? internalSelected;

  return (
    <div className={cn('flex items-center gap-8 md:gap-10', className)}>
      {navigation.map((item) => {
        const key = item.id ?? item.name;
        const href = item.href ?? '#';
        const isSelected = key === selectedKey;
        const isRouteLink = href.startsWith('/') || href.startsWith('http');

        const linkClasses = cn(
          'relative inline-flex items-center text-sm leading-6 no-underline transition-colors',
          isSelected
            ? 'font-semibold !text-[var(--text-primary)]'
            : 'text-[var(--text-secondary)] hover:!text-[var(--text-primary)]',
          itemClassName,
        );

        const underline = isSelected ? (
          <motion.div
            layoutId={reduce ? undefined : layoutId}
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-[4px] left-0 right-0 h-[8px]"
          >
            <svg
              className="h-[8px] w-full overflow-visible"
              viewBox="0 0 37 8"
              preserveAspectRatio="none"
              fill="none"
            >
              <motion.path
                d="M1 5.39971C7.48565 -1.08593 6.44837 -0.12827 8.33643 6.47992C8.34809 6.52075 11.6019 2.72875 12.3422 2.33912C13.8991 1.5197 16.6594 2.96924 18.3734 2.96924C21.665 2.96924 23.1972 1.69759 26.745 2.78921C29.7551 3.71539 32.6954 3.7794 35.8368 3.7794"
                stroke={strokeColor}
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
                initial={
                  reduce
                    ? false
                    : {
                        strokeDasharray: 84.20591735839844,
                        strokeDashoffset: 84.20591735839844,
                      }
                }
                animate={{ strokeDashoffset: 0 }}
                transition={{ duration: reduce ? 0 : 0.6 }}
              />
            </svg>
          </motion.div>
        ) : null;

        if (isRouteLink) {
          return (
            <Link
              key={key}
              href={href}
              onClick={() => {
                if (activeId === undefined) setInternalSelected(key);
                onItemSelect?.(item);
              }}
              className={linkClasses}
              aria-current={isSelected ? 'page' : undefined}
            >
              {renderLabel ? renderLabel(item, isSelected) : item.name}
              {underline}
            </Link>
          );
        }

        return (
          <a
            key={key}
            href={href}
            onClick={(e) => {
              e.preventDefault();
              if (activeId === undefined) setInternalSelected(key);
              onItemSelect?.(item);
            }}
            className={linkClasses}
            aria-current={isSelected ? 'page' : undefined}
          >
            {renderLabel ? renderLabel(item, isSelected) : item.name}
            {underline}
          </a>
        );
      })}
    </div>
  );
};
