/**
 * Turns an episode transcript from Libsyn (the feed's <podcast:transcript> file) into readable paragraphs
 * for the show notes. Used by scripts/fetch-episodes.mjs at build time.
 *
 * Handles the Podcasting 2.0 formats: WebVTT and SRT captions (what Libsyn makes), the JSON format,
 * HTML and plain text. Captions are short timed fragments, often split mid-sentence, so they're joined
 * and re-broken into paragraphs at sentence ends, at pauses, and wherever the speaker changes.
 *
 * Output: [{ start: "12:04", speaker?: "Paul", text: "..." }, ...]
 */

/** Aim for paragraphs about this long; a long pause can end one sooner. */
const TARGET_CHARS = 420;
const MIN_CHARS_AT_PAUSE = 140;
const PAUSE_SECONDS = 2;

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: '’', nbsp: ' ', '#39': '’' };
const decode = (s) =>
  s.replace(/&(#?\w+);/g, (m, e) => ENTITIES[e] ?? (e.startsWith('#') ? String.fromCodePoint(Number(e.slice(1))) : m));
const clean = (s) =>
  decode(s.replace(/<[^>]+>/g, ' '))
    .replace(/\s+/g, ' ')
    .trim();

/** "01:02:03.456", "02:03.456" or "00:02:03,456" → seconds */
function seconds(stamp) {
  const parts = stamp.trim().replace(',', '.').split(':').map(Number);
  return parts.reduce((total, n) => total * 60 + n, 0);
}

/** 3723 → "1:02:03", 125 → "2:05" */
export function clock(total) {
  const t = Math.floor(total);
  const h = Math.floor(t / 3600);
  const m = Math.floor((t % 3600) / 60);
  const s = String(t % 60).padStart(2, '0');
  return h ? `${h}:${String(m).padStart(2, '0')}:${s}` : `${m}:${s}`;
}

/** WebVTT or SRT → [{ start, end, speaker, text }] */
function parseCaptions(raw) {
  const cues = [];
  for (const block of raw.replace(/\r/g, '').split(/\n{2,}/)) {
    const lines = block.split('\n');
    const at = lines.findIndex((l) => l.includes('-->'));
    if (at === -1) continue; // WEBVTT header, NOTE and STYLE blocks
    const [from, to] = lines[at].split('-->');
    let body = lines.slice(at + 1).join(' ');
    // A voice tag names the speaker: <v Paul Trammell>Hello
    const voice = body.match(/<v(?:\.[^\s>]+)?\s+([^>]+)>/);
    body = clean(body);
    if (!body) continue;
    cues.push({ start: seconds(from), end: seconds(to.trim().split(/\s/)[0]), speaker: voice?.[1].trim(), text: body });
  }
  return cues;
}

/** Podcasting 2.0 JSON: { segments: [{ speaker, startTime, endTime, body }] } */
function parseJson(raw) {
  const data = JSON.parse(raw);
  return (data.segments ?? []).map((s) => ({
    start: Number(s.startTime) || 0,
    end: Number(s.endTime) || Number(s.startTime) || 0,
    speaker: s.speaker?.trim() || undefined,
    text: clean(String(s.body ?? '')),
  }));
}

/** Join timed fragments into paragraphs. */
function toParagraphs(cues) {
  const out = [];
  let current = null;
  let lastEnd = 0;
  for (const cue of cues.filter((c) => c.text)) {
    const endsSentence = current && /[.!?…]["”’)]?$/.test(current.text);
    const pause = cue.start - lastEnd >= PAUSE_SECONDS;
    const newSpeaker = current && cue.speaker && cue.speaker !== current.speaker;
    const long = current && current.text.length >= TARGET_CHARS;
    const breakHere =
      !current || newSpeaker || (endsSentence && (long || (pause && current.text.length >= MIN_CHARS_AT_PAUSE)));
    if (breakHere) {
      current = { start: clock(cue.start), speaker: cue.speaker ?? current?.speaker, text: cue.text };
      out.push(current);
    } else {
      current.text += ' ' + cue.text;
    }
    lastEnd = cue.end;
  }
  // Only show speaker names when there's more than one.
  const speakers = new Set(out.map((p) => p.speaker).filter(Boolean));
  return out.map(({ start, speaker, text }) =>
    speakers.size > 1 && speaker ? { start, speaker, text } : { start, text },
  );
}

/** Plain text or HTML: keep the author's own paragraphs. */
function textParagraphs(raw, html) {
  const blocks = html
    ? [...raw.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)].map((m) => m[1])
    : raw.replace(/\r/g, '').split(/\n\s*\n/);
  return blocks
    .map(clean)
    .filter(Boolean)
    .map((text) => ({ text }));
}

/**
 * @param {string} raw   the transcript file
 * @param {string} type  its MIME type from the feed, e.g. "text/vtt"
 */
export function transcriptParagraphs(raw, type = '') {
  const t = type.toLowerCase();
  if (t.includes('json')) return toParagraphs(parseJson(raw));
  if (t.includes('vtt') || t.includes('srt') || /^WEBVTT/.test(raw) || /-->/.test(raw.slice(0, 2000))) {
    return toParagraphs(parseCaptions(raw));
  }
  return textParagraphs(raw, t.includes('html') || /<p[\s>]/i.test(raw));
}
