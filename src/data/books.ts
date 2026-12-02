import { asset } from '@/lib/asset';

export interface Book {
  title: string;
  subtitle: string;
  url: string;
  /** Path under /public. Leave empty to show a cover placeholder. */
  cover?: string;
}

export const featuredBook = {
  title: 'Identity Crisis',
  genre: 'A nautical thriller',
  cover: asset('/images/books/identity-crisis.jpg'),
  url: 'https://www.amazon.com/dp/B0G1L7JCPJ',
  synopsis:
    'Jake, a solo sailor with a history of bad relationships, breaks his own rule and takes a hitchhiker aboard. Then Jake goes overboard, and Sonia has to learn to sail the boat herself.',
  quote: { text: 'A well told suspenseful tale of sailing, love and madness.', author: 'Webb Chiles' },
};

export const shelf: Book[] = [
  {
    title: 'Until They Bury Me',
    subtitle: 'Psychological thriller · Audiobook',
    cover: asset('/images/books/until-they-bury-me.jpg'),
    url: 'https://www.amazon.com/dp/B0CD13KQDZ',
  },
  {
    title: 'The Last Voyage of Asteria',
    subtitle: 'With Tapio Lehtinen',
    cover: asset('/images/books/last-voyage-of-asteria.jpg'),
    url: 'https://www.amazon.com/dp/B0F32BQ8C9',
  },
  {
    title: 'Pole Star and Albatross',
    subtitle: 'With Tapio Lehtinen & Ari Pusa',
    cover: asset('/images/books/pole-star-and-albatross.jpg'),
    url: 'https://www.amazon.com/dp/B0FFB4HY5D',
  },
  {
    title: 'The Gold Box',
    subtitle: 'Treasure-hunting novel',
    url: 'https://www.amazon.com/dp/B09L4Z8DM5',
  },
];

/** TODO: add Amazon links for each of these. */
export const alsoBy: string[] = [
  'Journey to the Ragged Islands',
  'Sailing to Newfoundland',
  'Becoming a Sailor',
  'Chasing the Nomadic Dream',
  'On a Belt of Foaming Seas',
  'Dead Flowers on Wednesday',
  'Alcoholics Not Anonymous',
  'The Joy of Living Clean and Sober',
];
