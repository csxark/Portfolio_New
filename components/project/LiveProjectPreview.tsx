'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, MousePointerClick, RotateCw } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useSafeReducedMotion } from '@/hooks/useSafeReducedMotion';
import type { Project } from '@/types';

const DESKTOP_WIDTH = 1280;
const MIN_DESKTOP_HEIGHT = 800;
const SNAPSHOT_HEIGHT = 1120;

function getDisplayHost(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}

function getSnapshotUrl(
  url: string,
  provider: 'microlink' | 'mshots',
  reloadKey: number,
): string {
  const encoded = encodeURIComponent(url);
  if (provider === 'microlink') {
    const cacheBust = reloadKey > 0 ? `&force=true&_=${reloadKey}` : '';
    return `https://api.microlink.io/?url=${encoded}&screenshot=true&embed=screenshot.url&viewport.width=${DESKTOP_WIDTH}&viewport.height=${SNAPSHOT_HEIGHT}${cacheBust}`;
  }
  const cacheBust = reloadKey > 0 ? `&_=${reloadKey}` : '';
  return `https://s0.wp.com/mshots/v1/${encoded}?w=${DESKTOP_WIDTH}&h=${SNAPSHOT_HEIGHT}${cacheBust}`;
}

interface LiveProjectPreviewProps {
  project: Project;
  mode?: 'iframe' | 'snapshot';
  className?: string;
}

export default function LiveProjectPreview({
  project,
  mode = 'iframe',
  className,
}: LiveProjectPreviewProps) {
  const liveUrl = project.liveUrl ?? '';
  const host = useMemo(() => getDisplayHost(liveUrl), [liveUrl]);
  const reduce = useSafeReducedMotion();

  const rootRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  const [inView, setInView] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [interactive, setInteractive] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const [snapshotProvider, setSnapshotProvider] = useState<'microlink' | 'mshots'>('microlink');
  const [snapshotFailed, setSnapshotFailed] = useState(false);
  const [stageSize, setStageSize] = useState<{ width: number; height: number }>({
    width: 0,
    height: 0,
  });

  useEffect(() => {
    const el = rootRef.current;
    if (!el || inView) return;

    if (typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: '300px 0px' },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [inView]);

  useEffect(() => {
    if (mode !== 'iframe') return;
    const el = stageRef.current;
    if (!el) return;

    const update = () => {
      const rect = el.getBoundingClientRect();
      setStageSize({
        width: rect.width,
        height: rect.height,
      });
    };

    update();

    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', update);
      return () => window.removeEventListener('resize', update);
    }

    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, [mode]);

  const scale = stageSize.width > 0 ? stageSize.width / DESKTOP_WIDTH : 0.4;
  const desktopHeight =
    stageSize.height > 0 && scale > 0
      ? Math.max(MIN_DESKTOP_HEIGHT, Math.ceil(stageSize.height / scale))
      : MIN_DESKTOP_HEIGHT;

  const handleReload = () => {
    setLoaded(false);
    setSnapshotFailed(false);
    setSnapshotProvider('microlink');
    setReloadKey((prev) => prev + 1);
  };

  const handleSnapshotError = () => {
    if (snapshotProvider === 'microlink') {
      setSnapshotProvider('mshots');
    } else {
      setSnapshotFailed(true);
    }
  };

  const snapshotSrc =
    mode === 'snapshot' && inView && !snapshotFailed
      ? getSnapshotUrl(liveUrl, snapshotProvider, reloadKey)
      : '';

  return (
    <div
      ref={rootRef}
      className={cn(
        'flex h-full flex-col overflow-hidden bg-[color:color-mix(in_srgb,var(--surface)_72%,transparent)]',
        className,
      )}
    >
      {/* Minimal browser toolbar */}
      <div className="flex shrink-0 items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--nav-bg)] px-3.5 py-2.5">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2 w-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface)]" />
            <span className="h-2 w-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface)]" />
            <span className="h-2 w-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface)]" />
          </span>
          <span className="meta-text truncate text-[0.6875rem] text-[var(--text-secondary)]">
            {host}
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          {mode === 'iframe' ? (
            <button
              type="button"
              onClick={() => setInteractive((prev) => !prev)}
              aria-pressed={interactive}
              title={interactive ? 'Lock preview scroll' : 'Interact with live preview'}
              className={cn(
                'inline-flex items-center gap-1 rounded-sm border px-2 py-0.5 meta-text text-[0.625rem] uppercase tracking-[0.1em] transition-colors',
                interactive
                  ? 'border-[var(--accent)] bg-[var(--accent-soft)] !text-[var(--text-primary)]'
                  : 'border-[var(--border)] text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]',
              )}
            >
              <MousePointerClick size={11} strokeWidth={1.5} aria-hidden />
              {interactive ? 'Interactive' : 'Interact'}
            </button>
          ) : (
            <span className="meta-text rounded-sm border border-[var(--border)] px-2 py-0.5 text-[0.625rem] uppercase tracking-[0.1em] text-[var(--text-muted)]">
              Snapshot
            </span>
          )}

          <button
            type="button"
            onClick={handleReload}
            aria-label={`Reload ${project.title} preview`}
            title="Reload preview"
            className="inline-flex h-6 w-6 items-center justify-center rounded-sm border border-[var(--border)] text-[var(--text-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
          >
            <RotateCw
              size={11}
              strokeWidth={1.5}
              className={!loaded && inView && !snapshotFailed && !reduce ? 'animate-spin' : undefined}
              aria-hidden
            />
          </button>

          <a
            href={liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${project.title} live site`}
            title="Open live site"
            className="inline-flex h-6 w-6 items-center justify-center rounded-sm border border-[var(--border)] text-[var(--text-muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            <ArrowUpRight size={12} strokeWidth={1.5} aria-hidden />
          </a>
        </div>
      </div>

      {/* Scaled desktop viewport stage */}
      <div
        ref={stageRef}
        className="relative min-h-[18rem] flex-1 overflow-hidden bg-[var(--bg-base)]"
      >
        {/* Editorial fallback / loading backdrop underneath */}
        <div
          aria-hidden={loaded}
          className={cn(
            'absolute inset-0 flex flex-col justify-between p-5 md:p-6 transition-opacity duration-500',
            loaded ? 'pointer-events-none opacity-0' : 'opacity-100',
          )}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="meta-text uppercase tracking-[0.14em]">{project.category}</span>
            <span className="meta-text text-[var(--text-muted)]">
              {snapshotFailed ? 'Preview unavailable' : inView ? 'Loading live view…' : 'Preview queued'}
            </span>
          </div>
          <div>
            <p className="mt-3 text-[clamp(1.375rem,1.2rem+1vw,2rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[var(--text-primary)]">
              {project.title}
            </p>
            <div className="mt-3 h-px w-12 bg-[var(--accent)]" aria-hidden />
          </div>
          <div className="meta-text text-[var(--text-muted)]">
            {project.stack.slice(0, 3).join(' / ')}
          </div>
        </div>

        {mode === 'snapshot' ? (
          snapshotSrc ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={`${snapshotSrc}-${reloadKey}`}
              src={snapshotSrc}
              alt={`${project.title} live homepage preview`}
              loading="lazy"
              onLoad={() => setLoaded(true)}
              onError={handleSnapshotError}
              style={{ objectPosition: 'left top' }}
              className={cn(
                'absolute inset-0 h-full w-full object-cover',
                reduce ? '' : 'transition-opacity duration-500',
                loaded ? 'opacity-100' : 'opacity-0',
              )}
            />
          ) : null
        ) : inView && stageSize.width > 0 ? (
          <iframe
            key={`${liveUrl}-${reloadKey}`}
            src={liveUrl}
            title={`${project.title} live homepage preview`}
            loading="lazy"
            onLoad={() => setLoaded(true)}
            style={{
              width: `${DESKTOP_WIDTH}px`,
              height: `${desktopHeight}px`,
              transform: `scale(${scale})`,
              transformOrigin: 'top left',
            }}
            className={cn(
              'absolute left-0 top-0 border-0 bg-white',
              interactive ? 'pointer-events-auto' : 'pointer-events-none',
              reduce ? '' : 'transition-opacity duration-500',
              loaded ? 'opacity-100' : 'opacity-0',
            )}
          />
        ) : null}
      </div>
    </div>
  );
}
