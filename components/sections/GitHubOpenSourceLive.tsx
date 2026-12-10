'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  BookOpen,
  GitFork,
  GitMerge,
  GitPullRequest,
  Star,
} from 'lucide-react';
import { currentlyBuilding, projects } from '@/lib/data';
import { cn } from '@/lib/utils';

type GitHubUser = {
  public_repos: number;
  followers: number;
};

type GitHubRepo = {
  id: number;
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  fork: boolean;
  pushed_at: string;
  license?: { spdx_id?: string | null } | null;
};

type GitHubPRItem = {
  id: number;
  number: number;
  title: string;
  html_url: string;
  repository_url: string;
  state: 'open' | 'closed';
  updated_at: string;
  pull_request?: { merged_at?: string | null };
};

type LiveGitHubPayload = {
  user: GitHubUser | null;
  repos: GitHubRepo[];
  prsTotal: number | null;
  prs: GitHubPRItem[];
};

const CACHE_TTL_MS = 20 * 60 * 1000;
const PINNED_REPO_ORDER = [
  'CryptoViz',
  'DevBlocks',
  'AlgoViz',
  'VedicWell',
  'Dosha-Predictor',
];

// Harmonized slate-to-ember palette matching globals.css (--accent, --border-strong, --text-muted)
const SERIES_COLORS = [
  'var(--accent)',
  '#4e748a',
  'color-mix(in srgb, var(--accent) 58%, var(--text-primary))',
  '#233d4d',
  'var(--text-muted)',
];

function repoSlugFromApiUrl(url: string): string {
  const parts = url.split('/repos/');
  return parts[1] || url;
}

function formatShortDate(iso: string): string {
  const ts = Date.parse(iso);
  if (Number.isNaN(ts)) return '';
  return new Date(ts).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

function buildFallbackRepos(): GitHubRepo[] {
  const items: GitHubRepo[] = [];
  for (const b of currentlyBuilding) {
    if (!b.url) continue;
    const name = b.url.split('/').filter(Boolean).pop() ?? b.title;
    items.push({
      id: items.length + 1,
      name,
      full_name: `csxark/${name}`,
      html_url: b.url,
      description: b.description,
      stargazers_count: 0,
      forks_count: 0,
      language: b.stack?.[0] ?? null,
      fork: false,
      pushed_at: '',
      license: null,
    });
  }
  for (const p of projects) {
    if (!p.githubUrl) continue;
    const name = p.githubUrl.split('/').filter(Boolean).pop() ?? p.title;
    items.push({
      id: items.length + 10,
      name,
      full_name: `csxark/${name}`,
      html_url: p.githubUrl,
      description: p.description,
      stargazers_count: 0,
      forks_count: 0,
      language: p.stack.includes('TypeScript') ? 'TypeScript' : p.stack[0] ?? null,
      fork: false,
      pushed_at: '',
      license: null,
    });
  }
  return items;
}

export default function GitHubOpenSourceLive({ username }: { username: string }) {
  const [payload, setPayload] = useState<LiveGitHubPayload | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    const cacheKey = `gh-live-v1:${username}`;

    try {
      const raw = window.sessionStorage.getItem(cacheKey);
      if (raw) {
        const cached = JSON.parse(raw) as { ts: number; data: LiveGitHubPayload };
        if (Date.now() - cached.ts < CACHE_TTL_MS && cached.data) {
          setPayload(cached.data);
          setLoading(false);
          return;
        }
      }
    } catch {}

    Promise.allSettled([
      fetch(`https://api.github.com/users/${encodeURIComponent(username)}`).then((r) =>
        r.ok ? (r.json() as Promise<GitHubUser>) : null,
      ),
      fetch(
        `https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100&sort=updated`,
      ).then((r) => (r.ok ? (r.json() as Promise<GitHubRepo[]>) : [])),
      fetch(
        `https://api.github.com/search/issues?q=author:${encodeURIComponent(username)}+type:pr+is:public&sort=updated&per_page=6`,
      ).then((r) =>
        r.ok
          ? (r.json() as Promise<{ total_count: number; items: GitHubPRItem[] }>)
          : null,
      ),
    ])
      .then(([userRes, reposRes, prsRes]) => {
        if (cancelled) return;
        const next: LiveGitHubPayload = {
          user: userRes.status === 'fulfilled' ? userRes.value : null,
          repos:
            reposRes.status === 'fulfilled' && Array.isArray(reposRes.value)
              ? reposRes.value
              : [],
          prsTotal:
            prsRes.status === 'fulfilled' && prsRes.value
              ? prsRes.value.total_count
              : null,
          prs:
            prsRes.status === 'fulfilled' && prsRes.value?.items
              ? prsRes.value.items
              : [],
        };
        setPayload(next);
        setLoading(false);
        if (next.user || next.repos.length > 0) {
          try {
            window.sessionStorage.setItem(
              cacheKey,
              JSON.stringify({ ts: Date.now(), data: next }),
            );
          } catch {}
        }
      })
      .catch(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [username]);

  const ownRepos = useMemo(
    () => (payload?.repos ?? []).filter((r) => !r.fork),
    [payload],
  );

  const totalStars = useMemo(
    () => ownRepos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0),
    [ownRepos],
  );

  const featuredRepos = useMemo(() => {
    if (ownRepos.length === 0) return buildFallbackRepos().slice(0, 4);
    const byName = new Map(ownRepos.map((r) => [r.name.toLowerCase(), r]));
    const pinned: GitHubRepo[] = [];
    for (const target of PINNED_REPO_ORDER) {
      const match = byName.get(target.toLowerCase());
      if (match) pinned.push(match);
    }
    const others = ownRepos
      .filter((r) => !pinned.some((p) => p.id === r.id))
      .sort((a, b) => b.stargazers_count - a.stargazers_count);
    return [...pinned, ...others].slice(0, 4);
  }, [ownRepos]);

  const languageStats = useMemo(() => {
    if (ownRepos.length === 0) return [];
    const counts = new Map<string, number>();
    for (const repo of ownRepos) {
      if (!repo.language) continue;
      counts.set(repo.language, (counts.get(repo.language) ?? 0) + 1);
    }
    const total = Array.from(counts.values()).reduce((a, b) => a + b, 0);
    if (total === 0) return [];
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([name, count], idx) => ({
        name,
        pct: Math.round((count / total) * 100),
        color: SERIES_COLORS[idx % SERIES_COLORS.length],
      }));
  }, [ownRepos]);

  const prs = payload?.prs ?? [];

  return (
    <div className="mt-10 space-y-10">
      {/* Live GitHub Telemetry & Language Breakdown */}
      <div className="border border-[var(--border)] bg-[color:color-mix(in_srgb,var(--surface)_36%,transparent)] p-5 backdrop-blur-sm md:p-6">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div className="border-l-2 border-[var(--accent)] pl-3.5">
            <p className="meta-text uppercase tracking-[0.12em]">Public Repos</p>
            <p className="mt-1.5 text-[1.75rem] font-semibold tabular-nums leading-none text-[var(--text-primary)]">
              {payload?.user ? payload.user.public_repos : loading ? '…' : featuredRepos.length}
            </p>
          </div>
          <div className="border-l border-[var(--border-strong)] pl-3.5">
            <p className="meta-text uppercase tracking-[0.12em]">Owned Stars</p>
            <p className="mt-1.5 text-[1.75rem] font-semibold tabular-nums leading-none text-[var(--text-primary)]">
              {ownRepos.length > 0 ? totalStars : loading ? '…' : '—'}
            </p>
          </div>
          <div className="border-l border-[var(--border-strong)] pl-3.5">
            <p className="meta-text uppercase tracking-[0.12em]">Followers</p>
            <p className="mt-1.5 text-[1.75rem] font-semibold tabular-nums leading-none text-[var(--text-primary)]">
              {payload?.user ? payload.user.followers : loading ? '…' : '—'}
            </p>
          </div>
          <div className="border-l border-[var(--border-strong)] pl-3.5">
            <p className="meta-text uppercase tracking-[0.12em]">Public PRs</p>
            <p className="mt-1.5 text-[1.75rem] font-semibold tabular-nums leading-none text-[var(--text-primary)]">
              {payload?.prsTotal !== null && payload?.prsTotal !== undefined
                ? payload.prsTotal
                : loading
                  ? '…'
                  : '—'}
            </p>
          </div>
        </div>

        {languageStats.length > 0 ? (
          <div className="mt-6 border-t border-[var(--border)] pt-5">
            <div className="mb-2.5 flex items-center justify-between gap-3">
              <p className="meta-text uppercase tracking-[0.12em]">Repository Languages</p>
              <span className="meta-text inline-flex items-center gap-1.5 text-[var(--text-muted)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" aria-hidden />
                Live from GitHub
              </span>
            </div>
            <div className="flex h-2 w-full gap-[2px] overflow-hidden rounded-full bg-[var(--surface-subtle)] p-[1px]">
              {languageStats.map((lang) => (
                <div
                  key={lang.name}
                  style={{ width: `${Math.max(lang.pct, 4)}%`, backgroundColor: lang.color }}
                  className="h-full first:rounded-l-full last:rounded-r-full"
                  title={`${lang.name}: ${lang.pct}%`}
                />
              ))}
            </div>
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5">
              {languageStats.map((lang) => (
                <span key={lang.name} className="meta-text inline-flex items-center gap-1.5">
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: lang.color }}
                    aria-hidden
                  />
                  <span className="text-[var(--text-primary)]">{lang.name}</span>
                  <span className="text-[var(--text-muted)] tabular-nums">{lang.pct}%</span>
                </span>
              ))}
            </div>
          </div>
        ) : null}
      </div>

      {/* Maintained Repositories & Recent Public Pull Requests */}
      <div className="grid gap-10 lg:grid-cols-2">
        {/* Maintained Repositories */}
        <div>
          <div className="mb-4 flex items-baseline justify-between gap-3">
            <p className="meta-text uppercase tracking-[0.12em]">Maintained Repositories</p>
            <a
              href={`https://github.com/${username}?tab=repositories`}
              target="_blank"
              rel="noopener noreferrer"
              className="meta-text editorial-link inline-flex items-center gap-1"
            >
              All repos
              <ArrowUpRight size={12} strokeWidth={1.5} aria-hidden />
            </a>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {featuredRepos.map((repo) => (
              <a
                key={repo.id}
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between border border-[var(--border)] bg-[color:color-mix(in_srgb,var(--surface)_32%,transparent)] p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[color:color-mix(in_srgb,var(--accent)_55%,transparent)] hover:bg-[color:color-mix(in_srgb,var(--surface)_52%,transparent)]"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <span className="inline-flex min-w-0 items-center gap-2">
                      <BookOpen
                        size={13}
                        strokeWidth={1.5}
                        className="shrink-0 text-[var(--accent)]"
                        aria-hidden
                      />
                      <h3 className="truncate text-[0.95rem] font-semibold tracking-[-0.015em] text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
                        {repo.name}
                      </h3>
                    </span>
                    <ArrowUpRight
                      size={13}
                      strokeWidth={1.5}
                      className="mt-0.5 shrink-0 text-[var(--text-muted)] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent)]"
                      aria-hidden
                    />
                  </div>
                  {repo.description ? (
                    <p className="mt-2 line-clamp-2 text-[0.8125rem] leading-[1.55] text-[var(--text-muted)]">
                      {repo.description}
                    </p>
                  ) : null}
                </div>
                <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-[var(--border)]/70 pt-3 meta-text text-[0.6875rem]">
                  {repo.language ? (
                    <span className="inline-flex items-center gap-1.5 text-[var(--text-secondary)]">
                      <span
                        className="h-2 w-2 rounded-full bg-[var(--accent)]"
                        aria-hidden
                      />
                      {repo.language}
                    </span>
                  ) : null}
                  <span className="inline-flex items-center gap-1 tabular-nums text-[var(--text-muted)]">
                    <Star size={11} strokeWidth={1.5} aria-hidden />
                    {repo.stargazers_count}
                  </span>
                  <span className="inline-flex items-center gap-1 tabular-nums text-[var(--text-muted)]">
                    <GitFork size={11} strokeWidth={1.5} aria-hidden />
                    {repo.forks_count}
                  </span>
                  {repo.license?.spdx_id && repo.license.spdx_id !== 'NOASSERTION' ? (
                    <span className="ml-auto rounded-sm border border-[var(--border)] px-1.5 py-0.5 text-[0.625rem] text-[var(--text-muted)]">
                      {repo.license.spdx_id}
                    </span>
                  ) : null}
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Recent Public Pull Requests */}
        <div>
          <div className="mb-4 flex items-baseline justify-between gap-3">
            <p className="meta-text uppercase tracking-[0.12em]">Recent Public Pull Requests</p>
            <a
              href={`https://github.com/pulls?q=is%3Apr+author%3A${username}`}
              target="_blank"
              rel="noopener noreferrer"
              className="meta-text editorial-link inline-flex items-center gap-1"
            >
              All PRs
              <ArrowUpRight size={12} strokeWidth={1.5} aria-hidden />
            </a>
          </div>

          <div className="border-y border-[var(--border)] bg-[color:color-mix(in_srgb,var(--surface)_20%,transparent)]">
            {loading && prs.length === 0 ? (
              <p className="meta-text px-4 py-6 text-[var(--text-muted)]">
                Loading recent pull requests…
              </p>
            ) : prs.length === 0 ? (
              <p className="meta-text px-4 py-6 text-[var(--text-muted)]">
                Recent pull request activity could not be loaded right now. View full activity on{' '}
                <a
                  href={`https://github.com/${username}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link text-[var(--text-primary)]"
                >
                  GitHub
                </a>
                .
              </p>
            ) : (
              prs.map((pr) => {
                const isMerged = Boolean(pr.pull_request?.merged_at);
                const statusLabel = isMerged
                  ? 'Merged'
                  : pr.state === 'open'
                    ? 'Open'
                    : 'Closed';
                const repoName = repoSlugFromApiUrl(pr.repository_url);
                return (
                  <a
                    key={pr.id}
                    href={pr.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start justify-between gap-4 border-b border-[var(--border)] px-4 py-3.5 last:border-b-0 transition-colors hover:bg-[var(--surface-subtle)]"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={cn(
                            'inline-flex items-center gap-1 rounded-sm border px-1.5 py-0.5 meta-text text-[0.625rem] uppercase tracking-[0.08em]',
                            isMerged
                              ? 'border-[color:color-mix(in_srgb,var(--accent)_45%,transparent)] bg-[var(--accent-soft)] !text-[var(--accent)]'
                              : pr.state === 'open'
                                ? 'border-[var(--border-strong)] bg-[var(--surface)] !text-[var(--text-primary)]'
                                : 'border-[var(--border)] bg-[var(--surface-subtle)] text-[var(--text-muted)]',
                          )}
                        >
                          {isMerged ? (
                            <GitMerge size={10} strokeWidth={1.6} aria-hidden />
                          ) : (
                            <GitPullRequest size={10} strokeWidth={1.6} aria-hidden />
                          )}
                          {statusLabel}
                        </span>
                        <span className="meta-text truncate text-[0.6875rem] text-[var(--text-muted)]">
                          {repoName} #{pr.number}
                        </span>
                      </div>
                      <p className="mt-1.5 truncate text-[0.875rem] font-medium text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
                        {pr.title}
                      </p>
                    </div>
                    <span className="meta-text shrink-0 pt-0.5 text-[0.6875rem] text-[var(--text-muted)]">
                      {formatShortDate(pr.updated_at)}
                    </span>
                  </a>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
