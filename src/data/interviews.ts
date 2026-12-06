import cms from './cms/interviews.json';

/**
 * Interviews: other people's shows that have had Paul on (/interviews). Edited by Paul in Sanity
 * (Studio → Interviews) and pulled in by `npm run content` into ./cms/interviews.json.
 * The page sorts by each interview's newest episode and features the three newest with a player.
 */

export type InterviewTopic = 'sailing' | 'writing' | 'sobriety' | 'dream';

export const interviewTopics: { value: InterviewTopic; label: string }[] = [
  { value: 'sailing', label: 'Sailing & life aboard' },
  { value: 'writing', label: 'Writing & books' },
  { value: 'sobriety', label: 'Sobriety & recovery' },
  { value: 'dream', label: 'Chasing the dream' },
];

/** A player for the featured interviews. */
export type InterviewEmbed =
  | { kind: 'youtube'; id: string }
  | { kind: 'spotify'; id: string }
  | { kind: 'apple'; src: string };

export interface InterviewLink {
  /** Where it goes: 'Apple Podcasts', 'Spotify', 'YouTube', 'Website', 'Podbean'. The first is the main button. */
  label: string;
  url: string;
}

export interface InterviewEpisode {
  title: string;
  /** YYYY-MM-DD */
  date: string;
  links: InterviewLink[];
  embed?: InterviewEmbed;
}

export interface Interview {
  id: string;
  show: string;
  host?: string;
  topics: InterviewTopic[];
  summary: string;
  /** Newest first. */
  episodes: InterviewEpisode[];
}


/** Newest first, by each interview's latest episode. */
export const interviews: Interview[] = [...(cms as Interview[])].sort((a, b) => b.episodes[0].date.localeCompare(a.episodes[0].date));

export const interviewsIntro = {
  eyebrow: 'Interviews',
  title: 'Paul on other people’s shows',
  lead: 'Podcasts and video interviews where Paul is the guest: sailing, writing, getting sober, and building the life he wanted.',
};
