import cms from './cms/stories.json';

/** Edited by Paul in Sanity (Studio → Short stories & timeline); pulled in by `npm run content`. */

/** Short stories Paul read on Dream Chasers, embedded as players in the newsletter section. */
export interface StorySample {
  title: string;
  genre: string;
  /** Libsyn episode id (`libsyn:item-id` in the feed). The player keeps working after the episode leaves the latest 15. */
  libsynId: string;
}

export const storySamples: StorySample[] = cms.storySamples;

export const storyArchive: { title: string; meta: string; href: string } = cms.storyArchive;

export interface TimelineEntry {
  year: string;
  text: string;
  highlight?: boolean;
}

export const lifeTimeline: TimelineEntry[] = cms.lifeTimeline;
