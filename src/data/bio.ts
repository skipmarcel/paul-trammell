import { asset } from '@/lib/asset';

/**
 * The Bio page (/bio), carried over from the old Wix page /paul-trammell.
 * In `paragraphs`, *text* is italic (boat names) and [text](/path) is a link.
 */

export interface BioSlide {
  src: string;
  alt: string;
  /** CSS object-position, so the crop keeps Paul in frame on wide and narrow screens. */
  focus: string;
}

/** Photos for the full-width fade at the top of the page, in order. */
export const bioSlides: BioSlide[] = [
  {
    src: asset('/images/bio/dinghy.jpg'),
    alt: 'Paul in a wetsuit, sitting on the side of a red inflatable dinghy on open water',
    focus: '55% 40%',
  },
  {
    src: asset('/images/bio/foredeck.jpg'),
    alt: 'Paul in red foul-weather gear on deck under sail, the dinghy lashed on the foredeck',
    focus: '60% 35%',
  },
  {
    src: asset('/images/bio/bow-silhouette.jpg'),
    alt: 'Black and white silhouette of Paul sitting cross-legged on the bow at dusk, arms open',
    focus: '50% 45%',
  },
  {
    src: asset('/images/bio/at-anchor.jpg'),
    alt: 'Paul in a red jacket on deck at anchor, a wooded shoreline behind',
    focus: '35% 35%',
  },
  {
    src: asset('/images/bio/shaka.jpg'),
    alt: 'Paul smiling and giving a shaka in a calm mangrove anchorage at sunset',
    focus: '45% 35%',
  },
];

export const bioIntro = {
  eyebrow: 'Bio',
  title: 'Paul Trammell',
  tagline: 'Author, sailor, podcaster',
  lead: 'Biologist, carpenter, bass player, and since 2015, a sober sailor and writer living aboard Windflower.',
  facts: [
    { label: 'Grew up', value: 'Charleston, West Virginia' },
    { label: 'Studied', value: 'Biology, FIT and West Virginia University' },
    { label: 'Sober since', value: '2015' },
    { label: 'Home', value: 'Windflower, a 1972 Cartwright 40' },
  ],
};

export const bioParagraphs: string[] = [
  'Hello sailors, book lovers, friends, and everyone else! Thanks for visiting my website. Here you will find links to all of my books, my podcast, podcast interviews of me, and a few other treats.',
  "Though my life has taken a few turns, some things have remained the same. I have always been in love with nature, and I have always been some sort of an artist. I grew up in Charleston, West Virginia, then went to college at Florida Institute of Technology in Melbourne, Florida, where I studied biology. I also became a surfer at FIT, and over thirty years later, I still surf. I then went to West Virginia University, where I got a Master's Degree in Biology. Here, I became an avid mountain biker and even got into racing. At this point in my life, I didn't know where to go next, and I ended up teaching 9th-grade biology and algebra at a boarding school in Connecticut. I didn't like it.",
  'After Connecticut, I was without direction, and I soon returned to Florida and got a job framing houses. Over the coming years, I was a bicycle mechanic, a realtor, an environmental consultant, and a landlord, but I ended back up in construction and eventually became a finish carpenter. During my 23 years in St Augustine, Florida, my main goal was to be a professional musician, and I played bass or guitar in many bands. All of the bands played original music, and I wrote much of it. But this all began changing when I decided to give up some bad habits.',
  'In 2015, I quit drinking, and my life began changing dramatically and rapidly, all for the better. I wrote my first book about my experience getting sober, and the methods I developed in order to do so. This book is "[Alcoholics Not Anonymous](/books#alcoholics-not-anonymous)."',
  'While seeking out substitutes for alcohol, I rediscovered my love for adventure. I was canoeing in the Okefenokee swamp on a five-day solo canoeing and camping trip when I realized that I needed to become a sailor. When I returned home, I began devouring sailing nonfiction books. I used the money I saved from my first year of not drinking to buy a week-long sailing class with ASA.',
  'After the class, I was able to crew on a boat that was sailing from St Lucia to Puerto Rico, and I loved every minute of it. Soon after, I sailed from St Augustine, FL, to The Bahamas with friends, and this sealed it for me. I bought a boat later that year (2016).',
  'My first boat, *Sobrius*, was a 30-foot 1972 Dufour Arpege. I bought her in St Petersburg, FL, and sailed her alone to the Dry Tortugas, then Miami, and finally to St Augustine. The trip covered 1000 miles. I wrote about this experience, which will never be duplicated, in my second book: "[Becoming a Sailor](/books#becoming-a-sailor)."',
  'In 2018, I sailed alone to The Bahamas and spent 2 months exploring the islands. My big goal was to reach the Ragged Islands, an archipelago of uninhabited islands, remote and starkly beautiful. I succeeded in reaching the Ragged Islands, and had many adventures, and a near-death experience or two. I wrote about this in my third book: "[Journey to the Ragged Islands](/books#journey-to-the-ragged-islands)."',
  'Next, I wanted to write a book about the band I was in, specifically our first tour. I was in an original reggae band, I-Vibes, and our first tour was on a converted school bus that ran on vegetable oil. We spent two weeks driving throughout the southeast and Appalachia playing mostly bar gigs. I started writing the book and quickly decided that it would be more fun to write if it was fiction. This became my fourth book: "[Dead Flowers on Wednesday](/books#dead-flowers-on-wednesday)."',
  'In the summer of 2019, I sold my house and my boat and bought a bigger boat, a 1972 Cartwright 40, *Windflower*. I bought her in Massachusetts, worked on her for a month, then sailed in late October to the Chesapeake Bay. I worked on her there for two months, then sailed to Beaufort, NC, and finally to The Bahamas, solo.',
  'I arrived at Eleuthera on New Years Day and spent four months in The Bahamas. I wrote about this experience in my book "[Chasing the Nomadic Dream](/books#chasing-the-nomadic-dream)."',
  'I wrote my second novel, "[The Gold Box](/books#the-gold-box)," based on my dream of finding treasure and the question of what to do once you find it.',
  'I wrote another book about sobriety, this time based more on research and also from the perspective of having been sober for seven years. This is "[The Joy of Living Clean and Sober](/books#joy-of-living-clean-and-sober)."',
  '"[On a Belt of Foaming Seas](/books#on-a-belt-of-foaming-seas)" was a collaboration with Tapio Lehtinen, Barry Pickthall, and Ari Pusa. The book documents Tapio\'s 2018 Golden Globe Race campaign, in which he sailed around the world solo and nonstop.',
  'One of my original dreams about sailing was to sail to Newfoundland, in effort to find somewhere where raw nature and uninhabited wilderness met the ocean. This is difficult to find anywhere in the world, since most coastlines are either inhabited or don\'t have anywhere to anchor. I made it there in 2023 and wrote about it in "[Sailing to Newfoundland](/books#sailing-to-newfoundland)."',
  // The Wix page said to find the chapters "in the menu above"; they're now a PDF on the Books page.
  'My latest novel is a psychological thriller called "[Until They Bury Me](/books#until-they-bury-me)." You can read the first four chapters for free on the [Books page](/books#until-they-bury-me).',
  '*Windflower* and I are now sailing around the Caribbean, exploring the islands, and living the dream: sailing, surfing, spearfishing, and writing about it.',
];
