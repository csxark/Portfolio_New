'use client';

import { useCallback, useMemo } from 'react';

const DEFAULT_CATEGORIES = ['Awards', 'Certifications', 'Open Source', 'Leadership'];

interface CategoryFilterProps {
  active: string;
  onChange: (id: string) => void;
  categories?: string[];
}

export default function CategoryFilter({
  active,
  onChange,
  categories = DEFAULT_CATEGORIES,
}: CategoryFilterProps) {
  const options = useMemo(() => {
    const unique = Array.from(new Set(categories.filter((c) => c && c !== 'all')));
    return [{ id: 'all', label: 'All' }, ...unique.map((c) => ({ id: c, label: c }))];
  }, [categories]);

  const handleChange = useCallback(
    (id: string) => {
      onChange(id);
    },
    [onChange],
  );

  return (
    <div
      className="flex flex-wrap gap-2 overflow-x-auto pb-1 scrollbar-hidden"
      role="tablist"
      aria-label="Filter achievements by category"
    >
      {options.map((cat) => {
        const selected = active === cat.id;
        return (
          <button
            key={cat.id}
            role="tab"
            aria-selected={selected}
            type="button"
            onClick={() => handleChange(cat.id)}
            className={`px-3 py-1.5 rounded-lg text-[0.75rem] font-medium uppercase tracking-[0.1em] transition-colors border whitespace-nowrap ${
              selected
                ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                : 'border-[var(--border)] bg-transparent text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)]'
            }`}
          >
            {cat.label}
          </button>
        );
      })}
    </div>
  );
}
