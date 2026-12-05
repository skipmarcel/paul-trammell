import type { EpisodePhoto, ShowEpisode, TopicFilter } from './types';

/** An episode as scripts/fetch-episodes.mjs writes it from the Libsyn feed (no tags yet). */
export type FeedEpisode = Omit<ShowEpisode, 'tags' | 'guest' | 'subtitle'>;

export interface Feed {
  fetchedAt: string;
  /** Episodes in the whole feed (for "330+ episodes"). */
  total?: number;
  episodes: FeedEpisode[];
}

/**
 * Combine feed episodes with hand-written extras (matched by Libsyn id) and topic tags.
 * Extras win for everything except the feed's number, date, player id and link, so a nicer title,
 * photos or curated links stick to an episode for as long as it's on the site.
 * Episodes without extras are tagged by each filter's `match` rule.
 */
export function mergeEpisodes(
  feed: FeedEpisode[],
  curated: ShowEpisode[],
  filters: TopicFilter[],
  forceTags: string[] = [],
): ShowEpisode[] {
  const extras = new Map(curated.filter((c) => c.libsynId).map((c) => [c.libsynId, c]));
  return feed.map((ep) => {
    const extra = ep.libsynId ? extras.get(ep.libsynId) : undefined;
    const auto = filters.filter((f) => f.match?.test([ep.title, ep.teaser, ...ep.topics].join(' '))).map((f) => f.id);
    const tags = [...new Set([...(extra?.tags ?? auto), ...forceTags])];
    if (!extra) return { ...ep, tags };
    return {
      ...ep,
      ...extra,
      photos: combinePhotos(ep.photos, extra),
      number: ep.number || extra.number,
      date: ep.date,
      libsynId: ep.libsynId,
      url: ep.url ?? extra.url,
      tags,
    };
  });
}

/** The feed's Libsyn photos with their hand-written captions, then hand-added photos; placeholders only if nothing else. */
function combinePhotos(fromFeed: EpisodePhoto[], extra: ShowEpisode): EpisodePhoto[] {
  const notes = extra.photoNotes ?? {};
  const named = fromFeed.map((p) => ({ ...p, ...notes[p.src?.split('/').pop() ?? ''] }));
  const all = [...named, ...extra.photos];
  return all.some((p) => p.src) ? all.filter((p) => p.src) : all;
}

/** 332 → "330+" */
export const roundedCount = (total = 0) => `${Math.floor(total / 10) * 10}+`;
