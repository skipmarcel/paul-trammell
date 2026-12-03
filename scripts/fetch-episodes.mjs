#!/usr/bin/env node
/**
 * Pulls both podcasts' Libsyn RSS feeds and writes the data the show pages render:
 *
 *   src/data/shows/feed/offshore.json       latest 15 Offshore Sailing episodes + total count
 *   src/data/shows/feed/dreamChasers.json   latest 15 Dream Chasers episodes + total count
 *   src/data/shows/feed/offshore-ggr.json   older Golden Globe Race interviews (lazy-loaded by "GGR Interviews")
 *   src/data/shows/feed/counts.json         episode totals for the home page stats (kept tiny on purpose)
 *
 *   npm run episodes
 *
 * The deploy workflow runs this before every build (and on an hourly schedule), so a new episode
 * published on Libsyn appears on the site within the hour and the oldest of the 15 drops off.
 * If a feed can't be fetched, the last good file is kept so the site still builds.
 *
 * Hand-written extras (photos, links, nicer titles) live in src/data/shows/offshore.ts and
 * dreamChasers.ts and are merged in by Libsyn id at runtime, not here.
 */
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';

/** Paul's rule: this many episodes per show on the site at any time. */
const LIMIT = 15;
const OUT_DIR = new URL('../src/data/shows/feed/', import.meta.url);

const SHOWS = [
  { key: 'offshore', feed: 'https://feeds.libsyn.com/283658/rss' },
  { key: 'dreamChasers', feed: 'https://feeds.libsyn.com/482418/rss' },
];

// ── GGR collection (Offshore only) ─────────────────────────────────────────────────────────────
// An older episode is in the collection when its title mentions the GGR / Golden Globe or names a
// sailor below. Use GGR_INCLUDE / GGR_EXCLUDE (Libsyn item ids) to adjust by hand.
const GGR_TITLE = /golden globe|\bggr\b/i;
const GGR_SAILORS = [
  'Guy deBoer', 'Guy de Boer', 'Pat Lawless', 'Gaurav Shinde', 'Elliott Smith', 'Elliot Smith',
  'Kirsten Neuschafer', 'Tapio Lehtinen', 'Simon Curwen', 'Guy Waites', 'Jeremy Bagshaw',
  'Gunnar Christensen', 'Ertan Beskardes', 'Colm Walker', 'Matt Woodside', 'Erden Eruc', 'Josh Axler',
  'Kveseth', 'Guido Cantini', 'Etienne Messikommer', 'Lutz Kohne', 'Robin Davie', 'Michael Date',
  'Istvan Kopar', 'Mark Sinclair', 'Captain Coconut', 'Eli Van den Broek',
];
const GGR_INCLUDE = new Set([]);
const GGR_EXCLUDE = new Set([]);

// ── Parsing ────────────────────────────────────────────────────────────────────────────────────
/** Show-wide boilerplate paragraphs at the end of descriptions (sponsors, Patreon, show-notes link). */
const BOILERPLATE =
  /support the show|patreon|paypal|shop for or sell|electrical help|shownotes page|show notes page|sailboatsforsale|meridian-marine|sponsor|transcript/i;
const SKIP_LINK = /paultrammell\.com|patreon\.com|paypal\.com|sailboatsforsale|meridian-marine|libsyn\.com/i;

const decode = (s) =>
  s
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;|&rsquo;|&lsquo;/g, '’')
    .replace(/&ldquo;|&rdquo;/g, '"')
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)));
const tag = (xml, name) => {
  const m = xml.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`));
  return m ? decode(m[1]).trim() : '';
};
const text = (html) => decode(html.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
const firstSentence = (s) => (s.match(/^.*?[.!?](\s|$)/)?.[0] ?? s).trim();
const formatDate = (d) =>
  new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

/** One RSS <item> → the ShowEpisode shape (see src/data/shows/types.ts), minus tags. */
function parseItem(item) {
  const descHtml = tag(item, 'description');
  const paragraphs = [...descHtml.matchAll(/<p>([\s\S]*?)<\/p>/g)].map((m) => m[1]);
  const body = (paragraphs.length ? paragraphs : [descHtml]).filter((p) => !BOILERPLATE.test(text(p)));

  const talk = body.find((p) => /^we (talk|discuss|chat) about/i.test(text(p)));
  const topics = talk
    ? text(talk)
        .replace(/^we (talk|discuss|chat) about\s*/i, '')
        .replace(/[,\s]*and (much |lots )?more\.?$/i, '')
        .replace(/\.$/, '')
        .split(/,\s*(?:and\s+)?/)
        .map((t) => t.trim())
        .filter((t) => t && t.length < 80)
        .map((t) => t[0].toUpperCase() + t.slice(1))
    : [];
  const about = body.filter((p) => p !== talk).map(text).filter(Boolean);
  const links = body
    .flatMap((p) => [...p.matchAll(/<a[^>]+href=\s*"([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)])
    .map(([, url, label]) => ({ label: text(label) || url, url: url.trim() }))
    .filter((l) => /^https?:\/\//.test(l.url) && !SKIP_LINK.test(l.url));

  const teaser = firstSentence(about[0] ?? text(descHtml));
  const notes = about.join('\n\n');

  return {
    number: Number(tag(item, 'itunes:episode')) || 0,
    season: Number(tag(item, 'itunes:season')) || undefined,
    date: formatDate(tag(item, 'pubDate')),
    title: tag(item, 'title'),
    teaser,
    // One-paragraph descriptions would repeat the teaser; leave notes empty instead.
    notes: notes === teaser ? '' : notes,
    topics,
    links: [...new Map(links.map((l) => [l.url, l])).values()],
    photos: [],
    libsynId: tag(item, 'libsyn:item-id') || undefined,
    url: tag(item, 'link') || undefined,
  };
}

async function fetchItems(feed) {
  const res = await fetch(feed, { headers: { 'user-agent': 'paul-trammell-site episode sync' } });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const xml = await res.text();
  // Episodes only (Libsyn can list trailers/bonus items with no audio).
  const items = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].map((m) => m[1]).filter((i) => i.includes('<enclosure'));
  if (items.length === 0) throw new Error('feed has no episodes');
  return items;
}

function write(name, data) {
  writeFileSync(new URL(name, OUT_DIR), JSON.stringify(data, null, 2) + '\n');
}

// ── Run ────────────────────────────────────────────────────────────────────────────────────────
mkdirSync(OUT_DIR, { recursive: true });
let failedWithoutFallback = false;
const counts = {};

for (const show of SHOWS) {
  const file = `${show.key}.json`;
  try {
    const items = await fetchItems(show.feed);
    const episodes = items.map(parseItem); // feeds are newest first
    write(file, { fetchedAt: new Date().toISOString(), total: episodes.length, episodes: episodes.slice(0, LIMIT) });
    console.log(`${show.key}: ${episodes.length} in feed, wrote latest ${Math.min(LIMIT, episodes.length)}`);
    counts[show.key] = episodes.length;

    if (show.key === 'offshore') {
      const ggr = episodes.slice(LIMIT).filter((ep) => {
        if (GGR_EXCLUDE.has(ep.libsynId)) return false;
        if (GGR_INCLUDE.has(ep.libsynId)) return true;
        const title = ep.title.toLowerCase();
        return GGR_TITLE.test(ep.title) || GGR_SAILORS.some((n) => title.includes(n.toLowerCase()));
      });
      write('offshore-ggr.json', { fetchedAt: new Date().toISOString(), episodes: ggr });
      console.log(`offshore: wrote ${ggr.length} older GGR interviews`);
    }
  } catch (err) {
    const fallback = existsSync(new URL(file, OUT_DIR));
    console.warn(`${show.key}: couldn't fetch ${show.feed} (${err.message}). ${fallback ? 'Keeping the last saved episodes.' : 'No saved copy!'}`);
    if (!fallback) failedWithoutFallback = true;
  }
}

// Only rewrite the counts when both feeds answered, so a Libsyn hiccup can't zero a stat.
if (Object.keys(counts).length === SHOWS.length) write('counts.json', counts);

if (failedWithoutFallback) process.exit(1);
