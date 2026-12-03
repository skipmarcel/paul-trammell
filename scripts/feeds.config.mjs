/**
 * The podcast feeds, shared by the build script (scripts/fetch-episodes.mjs) and the hourly
 * Vercel check (api/check-episodes.js) so they can never disagree.
 */

/** Paul's rule: this many episodes per show on the site at any time. */
export const LIMIT = 15;

export const SHOWS = [
  { key: 'offshore', feed: 'https://feeds.libsyn.com/283658/rss' },
  { key: 'dreamChasers', feed: 'https://feeds.libsyn.com/482418/rss' },
];

/** Served at /episode-version.json: what the live build contains, for the hourly check to compare against. */
export const VERSION_FILE = 'episode-version.json';

/** Episode <item>s in a feed, newest first (Libsyn can list items with no audio; those are skipped). */
export const episodeItems = (xml) =>
  [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].map((m) => m[1]).filter((item) => item.includes('<enclosure'));

export const itemId = (item) => item.match(/<libsyn:item-id>\s*(\d+)\s*</)?.[1];

export async function fetchFeed(url) {
  const res = await fetch(url, { headers: { 'user-agent': 'paul-trammell-site episode sync' } });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const items = episodeItems(await res.text());
  if (items.length === 0) throw new Error('feed has no episodes');
  return items;
}
