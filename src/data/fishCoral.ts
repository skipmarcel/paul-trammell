/**
 * Bahamas Fish & Coral: Paul's underwater photos. Edited by Paul in Sanity (Studio → Bahamas Fish & Coral page)
 * and pulled in by `npm run content` into ./cms/fishCoral.json. Sanity serves each photo at two sizes.
 */
import cms from './cms/fishCoral.json';

export interface ReefPhoto {
  id: string;
  /** Up to 1600px, opened in the viewer. */
  src: string;
  /** 800px, used in the grid. */
  srcSm: string;
  /** Common name(s), as Paul captioned them. */
  name: string;
  scientific?: string;
  place?: string;
  note?: string;
}

export interface ReefGroup {
  /** Anchor for the jump links, e.g. "fish". */
  id: string;
  eyebrow: string;
  title: string;
  photos: ReefPhoto[];
}

export const fishCoralIntro = {
  eyebrow: 'Photos by Paul Trammell',
  title: 'Bahamas Fish & Coral',
  lead: cms.lead,
  heroSrc: cms.hero.src,
  heroAlt: cms.hero.alt,
};

export const reefGroups = cms.groups as ReefGroup[];
