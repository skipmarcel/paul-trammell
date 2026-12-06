import { asset } from '@/lib/asset';

/** Free sample chapters, a PDF in public/downloads/ (built by scripts/sample-chapters/build.py). */
export interface BookSample {
  label: string;
  /** Fits under a cover on the home-page shelf. */
  shortLabel: string;
  file: string;
}

export type BookCategory = 'novels' | 'sailing' | 'sobriety';

export interface Book {
  /** Also the anchor on the Books page: /books#<id>. */
  id: string;
  title: string;
  subtitle?: string;
  /** Co-authors, as printed on the cover. Omit when Paul is the only author. */
  byline?: string;
  category: BookCategory;
  cover: string;
  /** Amazon page. */
  url: string;
  audiobook?: string;
  /** A YouTube video that goes with the book, shown beside it on the Books page. */
  video?: { youtubeId: string; title: string };
  sample?: BookSample;
  blurb?: string;
  praise?: { text: string; author: string };
  note?: string;
}

export const featuredBook = {
  id: 'identity-crisis',
  title: 'Identity Crisis',
  genre: 'A nautical thriller',
  status: 'Out now',
  cta: 'Order now on Amazon',
  sample: {
    label: 'Read the first five chapters free',
    shortLabel: 'First five chapters free',
    file: asset('/downloads/identity-crisis-first-five-chapters.pdf'),
  } satisfies BookSample,
  cover: asset('/images/books/identity-crisis.jpg'),
  url: 'https://www.amazon.com/dp/B0G1L7JCPJ',
  synopsis:
    'Jake, a solo sailor with a history of bad relationships, breaks his own rule and takes a hitchhiker aboard. Then Jake goes overboard, and Sonia has to learn to sail the boat herself.',
  quote: { text: 'A well told suspenseful tale of sailing, love and madness.', author: 'Webb Chiles' },
  /** Full reviews, in the scroll box on the Books page. The home page shows only `quote`. */
  praise: [
    {
      text: [
        'Identity Crisis is a well told suspenseful tale of sailing, love and madness, with an unexpected ending that will cause readers to contemplate how dreams sometimes go astray.',
      ],
      author: 'Webb Chiles',
      credit: 'author of Open Boat Across the Pacific',
    },
    {
      text: [
        'Identity Crisis takes the reader on a voyage into the life of the solo sailor, before embarking on a dark oceanic thrill-ride of backstabbing, lies, and men (and women) overboard. Paul Trammell’s expertise as both a sailor and a wordsmith make for a thriller of quite exceptional quality.',
      ],
      author: 'James Goodhand',
      credit: 'author of The Day Tripper and Reports of his Death have been Greatly Exaggerated',
    },
    {
      text: [
        'Identity Crisis is a fast-paced and exciting nautical tale boasting a pair of fascinating but unreliable narrators, and a cast of colorful secondary characters. The protagonist, Jake, is a dyed-in-the-wool solo sailor with a history of bad relationships, who breaks long-standing habit and agrees to taking a sailing hitchhiker onboard. The hitchhiker, Sonia, happens to be blond and beautiful. Jake’s infatuation with Sonia leads him to overlook some troubling signs in his new female companion. When Jake is lost overboard, Sonia does everything wrong in her attempts to rescue him. Soon enough they are separated—Jake clinging to a floating seat cushion, Sonia trying to figure out how to sail a boat.',
        'The balance of the novel is the tale of survival against daunting odds, Sonia’s deepening psychosis, and a series chance meetings, both real and hallucinatory, with other seafarers that leads the pair to a chance reunion in the Atlantic Ocean. The plot, already a white-knuckler, escalates from there, while existential character flaws in both main characters led them to separate but fitting conclusions. In his novel Identity Crisis, Trammell has fashioned a fast-paced nautical thriller destined to keep readers on the edge of their seats, and up all night.',
      ],
      author: 'Peter Gooch',
      credit: 'author of Seren and Lips',
    },
  ],
};

export const bookCategories: { id: BookCategory; eyebrow: string; title: string }[] = [
  { id: 'novels', eyebrow: 'Fiction', title: 'Novels' },
  { id: 'sailing', eyebrow: 'Nonfiction', title: 'Sailing' },
  { id: 'sobriety', eyebrow: 'Nonfiction', title: 'Getting sober' },
];

/** Every book except the featured one, in the order shown on the Books page. */
export const books: Book[] = [
  {
    id: 'until-they-bury-me',
    title: 'Until They Bury Me',
    subtitle: 'A psychological thriller',
    category: 'novels',
    cover: asset('/images/books/until-they-bury-me.jpg'),
    url: 'https://www.amazon.com/dp/B0CD13KQDZ',
    audiobook: 'https://www.audible.com/pd/B0CD13P7K4',
    sample: {
      label: 'Read the first four chapters free',
      shortLabel: 'First four chapters free',
      file: asset('/downloads/until-they-bury-me-first-four-chapters.pdf'),
    },
  },
  {
    id: 'the-gold-box',
    title: 'The Gold Box',
    subtitle: 'A treasure-hunting novel',
    category: 'novels',
    cover: asset('/images/books/the-gold-box.jpg'),
    url: 'https://www.amazon.com/dp/B09L4Z8DM5',
  },
  {
    id: 'dead-flowers-on-wednesday',
    title: 'Dead Flowers on Wednesday',
    subtitle: 'A novel about a band on tour',
    category: 'novels',
    cover: asset('/images/books/dead-flowers-on-wednesday.jpg'),
    url: 'https://www.amazon.com/dp/1688216294',
    blurb:
      'A group of friends has left their lives behind to seek adventure and stardom on the road. Along the way, they find unbridled musical expression, a motorcycle gang, violence, drugs, freedom, and a new world.',
  },
  {
    id: 'last-voyage-of-asteria',
    title: 'The Last Voyage of Asteria',
    byline: 'Tapio Lehtinen and Paul Trammell',
    category: 'sailing',
    cover: asset('/images/books/last-voyage-of-asteria.jpg'),
    url: 'https://www.amazon.com/dp/B0F32BQ8C9',
  },
  {
    id: 'pole-star-and-albatross',
    title: 'Pole Star and Albatross',
    subtitle: 'Circumnavigating aboard Galiana WithSecure in the 2023 Ocean Globe Race',
    byline: 'Tapio Lehtinen, Paul Trammell and Ari Pusa',
    category: 'sailing',
    cover: asset('/images/books/pole-star-and-albatross.jpg'),
    url: 'https://www.amazon.com/dp/B0FFB4HY5D',
  },
  {
    id: 'on-a-belt-of-foaming-seas',
    title: 'On a Belt of Foaming Seas',
    subtitle: 'Sailing solo around the world via the three great capes in the 2018 Golden Globe Race',
    byline: 'Tapio Lehtinen, with Ari Pusa, Paul Trammell and Barry Pickthall',
    category: 'sailing',
    cover: asset('/images/books/on-a-belt-of-foaming-seas.jpg'),
    url: 'https://www.amazon.com/dp/B0B8PDMY5J',
  },
  {
    id: 'sailing-to-newfoundland',
    title: 'Sailing to Newfoundland',
    subtitle: 'A solo exploration of the south coast fjords',
    category: 'sailing',
    cover: asset('/images/books/sailing-to-newfoundland.jpg'),
    url: 'https://www.amazon.com/dp/B0BRZXT2H1',
    video: { youtubeId: '0IVpNZs1cr0', title: 'Sailing Solo from Florida to Maine, Sailing to Newfoundland, Part 1' },
    blurb:
      "In the summer of 2022, I sailed solo from Florida to Newfoundland, stopping along the way in Maine and Nova Scotia. I explored the remote fjords along Newfoundland's south coast, where mountains unchanged for millennia meet the ocean. In this book, I share my adventures and misadventures, and as always, I have included many photographs.",
    praise: {
      text: 'One of the best cruising accounts I have read in a long time. Trammell writes like he lives and sails, with keen attention to detail, a profound respect for nature, deep humility and, best of all, with an almost childlike sense of awe.',
      author: 'John Kretschmer',
    },
  },
  {
    id: 'journey-to-the-ragged-islands',
    title: 'Journey to the Ragged Islands',
    subtitle: 'Sailing solo through the Bahamas',
    category: 'sailing',
    cover: asset('/images/books/journey-to-the-ragged-islands.jpg'),
    url: 'https://www.amazon.com/dp/172688872X',
    video: { youtubeId: 'fQCaTsFITSY', title: 'Journey to the Ragged Islands, Episode 1' },
    blurb:
      "In 2018, I sailed alone to The Bahamas from St Augustine, Florida in my 30' Dufour Arpege, Sobrius, in search of uninhabited islands, coral reef, surf, and adventure. I found all, and some more so than I anticipated. I wrote this book while I was there, with the hope of sharing the adventure with you.",
  },
  {
    id: 'chasing-the-nomadic-dream',
    title: 'Chasing the Nomadic Dream',
    subtitle: 'Cutting ties and sailing away',
    category: 'sailing',
    cover: asset('/images/books/chasing-the-nomadic-dream.jpg'),
    url: 'https://www.amazon.com/dp/B08NZW9QP1',
    video: { youtubeId: 'Ot_7AgItHqE', title: 'Chasing the Nomadic Dream, Beaufort NC to Eleuthera' },
    blurb:
      "This sailing adventure begins in Massachusetts with the purchase of the author's boat, Windflower, a 1972 Cartwright 40, and follows her south to the Chesapeake, Beaufort, and a seven-day offshore passage to Eleuthera. The author spends four months in The Bahamas, exploring Eleuthera, the Exumas, and the Abacos, as the Covid-19 pandemic begins. Poetic and immersive, but also full of useful information about cruising in The Bahamas.",
  },
  {
    id: 'becoming-a-sailor',
    title: 'Becoming a Sailor',
    subtitle: 'A singlehand sailing adventure. Second edition, with a new epilogue',
    category: 'sailing',
    cover: asset('/images/books/becoming-a-sailor.jpg'),
    url: 'https://www.amazon.com/dp/1973478838',
    // Paul's video of the voyage in the book: Sobrius, St Petersburg to St Augustine via the Dry Tortugas.
    video: { youtubeId: 'Fs96k8cd-X0', title: 'Sailing Sobrius, a Singlehand Journey from St Petersburg to St Augustine' },
  },
  {
    id: 'alcoholics-not-anonymous',
    title: 'Alcoholics Not Anonymous',
    subtitle: 'A modern way to quit drinking',
    category: 'sobriety',
    cover: asset('/images/books/alcoholics-not-anonymous.jpg'),
    url: 'https://www.amazon.com/dp/1521594430',
    blurb:
      'Do you want to quit drinking for good? Do you want to do it without going to meetings? I quit drinking February 3, 2015, and have not relapsed once. I wrote this book about the techniques and strategies I developed and used, to help others get and stay sober.',
    note: "Sobriety coaching: if you've read the book and would like help getting sober, I'll text you daily for a nominal fee to check on your progress and offer advice. I'm not an addiction counselor or a certified life coach, but I have personal experience getting sober and helping others do it. Email me to ask.",
  },
  {
    id: 'joy-of-living-clean-and-sober',
    title: 'The Joy of Living Clean and Sober',
    category: 'sobriety',
    cover: asset('/images/books/joy-of-living-clean-and-sober.jpg'),
    url: 'https://www.amazon.com/dp/B09FS4T9V6',
  },
];

/** The books shown with covers on the home page; the rest appear as links. */
export const homeShelfIds = ['until-they-bury-me', 'last-voyage-of-asteria', 'pole-star-and-albatross', 'the-gold-box'];

export const bookshop = {
  title: 'My bookshop at Bookshop.org',
  text: 'Three curated lists of books: Novels I Love, Sailing Books, and Books about Writing. These are all books I have read and recommend. I also get a cut from the sales. Have a look, and help me stay afloat!',
};
