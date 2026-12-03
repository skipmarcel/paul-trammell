import { asset } from '@/lib/asset';
import type { ShowConfig, ShowEpisode, TopicFilter } from './types';
import { mergeEpisodes, roundedCount, type Feed } from './feed';
import feedJson from './feed/dreamChasers.json';

const feed = feedJson as Feed;

const img = (name: string) => asset(`/images/episodes/dream-chasers/${name}`);

const filters: TopicFilter[] = [
  { id: 'all', label: 'All topics' },
  { id: 'books', label: 'Books & writing', match: /\bbooks?\b|\bauthor|novel|writ(er|ing)|memoir|poet/i },
  {
    id: 'mind',
    label: 'Mind & relationships',
    match: /psycholog|therap|narciss|relationship|trauma|mental|friendship|addict|heartbreak/i,
  },
  { id: 'spirit', label: 'Spirituality', match: /spiritu|meditat|prayer|conscious|religio|\bsoul/i },
  {
    id: 'society',
    label: 'Society',
    match: /politic|election|\bwar\b|government|democra|food polic|\brace\b|history/i,
  },
  { id: 'film', label: 'Film & music', match: /\bfilm|movie|music|actor|director|songwrit|\bband\b/i },
  {
    id: 'living',
    label: 'Living by design',
    match: /off-?grid|adventure|travel|nomad|simpl|minimal|homestead|by design|restores/i,
  },
];

/**
 * Hand-written extras for episodes, matched to the Libsyn feed by `libsynId`: nicer titles and teasers,
 * guest/boat lines, photos, curated links and topic tags. An entry only shows while its episode is
 * among the latest 15 (or in the GGR collection); new episodes appear from the feed without one.
 */
const curated: ShowEpisode[] = [
  {
    number: 168,
    libsynId: '43968284',
    title: 'Writing Fantasy with a Military Background',
    guest: 'Mike Simpson',
    subtitle: 'Army Ranger, Green Beret, ER physician & novelist',
    teaser: 'From 32 years in special operations to writing epic fantasy about a 6,000-year-old dwarf.',
    notes:
      'Mike is a former Army Ranger and Special Forces Operator turned emergency medicine physician. He served 32 years in uniform, including six in a JSOC Special Missions Unit, and was awarded the Bronze Star with Valor. Since retiring he has hosted his own podcast, hunted escaped Nazis as an investigator on the History Channel series Hunting Hitler, and now writes the Fahlgrim Firebeard Saga.',
    topics: [
      'Becoming a Green Beret',
      'Counter-drug operations in Central America',
      'The “Marxist Revolutionary Playbook” used by narcos',
      'Life as a special forces medic',
      'Special operations as a meritocracy',
      'The CIA and Iran-Contra',
      'Writing fantasy & worldbuilding',
      'Recording audiobooks',
      'What if legends were real?',
      'Hunting Nazis',
      'MMA fight physician',
      'Stress inoculation & self-defense',
    ],
    tags: ['books'],
    // TODO: add the real "Mike's Books" URL from Paul's site.
    links: [],
    photos: [{ caption: 'Mike Simpson' }, { caption: 'The Fahlgrim Firebeard Saga', kind: 'book' }],
  },
  {
    number: 167,
    date: 'Nov 26, 2026',
    title: 'No One Talks About the War: Nina Kossman on Ukraine',
    guest: 'Nina Kossman',
    subtitle: 'Writer, poet & translator',
    teaser: 'Her new book of travels through Ukraine during the war, and the history that rarely gets talked about.',
    notes:
      'Nina is a bilingual writer, poet, translator of Russian poetry, painter and playwright who lives in New York. Her work has been translated into ten languages, and her new book is No One Talks About the War: Travels in Ukraine During the War.',
    topics: [
      'The “Holocaust by Bullets” in occupied Soviet territory',
      'The arms trade and the war',
      'Daily life in Ukraine',
      'Why some people stay in war zones',
      'Language and free speech',
      'Corruption',
      'Attitudes toward soldiers',
      'What Putin wants',
      'Her other books and art',
    ],
    tags: ['books', 'society'],
    links: [
      { label: 'Nina’s website', url: 'https://ninakossman.com/' },
      {
        label: 'No One Talks About the War (Amazon)',
        url: 'https://www.amazon.com/No-One-Talks-About-War-ebook/dp/B0H89TP8P6',
      },
    ],
    photos: [{ src: img('167-no-one-talks-about-the-war.jpg'), caption: 'No One Talks About the War', kind: 'book' }],
    libsynId: '43771909',
  },
  {
    number: 166,
    date: 'Nov 17, 2026',
    title: 'Author Ty Landers, Baby Queen',
    guest: 'Ty Landers',
    subtitle: 'Novelist',
    teaser: 'His debut novel Baby Queen, published by Harper Perennial and already optioned by HBO.',
    notes:
      'Ty holds an MFA in Creative Writing and Writing for the Performing Arts from UC Riverside. Born and raised in Alabama, he spent more than twenty years in Nashville and now lives in Milwaukee with his family. Baby Queen is his first novel.',
    topics: [
      'The real town behind the book',
      'Writing women characters',
      'Southern culture',
      'Books that made him a reader',
      'Stephen King',
      'Screenwriting & songwriting',
      'Getting an MFA',
      'Finding an agent',
      'The HBO option',
      'Surfing',
    ],
    tags: ['books'],
    links: [{ label: 'Ty’s website', url: 'https://www.tylandersfiction.com/' }],
    // TODO: the old page lists 8 "books mentioned" (Bookshop ISBNs 9780345806796, 9781439195260,
    // 9780441013593, 9780593098233, 9781640095267, 9781668095829, 9780063139671, 9780812987294).
    photos: [
      { caption: 'Baby Queen cover', kind: 'book' },
      { caption: 'Books mentioned in the episode', kind: 'book' },
      { caption: 'More books mentioned', kind: 'book' },
    ],
    libsynId: '43753389',
  },
  {
    number: 165,
    date: 'Nov 5, 2026',
    title: 'Love, Friendship, Heartbreak, Vampires, and Breaking Free of the Patterns that Define Us',
    guest: 'Michael Lauria',
    subtitle: 'Therapist, author & philosophical mythologist',
    teaser: 'A therapist with more than 25,000 hours in the chair on monsters, heartbreak and the patterns we repeat.',
    notes:
      'Michael has been in private practice since 2006 and has written 48 books, including Twenty Years in the Chair and The Three Sacrifices. He is also the mind behind The Architect, a body of work spanning more than thirty books and a podcast of over 500 episodes.',
    topics: [
      'What a philosophical mythologist is',
      'Monsters of the Collective Unconscious',
      'Betrayal and suppressed anger',
      'Vampires, werewolves and zombies',
      'Narcissism',
      'How friendships end',
      'Hospice and The Five Regrets of the Dying',
      'The value of solitude',
      'The Atlas, his AI',
    ],
    tags: ['mind', 'books'],
    links: [
      { label: 'Michael’s website', url: 'https://www.codexofthearchitect.com/' },
      {
        label: 'Twenty Years in the Chair (Amazon)',
        url: 'https://www.amazon.com/Twenty-Years-Chair-Therapist-Industry-ebook/dp/B0HL2JTM32',
      },
      { label: 'All of Michael’s books', url: 'https://www.amazon.com/stores/author/B0H5HTFLSF/allbooks' },
      { label: 'Recommended book (Bookshop)', url: 'https://bookshop.org/a/99304/9781401956004' },
    ],
    photos: [
      { caption: 'Twenty Years in the Chair', kind: 'book' },
      { caption: 'Recommended reading', kind: 'book' },
    ],
    libsynId: '43631869',
  },
  {
    number: 164,
    date: 'Oct 29, 2026',
    title: 'Narcissism, Gaslighting, and Bad First Dates',
    guest: 'Eva Levina',
    subtitle: 'Abuse-recovery expert & memoirist',
    teaser: 'How to recognize narcissistic abuse, gaslighting and the red flags that show up early.',
    notes:
      'Eva is an expert in narcissistic-abuse recovery, a speaker, and author of the memoir series Death Is No Reason to Stop Living, the story of surviving years of covert emotional abuse and rebuilding her life afterward.',
    topics: [
      'Meeting her future abuser',
      'Red flags',
      'Gaslighting',
      'Childhood trauma',
      'Codependency',
      'How to leave a bad relationship',
      'Emotional resilience',
      'Bad first dates',
      'What not to say to a victim',
    ],
    tags: ['mind'],
    links: [{ label: 'Eva’s books', url: 'https://www.evalevinabooks.com/' }],
    photos: [{ caption: 'Death Is No Reason to Stop Living', kind: 'book' }],
    libsynId: '43474314',
  },
  {
    number: 163,
    date: 'Oct 22, 2026',
    title: 'Elections Simplified: a Nonpartisan AI Tool to Tell You Who the Candidates Are',
    guest: 'Shu Yang',
    subtitle: 'Founder, Elections Simplified',
    teaser: 'A free site that explains, in plain language, who is on your ballot and how they have voted.',
    notes:
      'Shu built electionssimplified.com so voters can see who the candidates are, what their records are and what they have voted on, along with plain-language explanations of ballot measures. The site does not promote any candidate, party or agenda, and it is free.',
    topics: [
      'How the site works',
      'What inspired it',
      'Growing up in China',
      'His team and funding',
      'Improving the election system',
    ],
    tags: ['society'],
    links: [{ label: 'electionssimplified.com', url: 'https://electionssimplified.com/' }],
    photos: [],
    libsynId: '43393749',
  },
  {
    number: 162,
    libsynId: '43282438',
    title: 'Spiritual Intelligence, Transpersonal Psychology, and How Love Is a Perpetual Motion Machine',
    guest: 'Dr. Yosi Amram',
    subtitle: 'Psychologist & researcher',
    teaser:
      'The researcher behind the first academic theory of spiritual intelligence on leadership, gratitude and love.',
    notes:
      'A TEDx speaker and psychologist, Dr. Amram created the first academically recognized theory of spiritual intelligence and a model for spiritually intelligent leadership. His research has been cited over a thousand times, and he writes a regular column for Psychology Today.',
    topics: [
      'Growing up in Israel',
      'Transpersonal psychology',
      'The meaning of “eccentric”',
      'Finding your superpower',
      'Spiritual intelligence',
      'Leadership',
      'Gratitude',
      'Meditation and prayer',
      'Spiritually Intelligent Leadership',
    ],
    tags: ['spirit', 'mind'],
    links: [
      { label: 'si-relationship.com', url: 'https://si-relationship.com/' },
      { label: 'yamram.com', url: 'https://yamram.com/' },
      {
        label: 'Spiritually Intelligent Leadership',
        url: 'https://yosiamram.net/books-spiritually-intelligent-leadership/',
      },
    ],
    photos: [{ caption: 'Spiritually Intelligent Leadership', kind: 'book' }],
  },
  {
    number: 161,
    libsynId: '43196393',
    title: 'The Magical Life: a Guide to Building a World that Restores You',
    guest: 'RD Ravenwood',
    subtitle: 'Author, The Magical Life',
    teaser: 'Why we can walk ten miles through a theme park and feel alive, yet an ordinary workday wears us out.',
    notes:
      'A retired CIO and entrepreneur, RD brings a systems thinker’s eye to designing homes, routines and everyday experiences that restore us rather than drain us, drawing on theme parks, immersive environments, ritual and fantasy worlds.',
    topics: [
      'Growing up in Oregon',
      'Corporate burnout',
      'What Disneyland gets right',
      'Addictive phones and apps',
      'Flow states',
      'Sailing',
      'Geocaching',
      'Star Wars',
      'Living simply',
    ],
    tags: ['living', 'books'],
    links: [
      { label: 'RD Ravenwood’s website', url: 'https://magicallifebook.com/' },
      {
        label: 'The Magical Life (Amazon)',
        url: 'https://www.amazon.com/Magical-Life-Guide-Building-Restores/dp/B0HD97Q8WX',
      },
    ],
    photos: [{ caption: 'The Magical Life', kind: 'book' }],
  },
  {
    number: 160,
    libsynId: '42909172',
    title: 'Austin Galante: Making Movies, Making Music, and Creativity',
    guest: 'Austin Galante',
    subtitle: 'Filmmaker, actor & musician',
    teaser: 'Four feature films, 34 festival wins, and years touring as a musician.',
    notes:
      'Austin is an independent filmmaker, director, actor and cinematographer. His cult vampire road-trip comedy Sanguine Teeth on a Driftless Road won festival awards for Best Comedy and Best Director. He has also toured and produced music featuring artists like Cee-Lo Green, Snoop Dogg and KRS-One.',
    topics: [
      'Breaking into film',
      'Life as a gigging musician',
      'Stories from the road',
      'Writing and editing',
      'Discipline',
      'Living in Iowa',
      'Vampires',
      'AI in film',
    ],
    tags: ['film'],
    links: [
      {
        label: 'Watch Sanguine Teeth on a Driftless Road (Tubi)',
        url: 'https://tubitv.com/movies/100060857/sanguine-teeth-on-a-driftless-road',
      },
      { label: 'Instagram', url: 'https://www.instagram.com/austingalante/' },
      { label: 'YouTube', url: 'https://www.youtube.com/@realaustingalante' },
      { label: 'Facebook', url: 'https://www.facebook.com/AustinGalante/' },
      { label: 'Marshmallow Napalm', url: 'https://www.marshmallownapalm.online/' },
    ],
    photos: [{ caption: 'Sanguine Teeth on a Driftless Road' }, { caption: 'Austin on set' }],
  },
];

export const dreamChasersShow: ShowConfig = {
  slug: 'dream-chasers-and-eccentrics',
  name: 'Dream Chasers and Eccentrics',
  eyebrow: `The podcast · ${roundedCount(feed.total)} episodes · Weekly`,
  description:
    'Interviews with extraordinary people who make their own rules, chase their own dreams, live life by their own design, and achieve things the rest of us would never attempt.',
  artwork: asset('/images/podcasts/dream-chasers.jpg'),
  listen: [
    { label: 'Apple Podcasts', url: 'https://podcasts.apple.com/us/podcast/dream-chasers-and-eccentrics/id1703780632' },
    { label: 'Spotify', url: 'https://open.spotify.com/show/0z3Q6HQgrkqW6B71vomh6b' },
    { label: 'YouTube', url: 'https://www.youtube.com/channel/UCmeR3_HToyYxshN9lc3Jq4A' },
    { label: 'Deezer', url: 'https://www.deezer.com/show/1000178015' },
    { label: 'RSS', url: 'http://feeds.libsyn.com/482418/rss' },
    { label: 'Instagram', url: 'https://www.instagram.com/dreamchasersandeccentrics/' },
  ],
  support: [
    {
      label: 'Donate via PayPal',
      url: 'https://www.paypal.com/donate/?business=4EEXYSR4NKCH8&no_recurring=0&currency_code=USD',
    },
    { label: 'Support on Patreon', url: 'http://patreon.com/DreamChasersandEccentrics' },
  ],
  filters,
  archiveUrl: 'https://dreamchasersandeccentrics.libsyn.com/site',
  archiveLabel: 'Browse every episode',
  footerLinks: [{ label: 'Episode transcripts', url: 'https://www.paultrammell.com/dce-transcripts' }],
  episodes: mergeEpisodes(feed.episodes, curated, filters),
};

export const shortStories = [
  { title: 'Robot Gardener', meta: 'Ep. 159 · Science fiction' },
  { title: 'Alexa', meta: 'Ep. 156 · Sci-fi thriller' },
];
