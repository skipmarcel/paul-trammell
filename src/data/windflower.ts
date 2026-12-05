import { asset } from '@/lib/asset';

export const boatLinks = {
  sailboatData: 'https://sailboatdata.com/sailboat/cartwright-40/',
  designer: 'https://sailboat.guide/jerry-cartwright',
};

/** Specs from sailboatdata.com (note: it lists first-built as 1975; Paul's boat is a 1972). */
export const specs: { label: string; value: string }[] = [
  { label: 'Designer', value: 'Jerry Cartwright' },
  { label: 'Rig', value: 'Cutter' },
  { label: 'Hull', value: 'Long keel' },
  { label: 'Length overall', value: '40 ft' },
  { label: 'Waterline', value: '30.7 ft' },
  { label: 'Beam', value: '11.3 ft' },
  { label: 'Draft', value: '5.8 ft' },
  { label: 'Displacement', value: '23,500 lb' },
  { label: 'Ballast', value: '10,500 lb lead' },
];

export const refit: string[] = [
  'New bimini',
  'New hatches',
  'Solar panels',
  'Davits',
  'Hydrovane windvane',
  'Radar moved up the mast',
];

/** `href` links a stop to a section further down the page. */
export const ports: { when: string; name: string; href?: string }[] = [
  // Paul's list, Dec 2026.
  { when: 'Jan 2021', name: 'The Bahamas' },
  { when: 'Apr 2021', name: 'San Andrés, Colombia' },
  { when: 'May 2021', name: 'Bocas del Toro, Panama' },
  { when: 'Nov 2021', name: 'Port Antonio, Jamaica' },
  { when: 'Dec 2021', name: 'Great Inagua, The Bahamas' },
  { when: 'Mar 2022', name: 'St. Augustine, FL' },
  { when: 'May 2022', name: 'Maine' },
  { when: 'Jun 2022', name: 'Lunenburg, Nova Scotia, Canada' },
  { when: 'Jun 2022', name: 'Newfoundland', href: '#newfoundland' },
  { when: 'Sep – Dec 2022', name: 'Various ports to Melbourne, FL' },
  { when: 'Feb 2023', name: 'The Bahamas' },
  { when: 'May 2023', name: 'Bocas del Toro, Panama' },
  { when: 'Now', name: 'Various ports within Panama' },
];

export interface LogPhoto {
  src: string;
  place: string;
  caption: string;
}

export interface Leg {
  id: string;
  tab: string;
  number: string;
  title: string;
  when: string;
  note: string;
  photos: LogPhoto[];
}

const img = (name: string) => asset(`/images/windflower/${name}`);

export const legs: Leg[] = [
  {
    id: 'leg-1',
    tab: 'Leg 1',
    number: 'Leg 01',
    title: 'Massachusetts to the Chesapeake',
    when: 'October – Fall 2019',
    note: 'Taking delivery, then the first trip south, with Little Flower strapped to the deck and a new bimini going on at Gloucester Point.',
    photos: [
      { src: img('bought.jpg'), place: 'Massachusetts · Oct 2019', caption: 'Windflower the day I bought her' },
      { src: img('chesapeake.jpg'), place: 'Chesapeake Bay · Fall 2019', caption: 'Heading south, Little Flower strapped to the deck' },
      { src: img('bimini.jpg'), place: 'Gloucester Point, VA', caption: 'The new bimini, from above' },
      { src: img('littleflower.jpg'), place: 'Gloucester Point, VA', caption: 'Little Flower, painted red, on the new davits' },
    ],
  },
  {
    id: 'leg-2',
    tab: 'Leg 2',
    number: 'Leg 02',
    title: 'Down the coast to Beaufort',
    when: 'December 2019',
    note: 'From Gloucester Point, Virginia, to Beaufort, North Carolina, to wait for a weather window to cross.',
    photos: [
      { src: img('beaufort.jpg'), place: 'Gloucester Point → Beaufort', caption: 'Under the red bimini, December 2019' },
      { src: img('sunset.jpg'), place: 'Beaufort, NC', caption: 'Sunset at the dock' },
    ],
  },
  {
    id: 'leg-3',
    tab: 'Leg 3',
    number: 'Leg 03',
    title: 'Offshore to Eleuthera',
    when: 'Dec 26, 2019 – Jan 1, 2020',
    note: 'Six days offshore from Beaufort to the Bahamas, arriving in time for the new year.',
    photos: [
      { src: img('passage1.jpg'), place: 'Offshore · Atlantic', caption: 'Making miles toward the Bahamas' },
      { src: img('passage2.jpg'), place: 'Offshore · Atlantic', caption: 'Spray on the foredeck' },
      { src: img('sky.jpg'), place: 'Offshore · Atlantic', caption: 'Evening sky on passage' },
    ],
  },
  {
    id: 'bahamas',
    tab: 'Bahamas',
    number: 'Leg 04',
    title: 'Cruising the Bahamas',
    when: 'January – April 2020',
    note: 'Eleuthera, Spanish Wells and the Abacos: anchoring at Fowl Cay and in the slough at Double Breasted Cay.',
    photos: [
      { src: img('meeks.jpg'), place: 'Meeks Patch, Eleuthera', caption: 'At anchor, January 2020' },
      { src: img('mast.jpg'), place: 'Spanish Wells', caption: 'Up the mast' },
      { src: img('dinghy.jpg'), place: 'The Bahamas', caption: 'Little Flower under sail' },
      { src: img('fowl-cay.jpg'), place: 'Fowl Cay, the Abacos', caption: 'Windflower in the shallows' },
      { src: img('hopetown.jpg'), place: 'Hopetown, the Abacos', caption: 'Anchored below the lighthouse' },
    ],
  },
  {
    id: 'refit',
    tab: 'Refit',
    number: 'Leg 05',
    title: 'Back to St. Augustine for a refit',
    when: 'May 2020',
    note: 'Hauled out at Oasis Boatyard for solar, new hatches, a Hydrovane windvane and the radar moved up the mast.',
    photos: [{ src: img('oasis.jpg'), place: 'Oasis Boatyard, St. Augustine', caption: 'On the hard, May 2020' }],
  },
];

/**
 * The 2022 voyage to Newfoundland, which became the book "Sailing to Newfoundland". Carried over from the old
 * Wix page /sailing-to-newfoundland. The cover and Amazon link come from src/data/books.ts.
 */
export const newfoundland = {
  bookId: 'sailing-to-newfoundland',
  eyebrow: 'Summer 2022 · Now a book',
  title: 'Sailing to Newfoundland',
  subtitle: 'A solo exploration of the south coast fjords',
  // Paul's text from the Wix page, with three typos fixed ("in unique", "along a the", "the book it").
  story: [
    "In the summer of 2022, I sailed solo from Florida to Newfoundland, stopping along the way in Maine and Nova Scotia. I explored the remote fjords along Newfoundland's south coast, and in the process, fulfilled a goal I set for myself years earlier.",
    'I was drawn to this area as I was searching for a place where wilderness met the ocean, a place where I could sail and anchor, yet be exposed to raw nature. Newfoundland is unique in this. Few places exist in the world where one can anchor in true wilderness, but the fjords along the south coast are abundant in wilderness, nature, and grandeur. Here, mountains unchanged for millennia meet the ocean.',
    'Few people live along the central south coast, and there are no roads. The only town along the 60-mile stretch of the coast where I focused my attention is the outport of Francois, accessible only by boat, and where a way of life forgotten by the rest of the world still exists.',
    'In this book, I share my adventures and misadventures, and as always, I have included many photographs. I hope you enjoy the book as much as I enjoyed the journey.',
  ],
  praise: {
    intro: 'Praise from author and sailing legend John Kretschmer',
    // Quoted as written; "Journey to Newfoundland" was the book's working title.
    text: '"Journey to Newfoundland" is one of the best cruising accounts I have read in a long time. Paul Trammell\'s latest book, describing his single-handed sail from Florida to Newfoundland, is a wise, inspiring tale that reminds me of Rockwell Kent\'s classic, "N by E." Trammell writes like he lives and sails, with keen attention to detail, a profound respect for nature, deep humility and, best of all, with an almost childlike sense of awe. He never fails to embrace the majesty of this dramatic coast as he pilots his 40\' cutter "Windflower" into one stunning anchorage after another, not a small task for a single-hander. He sets off on hikes and climbs the rugged edges, determined to find a secret trout pond or just a glimpse of his boat from a higher perspective. Through the course of the book Newfoundland changes from a dreamy destination, to a forbidding land of rock and fog, to a challenging but enchanted cruising ground with some of, in Trammell\'s words, "the nicest people in the world."',
    author: 'John Kretschmer',
    authorUrl: 'https://www.johnkretschmersailing.com',
  },
};
