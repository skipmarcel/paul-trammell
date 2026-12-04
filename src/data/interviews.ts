/**
 * Interviews: other people's shows that have had Paul on (/interviews), carried over from the old Wix page
 * /interviews. Links and dates were checked in Dec 2026; broken Wix links were replaced with working ones.
 * The page sorts by each interview's newest episode and features the three newest with a player.
 */

export type InterviewTopic = 'sailing' | 'writing' | 'sobriety' | 'dream';

export const interviewTopics: { value: InterviewTopic; label: string }[] = [
  { value: 'sailing', label: 'Sailing & life aboard' },
  { value: 'writing', label: 'Writing & books' },
  { value: 'sobriety', label: 'Sobriety & recovery' },
  { value: 'dream', label: 'Chasing the dream' },
];

/** A player for the featured interviews. */
export type InterviewEmbed =
  | { kind: 'youtube'; id: string }
  | { kind: 'spotify'; id: string }
  | { kind: 'apple'; src: string };

export interface InterviewLink {
  /** Where it goes: 'Apple Podcasts', 'Spotify', 'YouTube', 'Website', 'Podbean'. The first is the main button. */
  label: string;
  url: string;
}

export interface InterviewEpisode {
  title: string;
  /** YYYY-MM-DD */
  date: string;
  links: InterviewLink[];
  embed?: InterviewEmbed;
}

export interface Interview {
  id: string;
  show: string;
  host?: string;
  topics: InterviewTopic[];
  summary: string;
  /** Newest first. */
  episodes: InterviewEpisode[];
}

const apple = (url: string): InterviewLink => ({ label: 'Apple Podcasts', url });
const youtube = (id: string): InterviewLink => ({ label: 'YouTube', url: `https://www.youtube.com/watch?v=${id}` });
const spotify = (id: string): InterviewLink => ({ label: 'Spotify', url: `https://open.spotify.com/episode/${id}` });
const website = (url: string): InterviewLink => ({ label: 'Website', url });

const unsorted: Interview[] = [
  {
    id: 'spirit-talk',
    show: 'Spirit Talk Show: Bedtime Stories for Grown-Ups',
    host: 'Doyle',
    topics: ['sailing', 'writing', 'dream'],
    summary:
      'Paul on deciding to stop waiting for life and sail straight into it, with reflections on creativity, surfing, spearfishing in Caribbean waters, and a Spirit Talk tribute story and poem about his journey.',
    episodes: [
      {
        title: 'Chasing the Wind: Sailing the World, Writing Stories, and Living the Adventure',
        date: '2026-04-22',
        links: [apple('https://podcasts.apple.com/us/podcast/s6-ep17-paul-trammell-chasing-the-wind-sailing-the/id1736540651?i=1000763145053')],
        embed: {
          kind: 'apple',
          src: 'https://embed.podcasts.apple.com/us/podcast/s6-ep17-paul-trammell-chasing-the-wind-sailing-the/id1736540651?i=1000763145053',
        },
      },
    ],
  },
  {
    id: 'online-for-authors',
    show: 'Online For Authors',
    topics: ['writing'],
    summary: 'A conversation about Until They Bury Me, Paul’s psychological thriller.',
    episodes: [
      {
        title: 'Love, Lies, and a Man in Gray: When Rekindled Romance Turns Unhinged',
        date: '2026-03-16',
        links: [
          youtube('KoAJc2pge9c'),
          apple('https://podcasts.apple.com/us/podcast/love-lies-and-a-man-in-gray-when-rekindled/id1550829535?i=1000755741270'),
        ],
        embed: { kind: 'youtube', id: 'KoAJc2pge9c' },
      },
    ],
  },
  {
    id: 'on-the-rise',
    show: 'On the Rise',
    host: 'Pete Kuc',
    topics: ['sobriety', 'sailing'],
    summary: 'Pete sits down with Paul about his years playing in bands, quitting drinking at 44, and the writing and sailing life that followed.',
    episodes: [
      {
        title: 'He Quit Drinking at 44… Now He Sails the Caribbean',
        date: '2026-03-09',
        links: [youtube('8iLezKCNC4o')],
        embed: { kind: 'youtube', id: '8iLezKCNC4o' },
      },
    ],
  },
  {
    id: 'writers-on-writing',
    show: 'Writers on Writing',
    topics: ['writing'],
    summary:
      'Recorded while Paul was at anchor in Bocas del Toro, Panama: writing ten books from a sailboat, and his nautical thriller Identity Crisis.',
    episodes: [
      {
        title: 'Paul Trammell, author, podcaster, sailor',
        date: '2025-11-11',
        links: [
          website('https://www.writers-on-writing.com/writersonwriting/paul-trammell-author-podcaster-sailor'),
          spotify('5lGAkBCS3JdxVyaVYYoJPP'),
          apple('https://podcasts.apple.com/us/podcast/paul-trammell-author-podcaster-sailor/id1637665605?i=1000736300492'),
        ],
        embed: { kind: 'spotify', id: '5lGAkBCS3JdxVyaVYYoJPP' },
      },
    ],
  },
  {
    id: 'passages-from-the-heart',
    show: 'Passages From The Heart',
    topics: ['sailing', 'dream'],
    summary: 'Two conversations, a month apart: the nomadic sailing life, then living full of stoke as a solo sailor.',
    episodes: [
      {
        title: 'Living Full of Stoke with Solo Sailor Paul Trammell (Ep 19)',
        date: '2025-09-07',
        links: [youtube('nvee7CANV5E')],
      },
      {
        title: 'Sailing the Nomadic Life with Paul Trammell (Ep 3)',
        date: '2025-08-09',
        links: [
          youtube('GrEtJ3XlrbY'),
          apple('https://podcasts.apple.com/us/podcast/sailing-the-nomadic-life-with-paul-trammell-ep-3/id1832080208?i=1000721323850'),
        ],
      },
    ],
  },
  {
    id: 'exit-plan-writer',
    show: 'Exit Plan: Writer',
    topics: ['writing', 'dream'],
    summary:
      'Leaving everything to build a writing life aboard a sailboat: creativity, solitude, writing routines, and earning a living from several kinds of writing.',
    episodes: [
      {
        title: 'A Writing Life at Sea (EP06)',
        date: '2025-08-05',
        links: [
          apple('https://podcasts.apple.com/us/podcast/ep06-a-writing-life-at-sea-with-paul-trammell/id1823536686?i=1000720798698'),
          { label: 'Podbean', url: 'https://www.podbean.com/ew/dir-ayw9z-26df23ec' },
        ],
      },
    ],
  },
  {
    id: '5am-podcast',
    show: '5AM Podcast',
    host: 'Michael Klassen',
    topics: ['sobriety', 'dream'],
    summary: 'How Paul changed his life through sailing, sobriety and storytelling, from a bucket-list adventure to seasoned sailor and author.',
    episodes: [
      {
        title: 'From Addiction to Adventure: Sailing, Sobriety & Creative Rebirth (Ep 42)',
        date: '2025-04-11',
        links: [
          youtube('hOVDG4t2eVI'),
          apple('https://podcasts.apple.com/us/podcast/from-addiction-to-adventure-paul-trammell-sailing-sobriety/id1790523663?i=1000703160162'),
        ],
      },
    ],
  },
  {
    id: 'a-joyful-rebellion',
    show: 'A Joyful Rebellion',
    topics: ['dream', 'sobriety'],
    summary: 'From a career as a musician to a sober life aboard a sailboat: what “living the dream” looks like when you mean it.',
    episodes: [
      {
        title: 'Living the Dream: Intentional Life Design with Paul Trammell',
        date: '2024-09-04',
        links: [
          apple('https://podcasts.apple.com/us/podcast/living-the-dream-intentional-life-design-with/id1698316024?i=1000668403638'),
          { label: 'Podbean', url: 'https://www.podbean.com/ew/pb-dndkt-16bd031' },
        ],
      },
    ],
  },
  {
    id: 'sailing-into-oblivion',
    show: 'Sailing Into Oblivion',
    topics: ['sailing'],
    summary: 'Two sailing podcasts come together for a casual conversation, from fighting sharks to life aboard.',
    episodes: [
      {
        title: 'Conversation with Paul Trammell (EP 243)',
        date: '2024-05-09',
        links: [{ label: 'Podbean', url: 'https://sailingintooblivion.podbean.com/e/ep243-conversation-with-paul-trammell/' }],
      },
    ],
  },
  {
    id: 'conversations-with-rich-bennett',
    show: 'Conversations with Rich Bennett',
    host: 'Rich Bennett',
    topics: ['sobriety'],
    summary: 'Paul’s journey beyond addiction, and the life of adventure at sea that came after.',
    episodes: [
      {
        title: 'The Sea of Self-Discovery: Paul Trammell’s Voyage Beyond Addiction',
        date: '2023-11-17',
        links: [website('https://www.conversationswithrichbennett.com/paul-trammell/')],
      },
    ],
  },
  {
    id: 'apollo-papyrus',
    show: 'Apollo Papyrus Podcast',
    host: 'Aaron Apollo Camp',
    topics: ['writing'],
    summary: 'Life on a sailboat and Paul’s novels: Until They Bury Me, The Gold Box, and Dead Flowers on Wednesday.',
    episodes: [
      {
        title: 'Interview with author Paul Trammell',
        date: '2023-10-19',
        links: [
          apple('https://podcasts.apple.com/us/podcast/interview-with-author-paul-trammell/id1528353246?i=1000631940514'),
          spotify('3uZcu1TeQzcUNM3dd3ulNu'),
        ],
      },
    ],
  },
  {
    id: 'get-writing',
    show: 'Get Writing Podcast',
    host: 'Liz Mugavero',
    topics: ['writing', 'dream'],
    summary: 'Ever thought about sailing off into the sunset and writing all day? Paul did it.',
    episodes: [
      {
        title: 'The Nomadic Writing Life with Author Paul Trammell (Episode 26)',
        date: '2023-08-15',
        links: [apple('https://podcasts.apple.com/us/podcast/episode-26-the-nomadic-writing-life-with-author/id1673553137?i=1000624512436')],
      },
    ],
  },
  {
    id: 'under-the-spotlight',
    show: 'Under the Spotlight',
    host: 'Carmela Sterling',
    topics: ['writing'],
    summary: 'Paul on his books and the nomadic life that shapes them.',
    episodes: [
      {
        title: 'Under the Spotlight with Author and Nomad Paul Trammell',
        date: '2023-07-26',
        links: [youtube('jYcQlOXL1Iw')],
      },
    ],
  },
  {
    id: 'living-the-dream',
    show: 'Living the Dream',
    host: 'Timmy Douglas',
    topics: ['sobriety', 'sailing'],
    summary: 'How getting sober led Paul to sailing, and to the life he lives now.',
    episodes: [
      {
        title: 'Sailing and Sobriety with Paul Trammell',
        date: '2023-04-17',
        links: [
          apple('https://podcasts.apple.com/us/podcast/sailing-and-sobriety-with-paul-trammell/id1588158230?i=1000609310274'),
          youtube('y3q5GiPWxsY'),
        ],
      },
    ],
  },
  {
    id: 'the-lost-compass',
    show: 'The Lost Compass',
    topics: ['sailing', 'dream'],
    summary: 'Paul on life as a nomad sailor.',
    episodes: [{ title: 'Nomad Sailor Paul Trammell', date: '2023-01-14', links: [spotify('76mFJse4zaLrEuJQ5gWSuD')] }],
  },
  {
    id: 'the-wayward-travelers',
    show: 'The Wayward Travelers',
    topics: ['sailing'],
    summary: 'A video interview filmed at Thomas Cay in the Exumas, The Bahamas.',
    episodes: [
      {
        title: 'Interview with Solo Blue Water Sailor Paul Trammell',
        date: '2022-05-28',
        links: [youtube('BapGImpAe5c')],
      },
    ],
  },
  {
    id: 'back-porch-chats',
    show: 'Back Porch Chats',
    host: 'Jeanna Fox',
    topics: ['sobriety', 'sailing'],
    summary: 'Sobriety, and the sailing life it made room for.',
    episodes: [{ title: 'Sober Sailing with Paul Trammell', date: '2022-03-23', links: [youtube('7VG19_vqwLg')] }],
  },
  {
    id: 'misfit-nation',
    show: 'The MisFit Nation',
    topics: ['sobriety'],
    summary:
      'Paul quit drinking in 2015 and changed his life completely, starting with his first book, Alcoholics Not Anonymous.',
    episodes: [
      {
        title: 'Paul Trammell: Author, Sailor, and Recovering Alcoholic',
        date: '2022-03-01',
        links: [
          website('https://www.themisfitnation.com/paul-trammell-author-sailor-and-recovering-alcoholic/'),
          apple('https://podcasts.apple.com/us/podcast/paul-trammell-author-sailor-and-recovering-alcoholic/id1552307503?i=1000552607097'),
          youtube('5fDapRRxw8M'),
        ],
      },
    ],
  },
  {
    id: 'nonfiction-brand',
    show: 'Nonfiction Brand',
    host: 'D.P. Knudten',
    topics: ['writing'],
    summary: 'A conversation for nonfiction authors with D.P. Knudten.',
    episodes: [
      {
        title: 'Recording a Nonfiction Brand podcast with Paul Trammell',
        date: '2022-01-28',
        links: [youtube('xfLvgthKfDs')],
      },
    ],
  },
  {
    id: 'happiness-journey',
    show: 'Happiness Journey with Dr Dan',
    host: 'Dr Dan',
    topics: ['sobriety', 'dream'],
    summary: 'Quitting drinking in 2015, and how Paul’s life changed, dramatically and rapidly, for the better.',
    episodes: [
      {
        title: 'Season 5 Ep 10: Special guest and sailor Paul Trammell',
        date: '2022-01-28',
        links: [apple('https://podcasts.apple.com/us/podcast/happiness-journey-with-dr-dan-podcast-season-5-ep10/id1485761431?i=1000549314563')],
      },
    ],
  },
  {
    id: 'gentle-yoga-warrior',
    show: 'The Gentle Yoga Warrior',
    topics: ['dream'],
    summary: 'Leaving society behind to chase your dreams.',
    episodes: [
      {
        title: 'Leaving Society and Chasing Your Dreams Instead',
        date: '2021-11-08',
        // The show's own page for this episode is gone; Apple still has it.
        links: [apple('https://podcasts.apple.com/us/podcast/leaving-society-and-chasing-your-dreams-instead/id1517311813?i=1000541075047')],
      },
    ],
  },
  {
    id: 'athena-wellness',
    show: 'Athena Wellness Podcast',
    host: 'Kathy',
    topics: ['dream', 'writing'],
    summary: 'How Paul redesigned his life around what matters most to him, and how his ship’s log became a writing practice.',
    episodes: [
      {
        title: 'Wellness Wednesday: Ship’s Log as Writing Practice (084)',
        date: '2021-10-27',
        links: [website('https://athenawellness.com/the-athena-wellness-podcast/2021/10/27/wellness-wednesday-ships-log-as-writing-practice-with-paul-trammell')],
      },
      {
        title: 'Sailing Into Deep Waters with Paul Trammell (083)',
        date: '2021-10-24',
        links: [website('https://athenawellness.com/the-athena-wellness-podcast/2021/10/24/sailing-into-deep-waters-with-paul-trammell')],
      },
    ],
  },
  {
    id: 'ocean-sailing-podcast',
    show: 'Ocean Sailing Podcast',
    topics: ['sailing', 'writing'],
    summary: 'Two early interviews, from Paul’s first years as a solo sailor.',
    episodes: [
      {
        title: 'Using Writing to Fund a Solo Adventure Sailing Life (Ep 67)',
        date: '2019-01-26',
        links: [apple('https://podcasts.apple.com/us/podcast/paul-trammell-using-writing-to-fund-a-solo/id1102310899?i=1000428532372')],
      },
      {
        title: 'Solo Sailing, Free Diving, Surfing & Canoeing with Alligators (Ep 55)',
        date: '2018-07-14',
        links: [apple('https://podcasts.apple.com/us/podcast/paul-trammell-solo-sailing-free-diving-surfing-canoeing/id1102310899?i=1000415815979')],
      },
    ],
  },
];

/** Newest first, by each interview's latest episode. */
export const interviews: Interview[] = [...unsorted].sort((a, b) => b.episodes[0].date.localeCompare(a.episodes[0].date));

export const interviewsIntro = {
  eyebrow: 'Interviews',
  title: 'Paul on other people’s shows',
  lead: 'Podcasts and video interviews where Paul is the guest: sailing, writing, getting sober, and building the life he wanted.',
};
