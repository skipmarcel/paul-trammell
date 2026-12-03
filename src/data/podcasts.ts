import { asset } from '@/lib/asset';

export type ShowId = 'osc' | 'dce';

export interface Show {
  id: ShowId;
  name: string;
  shortName: string;
  description: string;
  artwork: string;
  /** Route of the show's episodes & show-notes page. */
  page: string;
  links: { patreon: string; libsyn: string };
}

export const shows: Show[] = [
  {
    id: 'osc',
    name: 'Offshore Sailing and Cruising with Paul Trammell',
    shortName: 'Offshore Sailing',
    description:
      'Interviews with offshore sailors and people in the industry. Real stories and useful know-how to help you prepare for your own voyages.',
    artwork: asset('/images/podcasts/offshore-sailing.jpg'),
    page: '/podcasts/offshore-sailing-and-cruising',
    links: {
      patreon: 'http://patreon.com/paultrammell',
      libsyn: 'https://paultrammell.libsyn.com/',
    },
  },
  {
    id: 'dce',
    name: 'Dream Chasers and Eccentrics',
    shortName: 'Dream Chasers',
    description:
      'Extraordinary people who make their own rules, chase their own dreams, and do things the rest of us would never attempt.',
    artwork: asset('/images/podcasts/dream-chasers.jpg'),
    page: '/podcasts/dream-chasers-and-eccentrics',
    links: {
      patreon: 'http://patreon.com/DreamChasersandEccentrics',
      libsyn: 'https://dreamchasersandeccentrics.libsyn.com/site',
    },
  },
];
