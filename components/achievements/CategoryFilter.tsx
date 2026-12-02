'use client';

import { useCallback } from 'react';

type CategoryId = 'all' | 'Awards' | 'Certifications' | 'Open Source' | 'Leadership';

const CATEGORIES: { id: CategoryId; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'Awards', label: 'Awards' },
  { id: 'Certifications', label: 'Certifications' },
  { id: 'Open Source', label: 'Open Source' },
  { id: 'Leadership', label: 'Leadership' },
];

interface CategoryFilterProps {
  active: CategoryId;
  onChange: (id: CategoryId) => void;
}

export default function CategoryFilter({ active, onChange }: CategoryFilterProps) {
  const handleChange = useCallback(
    (id: CategoryId) => {
      onChange(id);
    },
    [onChange]
  );

  return (
    <div className="flex flex-wrap gap-2 overflow-x-auto pb-1 scrollbar-hidden" role="tablist" aria-label="Filter achievements by category">
      {CATEGORIES.map((cat) => {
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
                ? 'border-[#B85A45] bg-[#B85A45]/10 text-[#B85A45] shadow-[0_0_0_1px_rgba(184,90,69,0.2)]'
                : 'border-[rgba(242,238,235,0.11)] bg-transparent text-[#A69D98] hover:text-[#F2EEEB] hover:border-[#A69D98]/40'
            }`}
          >
            {cat.label}
          </button>
        );
      })}
    </div>
  );
}
