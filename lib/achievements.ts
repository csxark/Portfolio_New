import type { Achievement } from '@/types';

export interface AchievementInput {
  id?: string;
  title: string;
  organization?: string;
  category?: string;
  description?: string;
  date?: string;
  image_url?: string;
  type?: string;
  credentialId?: string;
  verificationUrl?: string;
}

export function parseAchievementTimestamp(date?: string): number | null {
  if (!date || !date.trim()) return null;
  const trimmed = date.trim();
  const yearOnly = /^\d{4}$/.test(trimmed) ? `${trimmed}-01-01` : trimmed;
  const timestamp = Date.parse(yearOnly);
  return Number.isNaN(timestamp) ? null : timestamp;
}

export function getAchievementYear(date?: string): string | null {
  const ts = parseAchievementTimestamp(date);
  if (ts === null) return null;
  return String(new Date(ts).getUTCFullYear());
}

export function getAchievementMonth(date?: string): string {
  const ts = parseAchievementTimestamp(date);
  if (ts === null) return '';
  return new Date(ts)
    .toLocaleDateString('en-US', { month: 'short', timeZone: 'UTC' })
    .toUpperCase();
}

export function formatAchievementMonthYear(date?: string): string {
  const ts = parseAchievementTimestamp(date);
  if (ts === null) return date?.trim() ?? '';
  return new Date(ts).toLocaleDateString('en-US', {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

export function normalizeAchievements(items: readonly AchievementInput[]): Achievement[] {
  return items.map((item, index) => {
    const title = item.title?.trim() || `Recognition ${index + 1}`;
    const slug = title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
    const category = item.category?.trim() || 'Recognition';
    const inferredType =
      item.type?.trim() ||
      (category.toLowerCase().includes('award') ? 'award' : 'certification');

    return {
      id: item.id?.trim() || `${slug || 'achievement'}-${index + 1}`,
      title,
      organization: item.organization?.trim() || '',
      category,
      description: item.description?.trim() || '',
      date: item.date?.trim() || '',
      image_url: item.image_url?.trim() || undefined,
      type: inferredType,
      credentialId: item.credentialId?.trim() || undefined,
      verificationUrl: item.verificationUrl?.trim() || undefined,
    };
  });
}

export function sortAchievements(items: readonly AchievementInput[]): Achievement[] {
  return normalizeAchievements(items).sort((a, b) => {
    const timeA = parseAchievementTimestamp(a.date) ?? 0;
    const timeB = parseAchievementTimestamp(b.date) ?? 0;
    return timeB - timeA;
  });
}
