/**
 * Episode transcripts from Libsyn, saved by `npm run episodes` as src/data/shows/feed/transcripts/<libsynId>.json.
 * Each is its own small chunk, fetched only when someone opens that episode's show notes.
 */

export interface TranscriptParagraph {
  /** Time into the episode, e.g. "12:04". Missing for plain-text transcripts. */
  start?: string;
  /** Only set when the transcript names more than one speaker. */
  speaker?: string;
  text: string;
}

export interface TranscriptText {
  /** The original file on Libsyn. */
  source: string;
  paragraphs: TranscriptParagraph[];
}

const files = import.meta.glob<TranscriptText>('./feed/transcripts/*.json', { import: 'default' });

export function loadTranscript(libsynId: string): Promise<TranscriptText> {
  const load = files[`./feed/transcripts/${libsynId}.json`];
  return load ? load() : Promise.reject(new Error(`No transcript for ${libsynId}`));
}
