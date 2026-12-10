import { cache } from 'react';
import GitHubInteractiveCalendar from '@/components/GitHubInteractiveCalendar';

const getContributionCalendar = cache(async (username: string) => {
  const response = await fetch(`https://ghchart.rshah.org/${username}`, {
    next: { revalidate: 3600 },
  });

  if (!response.ok) {
    throw new Error(`Unable to load GitHub contributions (${response.status})`);
  }

  return (await response.text())
    .replace('<svg version="1.1"', '<svg viewBox="0 0 663 104" preserveAspectRatio="xMinYMin meet" version="1.1"')
    .replaceAll('#eeeeee', 'rgba(127, 127, 127, 0.16)');
});

export default async function GitHubCalendar({ username }: { username: string }) {
  let calendar: string | null = null;

  try {
    calendar = await getContributionCalendar(username);
  } catch {
    calendar = null;
  }

  return <GitHubInteractiveCalendar username={username} fallbackSvg={calendar} />;
}
