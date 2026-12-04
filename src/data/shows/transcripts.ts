import type { ShowEpisode } from './types';

/**
 * Episode transcripts (PDFs). Drop a file into src/data/shows/transcripts/<show>/ and that episode's show notes
 * get a "Download transcript (PDF)" button on the next build. No code changes needed.
 *
 *   <show> is `offshore` or `dream-chasers`.
 *   Name the file by episode number:  332.pdf
 *   For an older season, add it:     s3-9.pdf   (season 3, episode 9; old seasons restarted their numbers)
 *   Or by Libsyn id, which always works: 43797884.pdf
 *
 * Vite copies each PDF into the build with a hashed name, so a replaced transcript is never served stale.
 */
const files = import.meta.glob('./transcripts/*/*.pdf', {
  query: '?url',
  import: 'default',
  eager: true,
}) as Record<string, string>;

export type TranscriptShow = 'offshore' | 'dream-chasers';

/** show → file name without ".pdf" (lowercased) → URL */
const byShow = new Map<string, Map<string, string>>();
for (const [path, url] of Object.entries(files)) {
  const [, show, name] = path.match(/^\.\/transcripts\/([^/]+)\/(.+)\.pdf$/i) ?? [];
  if (!show || !name) continue;
  if (!byShow.has(show)) byShow.set(show, new Map());
  byShow.get(show)!.set(name.toLowerCase(), url);
}

/** Attach each episode's transcript, if one has been added. Libsyn id wins, then season + number, then number. */
export function withTranscripts(episodes: ShowEpisode[], show: TranscriptShow): ShowEpisode[] {
  const found = byShow.get(show);
  if (!found) return episodes;
  return episodes.map((ep) => {
    const transcript =
      (ep.libsynId && found.get(ep.libsynId)) ||
      (ep.number > 0 && ep.season && found.get(`s${ep.season}-${ep.number}`)) ||
      (ep.number > 0 && found.get(String(ep.number))) ||
      undefined;
    return transcript ? { ...ep, transcript } : ep;
  });
}
