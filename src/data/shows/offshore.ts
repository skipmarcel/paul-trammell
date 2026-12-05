import { asset } from '@/lib/asset';
import type { LinkItem, ShowConfig, ShowEpisode, TopicFilter } from './types';
import { mergeEpisodes, roundedCount, type Feed } from './feed';
import { withTranscripts } from './transcripts';
import feedJson from './feed/offshore.json';

const feed = feedJson as Feed;

const img = (name: string) => asset(`/images/episodes/offshore/${name}`);

const filters: TopicFilter[] = [
  { id: 'all', label: 'All topics' },
  { id: 'solo', label: 'Solo sailing', match: /\bsolo\b|single-?hand/i },
  { id: 'cruising', label: 'Cruising life', match: /cruis|live-?aboard|living aboard|kids on|family/i },
  {
    id: 'boatwork',
    label: 'Boat work',
    match: /repair|refit|rigging|engine|diesel|electrical|fiberglass|epoxy|windvane|autopilot|maintenance|boat ?work/i,
  },
  {
    id: 'destinations',
    label: 'Destinations',
    match:
      /panama|bahamas|caribbean|pacific|chile|patagonia|tierra del fuego|alaska|newfoundland|iceland|norway|croatia|greece|canar(y|ies)|mexico|south africa|new zealand|australia/i,
  },
  { id: 'ggr', label: 'GGR Interviews', heading: 'Golden Globe Race interviews', match: /golden globe|\bggr\b/i },
  { id: 'books', label: 'Books', match: /\bbooks?\b|\bauthor|novel|memoir/i },
];

/**
 * Hand-written extras for episodes, matched to the Libsyn feed by `libsynId`: nicer titles and teasers,
 * guest/boat lines, captions for the Libsyn photos (`photoNotes`), extra photos, curated links and topic
 * tags. An entry only shows while its episode is among the latest 15 (or in the GGR collection); new
 * episodes appear from the feed without one.
 */
const curated: ShowEpisode[] = [
  {
    number: 332,
    date: 'Nov 30, 2026',
    title: 'Marcello Quierolo, Global Solo Challenge Entrant',
    guest: 'Marcello Quierolo',
    subtitle: 'Elan 37',
    teaser:
      'Marcello is entered in the 2027 Global Solo Challenge, a solo nonstop race around the world. We talk about how he has set up his Elan 37 to sail alone through the Southern Ocean.',
    notes:
      'Marcello sails an Elan 37 and is entered in the 2027 Global Solo Challenge, a solo nonstop circumnavigation race. We cover sailing around northeast Italy, anchorages in Croatia, and every modification he has made to sail safely alone, from the hard dodger and emergency rudder to two autopilots, an extra-loud alarm and watertight bulkheads.',
    topics: [
      'Anchorages in NE Italy & Croatia',
      'Solo-sailing modifications',
      'Running backstays',
      'Code zero & bowsprit',
      'Top-down gennaker furling',
      'Hard dodger',
      'Emergency rudder',
      'Two autopilots',
      'Watertight bulkheads',
      'Southern Ocean',
    ],
    tags: ['solo'],
    links: [
      { label: 'Marcello’s GSC page', url: 'https://globalsolochallenge.com/en/marcello-queirolo-en/' },
      { label: 'Instagram', url: 'https://www.instagram.com/elan37iaiai/' },
    ],
    // Photos come from the Libsyn show notes; these are their captions.
    photos: [],
    photoNotes: {
      'MQ5.jpg': { caption: 'Marcello’s Elan 37 under sail' },
      'MQ4.jpg': { caption: 'Running rigging' },
      'MQ3.jpg': { caption: 'In the marina' },
      'MQ2.jpg': { caption: 'Dockside, rigged for solo racing' },
    },
    libsynId: '43797884',
    url: 'https://paultrammell.libsyn.com/marcello-quierolo-global-solo-challenge-entrant',
  },
  {
    number: 331,
    date: 'Nov 23, 2026',
    title: 'Captain Ky the Seaglass Guy is Back!',
    guest: 'Kyle Davis (Captain Ky)',
    subtitle: 'Tayana 50',
    teaser:
      'Kyle’s third time on the show. He funds his cruising by finding and selling sea glass, and catches us up on the Caribbean and a run of boat troubles.',
    notes:
      'Kyle Davis, aka Captain Ky the Seaglass Guy, sails a Tayana 50 and pays for his travels by finding and selling sea glass. Last time he was on, he told the story of getting dengue fever in Panama. Since then he has sailed from Bonaire to Puerto Rico, through the Caribbean and on to the Chesapeake Bay.',
    topics: [
      'Losing the autopilot in a storm',
      'Diagnosing electrical problems',
      'Windvane steering',
      'St. Barts, St. Kitts & Nevis',
      'Hunting sea glass',
      'Rescuing a baby boobie bird',
      'The Gulf Stream',
    ],
    tags: ['cruising', 'boatwork'],
    links: [
      { label: 'Instagram', url: 'https://www.instagram.com/captainkytheseaglassguy/' },
      { label: 'Facebook', url: 'https://www.facebook.com/SunsOutTonguesOut' },
    ],
    // Libsyn has four of the photos (captions below); the other two are added here.
    photoNotes: {
      'k4.jpg': { caption: 'His Tayana 50' },
      'k3.jpg': { caption: 'Captain Ky' },
      'k2.jpg': { caption: 'Crew dog in the dinghy' },
      'K1.jpg': { caption: 'Ashore with friends' },
    },
    photos: [
      { src: img('331-cockpit.jpg'), caption: 'At the helm' },
      { src: img('331-glass.jpg'), caption: 'Sea glass and marbles' },
    ],
    libsynId: '43785899',
    url: 'https://paultrammell.libsyn.com/captain-ky-the-seaglass-guy-is-back',
  },
  {
    number: 330,
    date: 'Nov 16, 2026',
    title: 'Stay Real, Stay Gone: Rick Page',
    guest: 'Rick Page',
    subtitle: 'Hans Christian 36',
    teaser:
      'The author of Get Real, Get Gone on his follow-up book, and what a background in disaster engineering taught him about choosing a seaworthy boat.',
    notes:
      'Rick Page’s first book, Get Real, Get Gone, shaped how a lot of sailors (Paul included) think about living aboard. Rick has a background in disaster engineering and thinks hard about what makes an offshore boat seaworthy, or not. His new book, Stay Real, Stay Gone, continues the theme.',
    topics: [
      'Learning to sail',
      'Steel boats',
      'Inspecting a boat',
      'Full keels vs. fin keels',
      'Seaworthiness',
      'The sunk-cost fallacy',
      'Diesel engines',
      'Watermakers',
      'Rick’s dream boat',
    ],
    tags: ['books', 'cruising'],
    links: [
      {
        label: 'Stay Real, Stay Gone (Amazon)',
        url: 'https://www.amazon.com/Stay-Real-Gone-transformational-downsize-ebook/dp/B09L5K4KWJ/',
      },
      {
        label: 'Get Real, Get Gone (Amazon)',
        url: 'https://www.amazon.com/Get-Real-Gone-Become-Forever-ebook/dp/B012BYBDD0/',
      },
      {
        label: 'The Magic of the Swatchways (Amazon)',
        url: 'https://www.amazon.com/Magic-Swatchways-Maurice-Griffiths/dp/1574090429/',
      },
    ],
    // Libsyn has two of the covers; Swatchways is added here.
    photoNotes: {
      'srsg.avif': { caption: 'Stay Real, Stay Gone', kind: 'book' },
      'grgg.avif': { caption: 'Get Real, Get Gone', kind: 'book' },
    },
    photos: [{ src: img('330-swatchways.jpg'), caption: 'The Magic of the Swatchways', kind: 'book' }],
    libsynId: '43760474',
    url: 'https://paultrammell.libsyn.com/stay-real-stay-gone-rick-page',
  },
  {
    number: 329,
    date: 'Nov 9, 2026',
    title: 'Eli van den Broek: Fiberglass, Epoxy and Technical Details of Sailboat Repair',
    guest: 'Eli van den Broek, Coolnautics',
    subtitle: 'Van de Stadt',
    teaser:
      'A boatbuilder, offshore sailor and instructor who coached Golden Globe Race entrants, and repaired Guy de Boer’s boat in the Canary Islands during the 2022 race.',
    notes:
      'Eli is a boatbuilder, offshore sailor and instructor, and founder of Coolnautics. He coached several Golden Globe Race entrants and flew to the Canary Islands during the 2022 race to repair Guy de Boer’s boat, Spirit.',
    topics: ['Fiberglass repair', 'Epoxy', 'Coaching GGR sailors', 'Canary Islands repair', 'Van de Stadt designs'],
    tags: ['boatwork', 'ggr'],
    links: [
      { label: 'Coolnautics', url: 'http://www.coolnautics.com/' },
      { label: 'Instagram', url: 'https://www.instagram.com/elivandenbroek/' },
      { label: 'Facebook', url: 'https://www.facebook.com/profile.php?id=100063696272697' },
      { label: 'Van de Stadt Design', url: 'https://www.stadtdesign.com/' },
    ],
    photos: [
      { caption: 'Repairing Spirit in the Canaries' },
      { caption: 'Eli’s Van de Stadt' },
      { caption: 'A traditional Lemsteraak' },
    ],
    libsynId: '43681834',
    url: 'https://paultrammell.libsyn.com/eli-van-den-broek-fiberglass-epoxy-and-technical-details-about-sailboat-repair',
  },
  {
    number: 328,
    date: 'Nov 2, 2026',
    title: 'Tierra del Fuego via the Panama Canal, Peru and Chile',
    guest: 'Eli Westervelt & Hayden Childs',
    subtitle: 'Outbound 46',
    teaser: 'Down the west coast of South America, through the Chilean canals and around Tierra del Fuego.',
    notes:
      'Eli Westervelt and Hayden Childs took Eli’s Outbound 46 through the Panama Canal and down the west coast of South America, then through the Chilean canals and around Tierra del Fuego.',
    topics: ['Panama Canal', 'Peru', 'Chilean canals', 'Tierra del Fuego', 'Cruising guides'],
    tags: ['destinations'],
    links: [{ label: 'The cruising guide (Amazon)', url: 'https://www.amazon.com/dp/8865944315' }],
    photos: [
      { caption: 'Eli’s father' },
      { caption: 'The cruising guide', kind: 'book' },
      { caption: 'Hayden Childs' },
    ],
    libsynId: '43567339',
    url: 'https://paultrammell.libsyn.com/tierra-del-fuego-via-the-panama-canal-peru-and-chile-eli-westervelt-and-hayden-childs',
  },
  {
    number: 327,
    date: 'Oct 26, 2026',
    title: 'Sailing Solo on a Swan 40',
    guest: 'Duarte Champalimaud',
    subtitle: '1972 Swan 40',
    teaser:
      'From Cascais, Portugal, Duarte sailed his 1972 Swan 40 solo across the Atlantic, from the Canaries to Martinique.',
    notes:
      'Duarte lives in Cascais, Portugal, and sailed his 1972 Swan 40 solo across the Atlantic, from the Canary Islands to Martinique, dealing with osmosis repairs along the way.',
    topics: ['Solo sailing', 'Osmosis repair', 'Canaries to Martinique'],
    tags: ['solo', 'destinations'],
    links: [
      { label: 'Instagram', url: 'https://www.instagram.com/starswan40/' },
      { label: 'Recommended book (Bookshop)', url: 'https://bookshop.org/a/99304/9781049293974' },
    ],
    photos: [{ caption: 'Duarte’s 1972 Swan 40' }, { caption: 'Crossing the Atlantic' }],
    libsynId: '43434524',
    url: 'https://paultrammell.libsyn.com/sailing-solo-on-a-swan-40-duarte-champalimaud',
  },
  {
    number: 326,
    date: 'Oct 19, 2026',
    title: 'Bouncing Back from Losing a Boat',
    guest: 'Dave & Beth Mortell, Sailing Life Warriors',
    subtitle: 'Leopard 45',
    teaser: 'After losing their catamaran to a fire in the Bahamas, the Mortells bought a Leopard 45 and kept sailing.',
    notes:
      'Dave and Beth Mortell of Sailing Life Warriors lost their catamaran to a fire in the Bahamas. Instead of giving up, they bought a Leopard 45 and kept cruising with their kids.',
    topics: ['Losing a boat to fire', 'Starting over', 'Kids on boats', 'Cruising community'],
    tags: ['cruising'],
    links: [{ label: 'sailinglifewarriors.com', url: 'https://sailinglifewarriors.com/' }],
    photos: [{ caption: 'The Mortell family' }, { caption: 'Their Leopard 45' }],
    libsynId: '43340509',
    url: 'https://paultrammell.libsyn.com/bouncing-back-from-losing-a-boat-dave-and-beth-mortell-sailing-life-warriors',
  },
  {
    number: 325,
    date: 'Oct 12, 2026',
    title: 'Pacific Mexico to France: The Mental Side of Sailing Offshore',
    guest: 'Colm Walker',
    subtitle: 'Tayana 37',
    teaser:
      'Signed up for the Golden Globe Race but kept from the start, Colm sailed his Tayana 37 solo from Mexico to France instead.',
    notes:
      'Colm was signed up for the Golden Globe Race but did not make the start. Instead he sailed his Tayana 37 solo from Pacific Mexico to France, and talks about the mental side of long solo passages.',
    topics: ['Mental preparation', 'Solitude', 'GGR preparation', 'Solo passage-making'],
    tags: ['solo', 'ggr'],
    links: [
      { label: 'Colm’s GGR website', url: 'https://www.colmwalkerggr.com/' },
      { label: 'The Wisdom Dojo', url: 'https://thewisdomdojo.org/' },
      { label: 'Facebook', url: 'https://www.facebook.com/colm.walker' },
    ],
    photos: [{ caption: 'Colm’s Tayana 37' }, { caption: 'Pacific Mexico to France' }],
    libsynId: '43207293',
    url: 'https://paultrammell.libsyn.com/colm-walker-pacific-mexico-to-france-the-mental-components-of-sailing-offshore',
  },
];

export const offshoreShow: ShowConfig = {
  slug: 'offshore-sailing-and-cruising',
  name: 'Offshore Sailing and Cruising with Paul Trammell',
  eyebrow: `The podcast · ${roundedCount(feed.total)} episodes · Weekly`,
  description:
    'Interviews with offshore sailors and people in the industry: exciting stories and useful information so we can better enjoy, and better prepare for, our own adventures.',
  artwork: asset('/images/podcasts/offshore-sailing.jpg'),
  listen: [
    {
      label: 'Apple Podcasts',
      url: 'https://podcasts.apple.com/us/podcast/offshore-sailing-and-cruising-with-paul-trammell/id1521702830',
    },
    { label: 'Spotify', url: 'https://open.spotify.com/show/43BRR4wQvubJgPs9NDwafH' },
    { label: 'YouTube', url: 'https://www.youtube.com/user/paulwtrammell' },
  ],
  support: [
    { label: 'Support on Patreon', url: 'http://patreon.com/paultrammell' },
    // Same PayPal account as the Dream Chasers page.
    {
      label: 'Donate via PayPal',
      url: 'https://www.paypal.com/donate/?business=4EEXYSR4NKCH8&no_recurring=0&currency_code=USD',
    },
  ],
  filters,
  archiveUrl: 'https://offshoresailingandcruising.libsyn.com/',
  archiveLabel: `Browse all ${roundedCount(feed.total)} episodes on my Libsyn`,
  episodes: withTranscripts(mergeEpisodes(feed.episodes, curated, filters), 'offshore'),
  collections: {
    ggr: () =>
      import('./feed/offshore-ggr.json').then((m) =>
        withTranscripts(mergeEpisodes((m.default as Feed).episodes, curated, filters, ['ggr']), 'offshore'),
      ),
  },
};

export interface Sponsor extends LinkItem {
  logo: string;
  /** A person to call, shown on the sponsor's tile under the logo. */
  contact?: { name: string; phone: string };
}

export const offshoreSponsors: Sponsor[] = [
  { label: 'Sailboats For Sale', url: 'https://sailboatsforsale.com/', logo: asset('/images/sponsors/sailboats.jpg') },
  {
    label: 'Meridian Marine Electrical',
    url: 'https://www.meridian-marine-electrical.com/',
    logo: asset('/images/sponsors/meridian.jpg'),
    contact: { name: 'Owen Murphy', phone: '+1-561-827-5457' },
  },
  { label: 'Sail Libra', url: 'https://www.saillibra.com/', logo: asset('/images/sponsors/saillibra.jpg') },
  {
    label: 'Tapio Lehtinen Sailing',
    url: 'https://www.tapiolehtinensailing.fi/',
    logo: asset('/images/sponsors/tapio.jpg'),
  },
  { label: 'Blu3', url: 'https://www.diveblu3.com/', logo: asset('/images/sponsors/blu3.jpg') },
  { label: 'Signalmate', url: 'https://signalmate.com/', logo: asset('/images/sponsors/signalmate.jpg') },
];
