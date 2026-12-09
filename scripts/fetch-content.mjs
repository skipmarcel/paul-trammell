#!/usr/bin/env node
/**
 * Pulls Paul's editable content from Sanity (books, stories, Windflower, Fish & Coral, bio, interviews, sponsors) and writes
 * src/data/cms/*.json in the shapes the site's data files export. Runs before every build (`npm run content`).
 *
 * Reads the public "production" dataset, so no token is needed; only published changes are included.
 * If Sanity can't be reached, the JSON already in the repo is kept and the build carries on.
 * Edit content in the Studio (studio/), not these JSON files.
 */
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SHOWS, episodeItems, itemId } from './feeds.config.mjs';

export const SANITY = { projectId: 'biyvlawh', dataset: 'production', apiVersion: '2025-02-19' };
const OUT = resolve(dirname(fileURLToPath(import.meta.url)), '../src/data/cms');

async function query(groq) {
  const { projectId, dataset, apiVersion } = SANITY;
  // api.sanity.io, not the apicdn cache: the webhook starts a build seconds after Paul publishes, and the
  // cache can still hold the previous version then. A build makes only a few requests.
  const url = `https://${projectId}.api.sanity.io/v${apiVersion}/data/query/${dataset}?perspective=published&query=${encodeURIComponent(groq)}`;
  const res = await fetch(url, { signal: AbortSignal.timeout(20_000) });
  if (!res.ok) throw new Error(`Sanity ${res.status}: ${await res.text()}`);
  return (await res.json()).result;
}

// ---- helpers -------------------------------------------------------------------------------------------

/** Sanity's image CDN, resized and in the best format the browser takes. fit=max never enlarges. */
const img = (url, width) => url && `${url}?w=${width}&fit=max&auto=format`;
/** Hotspot (the point Paul marks in the Studio) → CSS object-position. */
const focus = (h) => (h ? `${Math.round(h.x * 100)}% ${Math.round(h.y * 100)}%` : '50% 50%');
const slugify = (s) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
const paragraphs = (text) =>
  (text ?? '')
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
/** Drops empty fields so the JSON matches the hand-written data (optional fields left out). */
const clean = (obj) =>
  JSON.parse(JSON.stringify(obj, (_, v) => (v === null || v === '' || (Array.isArray(v) && v.length === 0) ? undefined : v)));

function youtubeId(url) {
  const m = url?.match(/(?:youtu\.be\/|[?&]v=|\/embed\/|\/shorts\/)([\w-]{11})/);
  return m?.[1];
}
/** A player link from the Studio → the embed the Interviews page plays. */
function embedFor(url) {
  if (!url) return undefined;
  const yt = youtubeId(url);
  if (yt) return { kind: 'youtube', id: yt };
  const sp = url.match(/open\.spotify\.com\/episode\/(\w+)/);
  if (sp) return { kind: 'spotify', id: sp[1] };
  if (/podcasts\.apple\.com/.test(url)) {
    return { kind: 'apple', src: url.replace('://podcasts.apple.com', '://embed.podcasts.apple.com') };
  }
  return undefined;
}

/** Rich text → the site's light markup: *italic* and [text](link). */
function toMarkup(blocks = []) {
  return blocks
    .filter((b) => b._type === 'block')
    .map((b) => {
      const links = Object.fromEntries((b.markDefs ?? []).map((d) => [d._key, d.href]));
      return b.children
        .map((c) => {
          let t = c.text;
          if (c.marks?.includes('em')) t = `*${t}*`;
          const link = c.marks?.find((m) => links[m]);
          if (link) t = `[${t}](${links[link]})`;
          return t;
        })
        .join('')
        .replace(/\*\[([^\]]*)\]\(/g, '[*$1*](') // keep italics inside link text
        .trim();
    })
    .filter(Boolean);
}

// ---- queries --------------------------------------------------------------------------------------------

const BOOK = `{
  _id, _createdAt, title, "id": slug.current, subtitle, byline, category,
  "cover": cover.asset->url, "url": amazonUrl, "audiobook": audiobookUrl, blurb, praise, note,
  video, "sample": sample{label, shortLabel, "file": file.asset->url, "fileName": file.asset->originalFilename}
}`;

async function books() {
  const data = await query(`{
    "page": *[_id == "booksPage"][0]{
      featured{status, cta, quote, reviews, "book": book->${BOOK}},
      "order": order[]._ref, "homeShelf": homeShelf[]->slug.current, bookshop
    },
    "books": *[_type == "book"]${BOOK}
  }`);
  const { page } = data;
  const sample = (s) =>
    s?.file && {
      label: s.label,
      shortLabel: s.shortLabel,
      // ?dl= makes the browser save the PDF instead of opening it.
      file: `${s.file}?dl=${encodeURIComponent(s.fileName ?? 'sample.pdf')}`,
    };
  const toBook = (b) => ({
    id: b.id,
    title: b.title,
    subtitle: b.subtitle,
    byline: b.byline,
    category: b.category,
    cover: img(b.cover, 600),
    url: b.url,
    audiobook: b.audiobook,
    video: youtubeId(b.video?.url) && { youtubeId: youtubeId(b.video.url), title: b.video.title ?? b.title },
    sample: sample(b.sample),
    blurb: b.blurb,
    praise: b.praise?.text ? b.praise : undefined,
    note: b.note,
  });

  const f = page.featured;
  const featuredBook = {
    id: f.book.id,
    title: f.book.title,
    genre: f.book.subtitle,
    status: f.status,
    cta: f.cta ?? 'Order now on Amazon',
    sample: sample(f.book.sample),
    cover: img(f.book.cover, 800),
    url: f.book.url,
    synopsis: f.book.blurb,
    quote: f.quote,
    praise: (f.reviews ?? []).map((r) => ({ text: paragraphs(r.text), author: r.author, credit: r.credit })),
  };

  // Paul's order; books missing from it (newly added) go first, newest first.
  const rank = new Map((page.order ?? []).map((id, i) => [id, i]));
  const list = data.books
    .filter((b) => b._id !== f.book._id && b.id)
    .sort((a, b) => {
      const ra = rank.get(a._id) ?? -1;
      const rb = rank.get(b._id) ?? -1;
      return ra === rb ? b._createdAt.localeCompare(a._createdAt) : ra - rb;
    });

  return clean({
    featuredBook,
    books: list.map(toBook),
    homeShelfIds: (page.homeShelf ?? []).filter(Boolean),
    bookshop: page.bookshop,
  });
}

async function stories() {
  const s = await query(`*[_id == "stories"][0]{samples[]{title, genre, libsynId}, archive, timeline[]{year, text, highlight}}`);
  const samples = await withLibsynIds(s.samples ?? []);
  return clean({ storySamples: samples, storyArchive: s.archive, lifeTimeline: s.timeline });
}

/**
 * Paul may type a story's episode number (e.g. 144) instead of Libsyn's item id (e.g. 41128055), which the player
 * needs. Item ids are 7+ digits; anything shorter is looked up as an episode number in Dream Chasers (where the
 * stories run), then Offshore. A number that matches no episode is left out, with a warning, rather than
 * showing a broken player.
 */
async function withLibsynIds(samples) {
  if (!samples.some((x) => /^\d{1,6}$/.test(x.libsynId ?? ''))) return samples;
  const byNumber = new Map();
  for (const key of ['dreamChasers', 'offshore']) {
    const show = SHOWS.find((sh) => sh.key === key);
    const res = await fetch(show.feed, {
      headers: { 'user-agent': 'paul-trammell-site content sync' },
      signal: AbortSignal.timeout(20_000),
    });
    if (!res.ok) throw new Error(`${key} feed: HTTP ${res.status}`);
    for (const item of episodeItems(await res.text())) {
      const n = item.match(/<itunes:episode>\s*(\d+)\s*</)?.[1];
      if (n && !byNumber.has(n)) byNumber.set(n, itemId(item));
    }
  }
  return samples.flatMap((x) => {
    if (!/^\d{1,6}$/.test(x.libsynId ?? '')) return [x];
    const id = byNumber.get(String(Number(x.libsynId)));
    if (id) return [{ ...x, libsynId: id }];
    console.warn(`stories: no episode ${x.libsynId} for "${x.title}" in the feeds; leaving it out.`);
    return [];
  });
}

async function windflower() {
  const w = await query(`*[_id == "windflower"][0]{
    ports[]{when, name, linkToNewfoundland},
    legs[]{tab, number, title, when, note, photos[]{"src": asset->url, place, caption}},
    specs[]{label, value}, refit,
    newfoundland{eyebrow, title, subtitle, "bookId": book->slug.current, story, praise}
  }`);
  return clean({
    ports: w.ports.map((p) => ({ when: p.when, name: p.name, href: p.linkToNewfoundland ? '#newfoundland' : undefined })),
    legs: w.legs.map((leg) => ({
      id: slugify(leg.tab),
      tab: leg.tab,
      number: leg.number,
      title: leg.title,
      when: leg.when,
      note: leg.note,
      photos: (leg.photos ?? []).map((p) => ({ src: img(p.src, 1600), place: p.place ?? '', caption: p.caption ?? '' })),
    })),
    specs: w.specs,
    refit: w.refit,
    newfoundland: { ...w.newfoundland, story: paragraphs(w.newfoundland.story) },
  });
}

async function bio() {
  const b = await query(`*[_id == "bio"][0]{slides[]{"src": asset->url, alt, hotspot}, lead, facts[]{label, value}, body}`);
  return clean({
    slides: b.slides.map((s) => ({ src: img(s.src, 2000), alt: s.alt, focus: focus(s.hotspot) })),
    lead: b.lead,
    facts: b.facts,
    paragraphs: toMarkup(b.body),
  });
}

async function interviews() {
  const list = await query(`*[_type == "interview"]{_id, show, host, topics, summary, episodes[]{title, date, links[]{label, url}, playerUrl}}`);
  return clean(
    list.map((iv) => ({
      id: slugify(iv.show),
      show: iv.show,
      host: iv.host,
      topics: iv.topics ?? [],
      summary: iv.summary,
      episodes: (iv.episodes ?? [])
        .map((ep) => ({ title: ep.title, date: ep.date, links: ep.links ?? [], embed: embedFor(ep.playerUrl) }))
        .sort((a, b) => b.date.localeCompare(a.date)),
    })),
  ).filter((iv) => iv.episodes?.length);
}

async function sponsors() {
  const s = await query(`*[_id == "sponsors"][0]{offshore[]{name, url, "logo": logo.asset->url, contact}}`);
  return clean({
    offshore: s.offshore.map((sp) => ({
      label: sp.name,
      url: sp.url,
      logo: img(sp.logo, 480),
      contact: sp.contact?.name && sp.contact?.phone ? sp.contact : undefined,
    })),
  });
}

async function fishCoral() {
  const f = await query(`*[_id == "fishCoral"][0]{
    lead, hero{"src": asset->url, alt},
    sections[]{label, title, photos[]{_key, "src": asset->url, name, scientific, place, note}}
  }`);
  return clean({
    lead: f.lead,
    hero: { src: img(f.hero?.src, 2000), alt: f.hero?.alt ?? '' },
    groups: f.sections.map((sec, i) => ({
      // The first word of the heading, e.g. "fish" or "coral", for the jump links (/fish-and-coral-of-the-bahamas#fish).
      id: slugify(sec.title.split(/[\s,]/)[0]),
      eyebrow: `${String(i + 1).padStart(2, '0')} · ${sec.label}`,
      title: sec.title,
      photos: (sec.photos ?? [])
        .filter((p) => p.src)
        .map((p) => ({
          id: p._key,
          src: img(p.src, 1600),
          srcSm: img(p.src, 800),
          name: p.name ?? '',
          scientific: p.scientific,
          place: p.place,
          note: p.note,
        })),
    })),
  });
}

// ---- run ------------------------------------------------------------------------------------------------

const SECTIONS = { books, stories, windflower, fishCoral, bio, interviews, sponsors };

await mkdir(OUT, { recursive: true });
let failed = 0;
for (const [name, load] of Object.entries(SECTIONS)) {
  try {
    const data = await load();
    await writeFile(resolve(OUT, `${name}.json`), JSON.stringify(data, null, 2) + '\n');
    console.log(`content: ${name} ✓`);
  } catch (err) {
    failed++;
    console.warn(`content: ${name} — couldn't load from Sanity (${err.message}); keeping the saved copy.`);
  }
}
if (failed === Object.keys(SECTIONS).length) console.warn('content: Sanity unreachable; building with the saved content.');
