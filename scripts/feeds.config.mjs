import { createHash } from 'node:crypto';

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

/**
 * An episode's transcript from the feed (<podcast:transcript url type>), or null. When an episode lists
 * several, prefer captions (VTT/SRT), which Libsyn makes, then JSON, HTML and plain text.
 */
export function transcriptOf(item) {
  const found = [...item.matchAll(/<podcast:transcript\b([^>]*)\/?>/g)].map(([, attrs]) => ({
    url: attrs.match(/\burl\s*=\s*"([^"]+)"/)?.[1]?.replace(/&amp;/g, '&'),
    type: attrs.match(/\btype\s*=\s*"([^"]+)"/)?.[1] ?? '',
  }));
  const rank = (t) => ['vtt', 'srt', 'json', 'html', 'plain'].findIndex((k) => t.type.includes(k)) >>> 0;
  return found.filter((t) => t.url).sort((a, b) => rank(a) - rank(b))[0] ?? null;
}

/**
 * A short fingerprint of the episodes the site shows (the latest LIMIT): titles, dates, show notes (with their
 * photos) and transcripts. When Paul edits any of them in Libsyn the fingerprint changes, so the hourly check
 * rebuilds. Only these parts are used, so nothing that changes on every fetch can trigger a rebuild.
 */
export function contentHash(items) {
  const parts = items.slice(0, LIMIT).map((item) =>
    ['title', 'pubDate', 'itunes:episode', 'description']
      .map((name) => item.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`))?.[1] ?? '')
      .concat(transcriptOf(item)?.url ?? '')
      .join('\u0001'),
  );
  return createHash('sha256').update(parts.join('\u0002')).digest('hex').slice(0, 16);
}

/** How many episodes in a feed have a transcript (so the hourly check rebuilds when Paul adds one). */
export const transcriptCount = (items) => items.filter((item) => transcriptOf(item)).length;

export async function fetchFeed(url) {
  const res = await fetch(url, { headers: { 'user-agent': 'paul-trammell-site episode sync' } });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const items = episodeItems(await res.text());
  if (items.length === 0) throw new Error('feed has no episodes');
  return items;
}
