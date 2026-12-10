'use client';

import { useEffect, useMemo, useState } from 'react';
import { cn } from '@/lib/utils';

type ContributionDay = {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
};

type ContributionsResponse = {
  total: Record<string, number>;
  contributions: ContributionDay[];
};

const CACHE_TTL_MS = 20 * 60 * 1000;

const ACCENT_DARK_COLORS: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: 'rgba(35, 61, 77, 0.34)',
  1: 'rgba(254, 127, 45, 0.28)',
  2: 'rgba(254, 127, 45, 0.50)',
  3: 'rgba(254, 127, 45, 0.76)',
  4: '#fe7f2d',
};

const ACCENT_LIGHT_COLORS: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: 'rgba(35, 61, 77, 0.10)',
  1: 'rgba(196, 81, 10, 0.24)',
  2: 'rgba(196, 81, 10, 0.46)',
  3: 'rgba(196, 81, 10, 0.72)',
  4: '#c4510a',
};

const GITHUB_DARK_COLORS: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: 'rgba(35, 61, 77, 0.34)',
  1: '#0e4429',
  2: '#006d32',
  3: '#26a641',
  4: '#39d353',
};

const GITHUB_LIGHT_COLORS: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: 'rgba(35, 61, 77, 0.10)',
  1: '#9be9a8',
  2: '#40c463',
  3: '#30a14e',
  4: '#216e39',
};

function formatDayLabel(day: ContributionDay): string {
  const ts = Date.parse(`${day.date}T00:00:00Z`);
  const dateText = Number.isNaN(ts)
    ? day.date
    : new Date(ts).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        timeZone: 'UTC',
      });
  return `${day.count} ${day.count === 1 ? 'contribution' : 'contributions'} on ${dateText}`;
}

export default function GitHubInteractiveCalendar({
  username,
  fallbackSvg,
}: {
  username: string;
  fallbackSvg: string | null;
}) {
  const [data, setData] = useState<ContributionsResponse | null>(null);
  const [selectedYear, setSelectedYear] = useState<string>('last');
  const [hoveredDay, setHoveredDay] = useState<ContributionDay | null>(null);
  const [paletteMode, setPaletteMode] = useState<'accent' | 'green'>('accent');
  const [isLightTheme, setIsLightTheme] = useState(false);

  useEffect(() => {
    const updateTheme = () => {
      setIsLightTheme(document.documentElement.dataset.theme === 'light');
    };
    updateTheme();
    const observer = new MutationObserver(updateTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let cancelled = false;
    const cacheKey = `gh-contrib-v1:${username}`;

    try {
      const cachedRaw = window.sessionStorage.getItem(cacheKey);
      if (cachedRaw) {
        const parsed = JSON.parse(cachedRaw) as { ts: number; payload: ContributionsResponse };
        if (Date.now() - parsed.ts < CACHE_TTL_MS && parsed.payload?.contributions?.length) {
          setData(parsed.payload);
          const years = Object.keys(parsed.payload.total ?? {}).sort(
            (a, b) => Number(b) - Number(a),
          );
          if (years[0]) setSelectedYear(years[0]);
          return;
        }
      }
    } catch {}

    fetch(`https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(username)}`)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<ContributionsResponse>;
      })
      .then((payload) => {
        if (cancelled || !payload?.contributions?.length) return;
        setData(payload);
        const years = Object.keys(payload.total ?? {}).sort((a, b) => Number(b) - Number(a));
        if (years[0]) setSelectedYear(years[0]);
        try {
          window.sessionStorage.setItem(
            cacheKey,
            JSON.stringify({ ts: Date.now(), payload }),
          );
        } catch {}
      })
      .catch(() => {
        // Keep fallbackSvg seamlessly if external API fails
      });

    return () => {
      cancelled = true;
    };
  }, [username]);

  const years = useMemo(() => {
    if (!data?.total) return [];
    return Object.keys(data.total).sort((a, b) => Number(b) - Number(a));
  }, [data]);

  const yearContributions = useMemo(() => {
    if (!data?.contributions?.length) return [];
    if (selectedYear === 'last') return data.contributions.slice(-365);
    return data.contributions.filter((d) => d.date.startsWith(`${selectedYear}-`));
  }, [data, selectedYear]);

  const { weeks, monthLabels } = useMemo(() => {
    if (!yearContributions.length) {
      return { weeks: [], monthLabels: [] as Array<{ colIndex: number; label: string }> };
    }
    const firstDate = new Date(`${yearContributions[0].date}T00:00:00Z`);
    const leadingEmpty = Number.isNaN(firstDate.getTime()) ? 0 : firstDate.getUTCDay();
    const padded: Array<ContributionDay | null> = [
      ...Array.from({ length: leadingEmpty }, () => null),
      ...yearContributions,
    ];
    const cols: Array<Array<ContributionDay | null>> = [];
    const labels: Array<{ colIndex: number; label: string }> = [];
    let lastMonth = -1;

    for (let i = 0; i < padded.length; i += 7) {
      const col = padded.slice(i, i + 7);
      const colIdx = cols.length;
      cols.push(col);

      const firstValid = col.find((d): d is ContributionDay => Boolean(d));
      if (firstValid) {
        const dt = new Date(`${firstValid.date}T00:00:00Z`);
        const m = dt.getUTCMonth();
        if (m !== lastMonth) {
          labels.push({
            colIndex: colIdx,
            label: dt.toLocaleDateString('en-US', { month: 'short', timeZone: 'UTC' }),
          });
          lastMonth = m;
        }
      }
    }
    return { weeks: cols, monthLabels: labels };
  }, [yearContributions]);

  const activeTotal = useMemo(() => {
    if (!data) return null;
    if (selectedYear !== 'last' && typeof data.total?.[selectedYear] === 'number') {
      return data.total[selectedYear];
    }
    return yearContributions.reduce((acc, d) => acc + d.count, 0);
  }, [data, selectedYear, yearContributions]);

  const getCellColor = (level: 0 | 1 | 2 | 3 | 4) => {
    if (paletteMode === 'accent') {
      return (isLightTheme ? ACCENT_LIGHT_COLORS : ACCENT_DARK_COLORS)[level];
    }
    return (isLightTheme ? GITHUB_LIGHT_COLORS : GITHUB_DARK_COLORS)[level];
  };

  if (!data || weeks.length === 0) {
    if (!fallbackSvg) {
      return (
        <p className="meta-text text-[var(--text-muted)]">
          GitHub contribution data is temporarily unavailable.
        </p>
      );
    }

    return (
      <div>
        <div className="overflow-x-auto">
          <a
            href={`https://github.com/${username}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${username}'s GitHub contribution calendar`}
            className="block min-w-[680px]"
          >
            <span
              className="block [&_svg]:block [&_svg]:h-auto [&_svg]:w-full"
              dangerouslySetInnerHTML={{ __html: fallbackSvg }}
            />
          </a>
        </div>
        <p className="meta-text mt-4 flex items-center gap-1.5 text-[var(--text-muted)]">
          <span>Less</span>
          {([0, 1, 2, 3, 4] as const).map((level) => (
            <span
              key={level}
              style={{ backgroundColor: (isLightTheme ? GITHUB_LIGHT_COLORS : GITHUB_DARK_COLORS)[level] }}
              className={cn(
                'inline-block h-2.5 w-2.5 rounded-[2px]',
                level === 0 ? 'border border-[var(--border)]/60' : '',
              )}
              aria-hidden
            />
          ))}
          <span>More</span>
        </p>
      </div>
    );
  }

  return (
    <div>
      {/* Controls bar */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Contribution year">
          {years.map((year) => {
            const active = selectedYear === year;
            return (
              <button
                key={year}
                type="button"
                onClick={() => setSelectedYear(year)}
                aria-pressed={active}
                className={cn(
                  'meta-text rounded-sm border px-2.5 py-0.5 text-[0.6875rem] tabular-nums transition-colors',
                  active
                    ? 'border-[var(--accent)] bg-[var(--accent-soft)] !text-[var(--text-primary)]'
                    : 'border-[var(--border)] text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]',
                )}
              >
                {year}
              </button>
            );
          })}
          {activeTotal !== null ? (
            <span className="meta-text ml-1 tabular-nums text-[var(--text-secondary)]">
              <strong className="font-semibold text-[var(--text-primary)]">
                {activeTotal.toLocaleString()}
              </strong>{' '}
              contributions
            </span>
          ) : null}
        </div>

        <button
          type="button"
          onClick={() => setPaletteMode((prev) => (prev === 'accent' ? 'green' : 'accent'))}
          className="meta-text rounded-sm border border-[var(--border)] bg-[var(--surface-subtle)] px-2.5 py-0.5 text-[0.6875rem] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)]/60 hover:text-[var(--text-primary)]"
        >
          Palette: {paletteMode === 'accent' ? 'Portfolio' : 'GitHub'}
        </button>
      </div>

      {/* Heatmap frame */}
      <div className="overflow-x-auto rounded-sm border border-[var(--border)]/70 bg-[color:color-mix(in_srgb,var(--surface)_22%,transparent)] p-4">
        <div className="inline-block min-w-[710px]">
          {/* Month labels */}
          <div className="relative mb-2 ml-8 h-4">
            {monthLabels.map((m) => (
              <span
                key={`${m.colIndex}-${m.label}`}
                style={{ left: `${m.colIndex * 13}px` }}
                className="meta-text absolute top-0 text-[0.625rem] uppercase tracking-[0.08em] text-[var(--text-muted)]"
              >
                {m.label}
              </span>
            ))}
          </div>

          <div className="flex items-start gap-2">
            {/* Weekday labels */}
            <div className="grid grid-rows-7 gap-[3px] pr-1 meta-text text-[0.625rem] leading-[10px] text-[var(--text-muted)]">
              <span />
              <span>Mon</span>
              <span />
              <span>Wed</span>
              <span />
              <span>Fri</span>
              <span />
            </div>

            {/* Heatmap grid */}
            <div
              className="inline-grid grid-flow-col gap-[3px]"
              role="grid"
              aria-label={`${username}'s GitHub contribution graph for ${selectedYear}`}
              onMouseLeave={() => setHoveredDay(null)}
            >
              {weeks.map((week, colIndex) => (
                <div key={colIndex} className="grid grid-rows-7 gap-[3px]">
                  {week.map((day, rowIndex) => {
                    if (!day) {
                      return <span key={`empty-${rowIndex}`} className="h-[10px] w-[10px]" aria-hidden />;
                    }
                    const label = formatDayLabel(day);
                    return (
                      <button
                        key={day.date}
                        type="button"
                        aria-label={label}
                        title={label}
                        onMouseEnter={() => setHoveredDay(day)}
                        onFocus={() => setHoveredDay(day)}
                        style={{ backgroundColor: getCellColor(day.level) }}
                        className={cn(
                          'h-[10px] w-[10px] rounded-[2px] transition-transform duration-150 hover:scale-125 focus:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent)]',
                          day.level === 0 ? 'border border-[var(--border)]/45' : '',
                        )}
                      />
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Footer: live hover readout + legend */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <p className="meta-text min-h-[1.25rem] text-[var(--text-secondary)]" aria-live="polite">
          {hoveredDay ? formatDayLabel(hoveredDay) : 'Hover any square to inspect daily contributions'}
        </p>
        <p className="meta-text flex items-center gap-1.5 text-[var(--text-muted)]">
          <span>Less</span>
          {([0, 1, 2, 3, 4] as const).map((level) => (
            <span
              key={level}
              style={{ backgroundColor: getCellColor(level) }}
              className={cn(
                'inline-block h-2.5 w-2.5 rounded-[2px]',
                level === 0 ? 'border border-[var(--border)]/55' : '',
              )}
              aria-hidden
            />
          ))}
          <span>More</span>
        </p>
      </div>
    </div>
  );
}
