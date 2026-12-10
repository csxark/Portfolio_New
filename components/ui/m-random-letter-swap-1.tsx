'use client';

import { RandomLetterSwap } from '@/components/ui/random-letter-swap';

const defaultLinks = ['Home', 'Work', 'About', 'Blog', 'Contact'];

export default function RandomLetterSwapNav({
  links = defaultLinks,
  onSelect,
}: {
  links?: string[];
  onSelect?: (link: string) => void;
}) {
  return (
    <div className="flex min-h-50 items-center justify-center px-6">
      <nav className="flex flex-wrap items-center gap-8" aria-label="Secondary navigation">
        {links.map((link) => (
          <RandomLetterSwap
            className="cursor-pointer font-medium text-[var(--text-secondary)] text-sm hover:text-[var(--text-primary)] transition-colors"
            key={link}
            label={link}
            staggerDuration={0.025}
            transition={{ duration: 0.6, type: 'spring' }}
            onClick={onSelect ? () => onSelect(link) : undefined}
          />
        ))}
      </nav>
    </div>
  );
}
