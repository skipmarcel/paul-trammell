/**
 * Books, edited by Paul in Sanity (Studio → Books / Books page) and pulled in by `npm run content`
 * into ./cms/books.json. Edit them in the Studio, not here.
 */
import cms from './cms/books.json';

/** Free sample chapters: a PDF uploaded in the Studio. */
export interface BookSample {
  label: string;
  /** Fits under a cover on the home-page shelf, and on the sample buttons on phones. */
  shortLabel: string;
  file: string;
}

export type BookCategory = 'novels' | 'sailing' | 'sobriety';

export interface Book {
  /** Also the anchor on the Books page: /books#<id>. */
  id: string;
  title: string;
  subtitle?: string;
  /** Co-authors, as printed on the cover. Omit when Paul is the only author. */
  byline?: string;
  category: BookCategory;
  cover: string;
  /** Amazon page. */
  url: string;
  audiobook?: string;
  /** A YouTube video that goes with the book, shown beside it on the Books page. */
  video?: { youtubeId: string; title: string };
  sample?: BookSample;
  blurb?: string;
  praise?: { text: string; author: string };
  note?: string;
}

export interface FeaturedBook {
  id: string;
  title: string;
  genre?: string;
  /** The small red badge, e.g. "Out now". */
  status?: string;
  cta: string;
  sample?: BookSample;
  cover: string;
  url: string;
  synopsis?: string;
  /** One short line for the home page. */
  quote?: { text: string; author: string };
  /** Full reviews, in the scroll box on the Books page. */
  praise: { text: string[]; author: string; credit?: string }[];
}

export const featuredBook: FeaturedBook = cms.featuredBook;

export const bookCategories: { id: BookCategory; eyebrow: string; title: string }[] = [
  { id: 'novels', eyebrow: 'Fiction', title: 'Novels' },
  { id: 'sailing', eyebrow: 'Nonfiction', title: 'Sailing' },
  { id: 'sobriety', eyebrow: 'Nonfiction', title: 'Getting sober' },
];

/** Every book except the featured one, in Paul's order (the page groups them by category). */
export const books = cms.books as Book[];

/** The books shown with covers on the home page; the rest appear as links. */
export const homeShelfIds: string[] = cms.homeShelfIds;

export const bookshop: { title: string; text: string } = cms.bookshop;
