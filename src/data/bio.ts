import cms from './cms/bio.json';

/**
 * The Bio page (/bio). Photos, intro line, facts and the bio are edited by Paul in Sanity (Studio → Bio page)
 * and pulled in by `npm run content` into ./cms/bio.json.
 * In `paragraphs`, *text* is italic (boat names) and [text](/path) is a link.
 */

export interface BioSlide {
  src: string;
  alt: string;
  /** CSS object-position, so the crop keeps Paul in frame on wide and narrow screens. */
  focus: string;
}

/** Photos for the full-width fade at the top of the page, in order. */
export const bioSlides: BioSlide[] = cms.slides;

export const bioIntro = {
  eyebrow: 'Bio',
  title: 'Paul Trammell',
  tagline: 'Author, sailor, podcaster',
  lead: cms.lead,
  facts: cms.facts as { label: string; value: string }[],
};

export const bioParagraphs: string[] = cms.paragraphs;
