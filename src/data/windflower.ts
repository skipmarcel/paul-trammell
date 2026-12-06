/**
 * The Windflower page. Ports, logbook, specs, refit and the Newfoundland section are edited by Paul in Sanity
 * (Studio → Windflower page) and pulled in by `npm run content` into ./cms/windflower.json.
 */
import cms from './cms/windflower.json';

export const boatLinks = {
  sailboatData: 'https://sailboatdata.com/sailboat/cartwright-40/',
  designer: 'https://sailboat.guide/jerry-cartwright',
};

/** Specs from sailboatdata.com (note: it lists first-built as 1975; Paul's boat is a 1972). */
export const specs: { label: string; value: string }[] = cms.specs;

export const refit: string[] = cms.refit;

/** `href` links a stop to a section further down the page. */
export const ports: { when: string; name: string; href?: string }[] = cms.ports;

export interface LogPhoto {
  src: string;
  place: string;
  caption: string;
}

export interface Leg {
  id: string;
  tab: string;
  number: string;
  title: string;
  when: string;
  note: string;
  photos: LogPhoto[];
}

export const legs: Leg[] = cms.legs;

/** The 2022 voyage to Newfoundland, which became the book "Sailing to Newfoundland". The cover and Amazon link come from the book. */
export const newfoundland: {
  bookId: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  story: string[];
  praise: { intro: string; text: string; author: string; authorUrl?: string };
} = cms.newfoundland;
