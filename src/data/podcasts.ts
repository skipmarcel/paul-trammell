import { asset } from '@/lib/asset';

export type ShowId = 'osc' | 'dce';

export interface Show {
  id: ShowId;
  name: string;
  shortName: string;
  description: string;
  artwork: string;
  links: { apple: string; spotify: string; patreon: string; libsyn: string };
}

export interface Episode {
  show: ShowId;
  number: number;
  date?: string;
  title: string;
  summary: string;
  url: string;
}

export const shows: Show[] = [
  {
    id: 'osc',
    name: 'Offshore Sailing and Cruising',
    shortName: 'Offshore Sailing',
    description:
      'Interviews with offshore sailors and people in the industry. Real stories and useful know-how to help you prepare for your own voyages.',
    artwork: asset('/images/podcasts/offshore-sailing.svg'),
    links: {
      apple: 'https://podcasts.apple.com/us/podcast/offshore-sailing-and-cruising-with-paul-trammell/id1521702830',
      spotify: 'https://open.spotify.com/show/43BRR4wQvubJgPs9NDwafH',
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
    links: {
      apple: 'https://podcasts.apple.com/us/podcast/dream-chasers-and-eccentrics/id1703780632',
      spotify: 'https://open.spotify.com/show/0z3Q6HQgrkqW6B71vomh6b',
      patreon: 'http://patreon.com/DreamChasersandEccentrics',
      libsyn: 'https://dreamchasersandeccentrics.libsyn.com/site',
    },
  },
];

/**
 * Latest episodes. Hand-entered for the mockup — in production, pull these
 * from the Libsyn RSS feeds (e.g. http://feeds.libsyn.com/283658/rss).
 */
export const episodes: Episode[] = [
  {
    show: 'osc',
    number: 332,
    date: 'Nov 30',
    title: 'Marcello Quierolo, Global Solo Challenge Entrant',
    summary:
      'Solo-sailing an Elan 37 in the 2027 Global Solo Challenge: running backstays, the code zero, and getting to the start.',
    url: 'https://paultrammell.libsyn.com/marcello-quierolo-global-solo-challenge-entrant',
  },
  {
    show: 'dce',
    number: 167,
    title: 'No One Talks About the War: Nina Kossman',
    summary: 'The poet, translator and playwright on her travels in Ukraine during the war.',
    url: 'https://dreamchasersandeccentrics.libsyn.com/site',
  },
  {
    show: 'osc',
    number: 331,
    date: 'Nov 23',
    title: 'Captain Ky the Seaglass Guy is Back!',
    summary: 'Kyle Davis returns for a third time: life on a Tayana 50, funded by finding and selling sea glass.',
    url: 'https://paultrammell.libsyn.com/captain-ky-the-seaglass-guy-is-back',
  },
  {
    show: 'dce',
    number: 166,
    title: 'Author Ty Landers, Baby Queen',
    summary: 'His debut novel from Harper Perennial, already optioned by HBO, and how he got there.',
    url: 'https://dreamchasersandeccentrics.libsyn.com/site',
  },
  {
    show: 'osc',
    number: 330,
    date: 'Nov 16',
    title: 'Stay Real, Stay Gone: Rick Page',
    summary: 'The disaster engineer and author of Get Real, Get Gone on his new follow-up.',
    url: 'https://paultrammell.libsyn.com/stay-real-stay-gone-rick-page',
  },
  {
    show: 'osc',
    number: 329,
    date: 'Nov 9',
    title: 'Eli van den Broek: Fiberglass, Epoxy and Sailboat Repair',
    summary: 'A boatbuilder and offshore instructor gets into the technical details of repair.',
    url: 'https://paultrammell.libsyn.com/eli-van-den-broek-fiberglass-epoxy-and-technical-details-about-sailboat-repair',
  },
];

export const showById = (id: ShowId): Show => shows.find((s) => s.id === id)!;
