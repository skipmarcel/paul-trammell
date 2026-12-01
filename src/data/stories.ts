export interface StoryLink {
  title: string;
  meta: string;
  href: string;
  icon: 'book' | 'mail';
}

export const storyLinks: StoryLink[] = [
  { title: 'Robot Gardener', meta: 'Science fiction · Dream Chasers Ep. 159', href: '/#podcasts', icon: 'book' },
  { title: 'Alexa', meta: 'Sci-fi thriller · Dream Chasers Ep. 156', href: '/#podcasts', icon: 'book' },
  {
    title: 'Read the archive on Substack',
    meta: 'Stories, essays, reviews and poems',
    href: 'https://paultrammell.substack.com/',
    icon: 'mail',
  },
];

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
