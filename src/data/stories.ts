/** Short stories Paul read on Dream Chasers, embedded as players in the newsletter section. */
export interface StorySample {
  title: string;
  meta: string;
  /** Libsyn episode id (`libsyn:item-id` in the feed). The player keeps working after the episode leaves the latest 15. */
  libsynId: string;
}

export const storySamples: StorySample[] = [
  { title: 'Robot Gardener', meta: 'Science fiction · Dream Chasers and Eccentrics', libsynId: '42843785' },
  { title: 'Alexa', meta: 'Sci-fi thriller · Dream Chasers and Eccentrics', libsynId: '42420960' },
];

export const storyArchive = {
  title: 'Read recent stories on Substack',
  meta: 'Stories, essays, reviews and poems',
  // The archive page skips the sign-up screen Substack shows on the front page.
  href: 'https://paultrammell.substack.com/archive',
};

export interface TimelineEntry {
  year: string;
  text: string;
  highlight?: boolean;
}

export const lifeTimeline: TimelineEntry[] = [
  { year: '2015', text: 'Got sober. Started writing.' },
  { year: '2016', text: 'Bought Sobrius, a 30-foot 1972 Dufour Arpege.' },
  { year: '2018', text: 'Sailed solo to the Ragged Islands, Bahamas.' },
  { year: '2019', text: 'Sold the house. Bought Windflower, a 1972 Cartwright 40.', highlight: true },
  { year: 'NOW', text: 'Anchored in Panama, recording from the cockpit.' },
];
