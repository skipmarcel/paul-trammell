/** Shared types for the podcast show pages (/podcasts/...). */

export interface LinkItem {
  label: string;
  url: string;
}

export interface EpisodePhoto {
  /** Image URL (a Libsyn photo, or asset() for one in /public). Leave undefined for a "[Photo from Paul]" placeholder. */
  src?: string;
  /** Shown under the photo. Photos from Libsyn have none unless set in `photoNotes`. */
  caption?: string;
  /** "book" renders a 2:3 cover; default is a 4:3 photo. */
  kind?: 'photo' | 'book';
}

export interface ShowEpisode {
  number: number;
  /** Display date, e.g. "Nov 30, 2026". Optional — leave blank when unknown. */
  date?: string;
  /** Libsyn season. Older seasons restarted their episode numbers. */
  season?: number;
  title: string;
  guest?: string;
  /** Boat (Offshore) or role (Dream Chasers), shown after the guest name. */
  subtitle?: string;
  /** One-line teaser shown on the collapsed card. */
  teaser: string;
  /** Full "about the guest" show notes, shown when expanded. Paragraphs separated by a blank line. */
  notes: string;
  /** "We talk about…" topics. */
  topics: string[];
  /** Topic-filter ids (must match ShowConfig.filters ids). */
  tags: string[];
  links: LinkItem[];
  /**
   * Photos from the Libsyn show notes come first (automatically), then any hand-added ones here that
   * aren't on Libsyn. Placeholders only show when an episode has no real photos.
   */
  photos: EpisodePhoto[];
  /**
   * Captions (and book-cover layout) for the episode's Libsyn photos, keyed by the photo's file name,
   * e.g. { 'MQ5.jpg': { caption: 'Under sail' } }.
   */
  photoNotes?: Record<string, { caption?: string; kind?: 'book' }>;
  /** The episode's artwork from the Libsyn feed (usually the guest's photo), shown beside the player. Set by the feed. */
  artwork?: string;
  /** Libsyn episode id — when set, the real Libsyn HTML5 player is embedded. */
  libsynId?: string;
  /** Libsyn episode page, used as a fallback "listen" link. */
  url?: string;
  /** Transcript PDF URL. Set automatically from src/data/shows/transcripts/ (see transcripts.ts); don't set by hand. */
  transcript?: string;
  /** Libsyn has a transcript for this episode (saved by `npm run episodes`; text loads via transcriptText.ts). */
  hasTranscript?: boolean;
}

/** A topic button on a show page. */
export interface TopicFilter {
  id: string;
  label: string;
  /** Replaces the default "<label> episodes" list title when selected. */
  heading?: string;
  /** Auto-tags feed episodes whose title, teaser or topics match (hand-written tags win). */
  match?: RegExp;
  /** On phones, put this button on its own row below the others. */
  ownRow?: boolean;
}

export interface ShowConfig {
  slug: string;
  name: string;
  /** Eyebrow above the title, e.g. "The podcast · 330+ episodes · Weekly". */
  eyebrow: string;
  description: string;
  artwork: string;
  /** "Listen on" buttons under the episode list (Apple Podcasts, Spotify, YouTube). */
  listen: LinkItem[];
  /** Support links in the hero (Patreon, PayPal…). The first renders as the red primary. */
  support: LinkItem[];
  filters: TopicFilter[];
  /** The latest episodes from the Libsyn feed (15, Paul's limit), shown under "All topics". */
  episodes: ShowEpisode[];
  /**
   * Extra collections beyond the latest 15, keyed by topic id (Offshore: `ggr` → every GGR interview).
   * Only that topic button shows them, and they're loaded on demand so they don't weigh down every page.
   */
  collections?: Record<string, () => Promise<ShowEpisode[]>>;
  /** Libsyn archive: the fallback when a search finds nothing or an episode has no player. */
  archiveUrl: string;
  /** Button under the episode list, next to the "Listen on" buttons. */
  archiveLabel: string;
}
