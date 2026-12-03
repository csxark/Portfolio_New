import { cache } from 'react';

const getContributionCalendar = cache(async (username: string) => {
  const response = await fetch(`https://ghchart.rshah.org/${username}`, {
    next: { revalidate: 3600 },
  });

  if (!response.ok) {
    throw new Error(`Unable to load GitHub contributions (${response.status})`);
  }

  return (await response.text())
    .replace('<svg version="1.1"', '<svg viewBox="0 0 663 104" preserveAspectRatio="xMinYMin meet" version="1.1"')
    .replaceAll('#eeeeee', '#1e1e1f');
});

export default async function GitHubCalendar({ username }: { username: string }) {
  let calendar: string;

  try {
    calendar = await getContributionCalendar(username);
  } catch {
    return (
      <p className="meta-text text-[var(--text-muted)]">
        GitHub contribution data is temporarily unavailable.
      </p>
    );
  }

  return (
    <a
      href={`https://github.com/${username}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`View ${username}'s GitHub contribution calendar`}
      className="block min-w-[680px]"
    >
      <span
        className="block [&_svg]:block [&_svg]:h-auto [&_svg]:w-full"
        dangerouslySetInnerHTML={{ __html: calendar }}
      />
    </a>
  );
}
