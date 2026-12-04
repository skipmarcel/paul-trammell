import type { Interview, InterviewLink } from '@/data/interviews';

/** "Apr 2026" from "2026-04-22". */
export const monthYear = (date: string) =>
  new Date(`${date}T12:00:00Z`).toLocaleDateString('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' });

/** Button text for a link: "Watch on YouTube", "Listen on Spotify", … */
export const linkLabel = (link: InterviewLink) => {
  if (link.label === 'YouTube') return 'Watch on YouTube';
  if (link.label === 'Website') return 'Listen on their site';
  return `Listen on ${link.label}`;
};

/** "Video" when the interview's main link is a YouTube video. */
export const formatOf = (interview: Interview) =>
  interview.episodes[0].links[0].label === 'YouTube' ? 'Video' : 'Podcast';
