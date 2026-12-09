#!/usr/bin/env node
/**
 * Pulls both podcasts' Libsyn RSS feeds and writes the data the show pages render:
 *
 *   src/data/shows/feed/offshore.json       latest 15 Offshore Sailing episodes + total count
 *   src/data/shows/feed/dreamChasers.json   latest 15 Dream Chasers episodes + total count
 *   src/data/shows/feed/offshore-ggr.json   older Golden Globe Race interviews (lazy-loaded by "GGR Interviews")
 *   src/data/shows/feed/counts.json         episode totals for the home page stats (kept tiny on purpose)
 *   src/data/shows/feed/transcripts/*.json  transcripts of those episodes, from the feed's <podcast:transcript>
 *                                           (one file per Libsyn id, loaded only when someone opens the show notes)
 *   public/episode-version.json             newest episode id per show in this build (for the hourly Vercel check)
 *
 *   npm run episodes
 *
 * Every build runs this first (Vercel: vercel.json buildCommand; GitHub Pages: deploy.yml). An hourly
 * check (api/check-episodes.js on Vercel) rebuilds when Libsyn has a new episode, so it appears within
 * the hour and the oldest of the 15 drops off. If a feed can't be fetched, the last good file is kept
 * so the site still builds. Feeds and the 15 limit are in scripts/feeds.config.mjs.
 *
 * Photos in the Libsyn show notes come through as the episode's photos (linked full size from Libsyn).
 * Hand-written extras (captions for those photos, extra photos, links, nicer titles) live in
 * src/data/shows/offshore.ts and dreamChasers.ts and are merged in by Libsyn id at runtime, not here.
 */
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import {
  LIMIT,
  SHOWS,
  VERSION_FILE,
  contentHash,
  fetchFeed,
  itemId,
  transcriptCount,
  transcriptOf,
} from './feeds.config.mjs';
import { transcriptParagraphs } from './transcripts.mjs';

const OUT_DIR = new URL('../src/data/shows/feed/', import.meta.url);
const TRANSCRIPT_DIR = new URL('transcripts/', OUT_DIR);
const PUBLIC_DIR = new URL('../public/', import.meta.url);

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
const text = (html) =>
  decode(html.replace(/<[^>]+>/g, ' '))
    .replace(/\s+/g, ' ')
    .trim();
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
  const about = body
    .filter((p) => p !== talk)
    .map(text)
    .filter(Boolean);
  const links = body
    .flatMap((p) => [...p.matchAll(/<a[^>]+href=\s*"([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)])
    .map(([, url, label]) => ({ label: text(label) || url, url: url.trim() }))
    .filter((l) => /^https?:\/\//.test(l.url) && !SKIP_LINK.test(l.url));

  // Photos Paul puts in the Libsyn show notes, full size (Libsyn writes protocol-relative //assets... links).
  const photos = [...descHtml.matchAll(/<img\b[^>]*?\bsrc\s*=\s*["']([^"']+)["']/gi)]
    .map(([, src]) => src.trim().replace(/^\/\//, 'https://'))
    .filter((src) => /^https:\/\//.test(src));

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
    photos: [...new Set(photos)].map((src) => ({ src })),
    // The episode's own artwork in Libsyn (usually a photo of the guest), shown beside the player.
    artwork: item.match(/<itunes:image\b[^>]*\bhref\s*=\s*"([^"]+)"/)?.[1]?.trim() || undefined,
    libsynId: itemId(item),
    url: tag(item, 'link') || undefined,
  };
}

/** An image in many episodes' notes is a show-wide logo or banner, not an episode photo. */
function dropRepeatedPhotos(episodes) {
  const uses = new Map();
  for (const ep of episodes) for (const p of ep.photos) uses.set(p.src, (uses.get(p.src) ?? 0) + 1);
  for (const ep of episodes) ep.photos = ep.photos.filter((p) => uses.get(p.src) < 3);
  // Same for artwork: one used by many episodes is the show logo, and the site falls back to the show's cover.
  const art = new Map();
  for (const ep of episodes) if (ep.artwork) art.set(ep.artwork, (art.get(ep.artwork) ?? 0) + 1);
  for (const ep of episodes) if (ep.artwork && art.get(ep.artwork) >= 3) delete ep.artwork;
}

function write(name, data) {
  writeFileSync(new URL(name, OUT_DIR), JSON.stringify(data, null, 2) + '\n');
}

// ── Transcripts ────────────────────────────────────────────────────────────────────────────────
/** Libsyn ids whose transcript file this run kept or wrote; any other saved transcript is removed at the end. */
const keptTranscripts = new Set();

/**
 * Save an episode's transcript as paragraphs and mark the episode `hasTranscript`. Only done for episodes
 * the site shows (the latest 15 and the GGR collection). If the file can't be fetched, the last saved
 * copy is kept.
 */
async function addTranscript(ep, transcript) {
  if (!transcript || !ep.libsynId) return;
  const file = new URL(`${ep.libsynId}.json`, TRANSCRIPT_DIR);
  try {
    const res = await fetch(transcript.url, { headers: { 'user-agent': 'paul-trammell-site episode sync' } });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const paragraphs = transcriptParagraphs(await res.text(), transcript.type);
    if (paragraphs.length === 0) throw new Error('empty transcript');
    writeFileSync(file, JSON.stringify({ source: transcript.url, paragraphs }, null, 1) + '\n');
  } catch (err) {
    console.warn(
      `transcript for ${ep.libsynId} (${ep.title}): ${err.message}.${existsSync(file) ? ' Keeping the saved copy.' : ''}`,
    );
    if (!existsSync(file)) return;
  }
  keptTranscripts.add(ep.libsynId);
  ep.hasTranscript = true;
}

// ── Run ────────────────────────────────────────────────────────────────────────────────────────
mkdirSync(TRANSCRIPT_DIR, { recursive: true });
let failedWithoutFallback = false;
const counts = {};
const transcripts = {};
const hashes = {};

for (const show of SHOWS) {
  const file = `${show.key}.json`;
  try {
    const items = await fetchFeed(show.feed);
    const episodes = items.map(parseItem); // feeds are newest first
    dropRepeatedPhotos(episodes);
    const transcriptFor = new Map(items.map((item, i) => [episodes[i], transcriptOf(item)]));
    transcripts[show.key] = transcriptCount(items);
    hashes[show.key] = contentHash(items);
    const latest = episodes.slice(0, LIMIT);
    for (const ep of latest) await addTranscript(ep, transcriptFor.get(ep));
    write(file, { fetchedAt: new Date().toISOString(), total: episodes.length, episodes: latest });
    console.log(`${show.key}: ${episodes.length} in feed, wrote latest ${Math.min(LIMIT, episodes.length)}`);
    counts[show.key] = episodes.length;

    if (show.key === 'offshore') {
      const ggr = episodes.slice(LIMIT).filter((ep) => {
        if (GGR_EXCLUDE.has(ep.libsynId)) return false;
        if (GGR_INCLUDE.has(ep.libsynId)) return true;
        const title = ep.title.toLowerCase();
        return GGR_TITLE.test(ep.title) || GGR_SAILORS.some((n) => title.includes(n.toLowerCase()));
      });
      for (const ep of ggr) await addTranscript(ep, transcriptFor.get(ep));
      write('offshore-ggr.json', { fetchedAt: new Date().toISOString(), episodes: ggr });
      console.log(`offshore: wrote ${ggr.length} older GGR interviews`);
    }
  } catch (err) {
    const fallback = existsSync(new URL(file, OUT_DIR));
    console.warn(
      `${show.key}: couldn't fetch ${show.feed} (${err.message}). ${fallback ? 'Keeping the last saved episodes.' : 'No saved copy!'}`,
    );
    if (!fallback) failedWithoutFallback = true;
    // Keep this show's saved transcripts too.
    for (const name of [file, ...(show.key === 'offshore' ? ['offshore-ggr.json'] : [])]) {
      const saved = new URL(name, OUT_DIR);
      if (!existsSync(saved)) continue;
      for (const ep of JSON.parse(readFileSync(saved, 'utf8')).episodes)
        if (ep.hasTranscript) keptTranscripts.add(ep.libsynId);
    }
  }
}

// Remove transcripts of episodes that have left the site.
for (const name of readdirSync(TRANSCRIPT_DIR)) {
  if (name.endsWith('.json') && !keptTranscripts.has(name.replace(/\.json$/, '')))
    rmSync(new URL(name, TRANSCRIPT_DIR));
}
if (keptTranscripts.size) console.log(`transcripts: ${keptTranscripts.size} saved`);

// Only rewrite the counts when both feeds answered, so a Libsyn hiccup can't zero a stat.
if (Object.keys(counts).length === SHOWS.length) write('counts.json', counts);

// What this build will contain (from the saved files, so it's right even if a feed was down).
const version = { builtAt: new Date().toISOString(), shows: {} };
for (const show of SHOWS) {
  const file = new URL(`${show.key}.json`, OUT_DIR);
  if (!existsSync(file)) continue;
  const saved = JSON.parse(readFileSync(file, 'utf8'));
  version.shows[show.key] = {
    latestId: saved.episodes[0]?.libsynId ?? null,
    total: saved.total ?? 0,
    // Episodes in the whole feed with a transcript; null when the feed couldn't be read this run.
    transcripts: transcripts[show.key] ?? null,
    // Fingerprint of the latest episodes' content, so the hourly check notices edits; null if the feed was down.
    contentHash: hashes[show.key] ?? null,
  };
}
writeFileSync(new URL(VERSION_FILE, PUBLIC_DIR), JSON.stringify(version, null, 2) + '\n');

if (failedWithoutFallback) process.exit(1);
