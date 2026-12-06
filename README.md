# Paul Trammell — Website

Redesign of paultrammell.com: author, sailor and podcaster, living aboard S/V Windflower.

Built with **Vite + React 18 + TypeScript + React Router**, styled with **CSS Modules** and design tokens.

## Getting started

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build to /dist
npm run preview    # serve the production build locally
```

Requires Node 18+.

## Pages

| Route         | File                                      |
| ------------- | ----------------------------------------- |
| `/`           | `src/pages/home/HomePage.tsx`             |
| `/windflower` | `src/pages/windflower/WindflowerPage.tsx` |
| `/podcasts/offshore-sailing-and-cruising` | `src/pages/podcasts/OffshorePage.tsx` |
| `/podcasts/dream-chasers-and-eccentrics` | `src/pages/podcasts/DreamChasersPage.tsx` |
| `/books` | `src/pages/books/BooksPage.tsx` |
| `/bio` | `src/pages/bio/BioPage.tsx` |
| `/interviews` (linked from Bio, not the nav) | `src/pages/interviews/InterviewsPage.tsx` |
| `/fish-and-coral-of-the-bahamas` | `src/pages/fishcoral/FishCoralPage.tsx` |
| `*` (404)     | `src/pages/NotFoundPage.tsx`              |

## Folder structure

```
public/
  favicon.svg
  images/
    bio/            photos for the Bio page slideshow
    books/          book covers
    photos/         portraits of Paul
    podcasts/       show artwork
    windflower/     logbook photos, Fowl Cay hero, traced sail plan (sailplan.svg)
    fish-coral/     Bahamas reef photos (<name>.jpg 1600px for the viewer, <name>-sm.jpg 720px for the grid)
  downloads/        free sample-chapter PDFs (Identity Crisis, Until They Bury Me); rebuild with
                    `python3 scripts/sample-chapters/build.py` (text saved from the old Wix home page)
src/
  main.tsx          app entry
  router.tsx        routes
  styles/
    tokens.css      colors, fonts, spacing (edit here to restyle the whole site)
    global.css      reset + base element styles
  data/             all copy/content as typed data — edit these, not the components
    site.ts         nav, email, social + store links
    podcasts.ts     the two shows (home page cards)
    shows/          show pages: offshore.ts, dreamChasers.ts (show info + episode extras), feed.ts (merges extras
                    into feed episodes), feed/ (generated from Libsyn by `npm run episodes` — don't edit)
    books.ts        every book (cover, Amazon/audiobook links, blurb), the featured book, the home-page shelf
    stories.ts      short-story links + life-aboard timeline
    windflower.ts   boat specs, refit, ports of call, logbook legs/photos
    fishCoral.ts    Bahamas Fish & Coral photos and captions
    bio.ts          Bio page: slideshow photos, quick facts, and the bio (*italic*, [link](/path) markup)
    interviews.ts   other shows' interviews with Paul: topics, episodes, links (newest 3 with a player get featured)
  components/
    layout/         Layout, SiteHeader (with mobile menu), SiteFooter, ScrollManager
    ui/             Button, SmartLink, Container, SectionHeader/Eyebrow, SegmentedControl, icons
  hooks/
    useDocumentTitle.ts
  pages/
    home/
      HomePage.tsx
      sections/     Hero, Podcasts, Books, ShortStories, LifeAboard, GetInvolved
    windflower/
      WindflowerPage.tsx
      sections/     WindflowerHero, TheBoat, PortsOfCall, Logbook, Newfoundland
```

Each section is a component with a co-located `*.module.css`.

## Changing fonts

Edit the `--font-*` variables in `src/styles/tokens.css` and update the Google Fonts `<link>` in `index.html`.
Pairings tried in the mockup are listed at the top of `tokens.css`.

## Podcast episodes (automatic)

Each show page lists the **latest 15 episodes** from its Libsyn feed (Paul's limit). Nobody edits episode lists by hand:

- `npm run episodes` (`scripts/fetch-episodes.mjs`) reads both feeds and writes `src/data/shows/feed/*.json`:
  the latest 15 per show, the episode totals for the home page stats, and Offshore's GGR collection.
- Every build runs it first. Each hour a check rebuilds the site when Libsyn has a new episode (the oldest of
  the 15 drops off), a new transcript, or edits to the show notes, photos or titles of the 15 on the site, so
  changes appear within the hour. If Libsyn is down, the last saved JSON is used.
  - **Vercel** (production): `api/check-episodes.js`, scheduled in `vercel.json`. Setup: `docs/DEPLOY-VERCEL.md`.
  - **GitHub Pages** (preview): the hourly schedule in `.github/workflows/deploy.yml`; switch it off with the
    repo variable `PAGES_HOURLY=off` once Vercel is live.
- **Photos**: images Paul puts in an episode's Libsyn show notes show up as its photos, linked full size from
  Libsyn (an image repeated across 3+ episodes is treated as a logo and skipped). They have no captions unless
  added in the episode's `photoNotes`, keyed by file name, e.g. `'MQ5.jpg': { caption: 'Under sail' }`.
- **Extras** (nicer title/teaser, guest line, photo captions, extra photos not on Libsyn, curated links, topic
  tags) are optional and live in the `curated` list in `src/data/shows/offshore.ts` / `dreamChasers.ts`, matched
  by `libsynId`. Episodes without
  extras are tagged for the topic buttons by each filter's `match` keywords.
- **Transcripts from Libsyn**: when Paul adds a transcript to an episode in Libsyn, the feed lists it
  (`<podcast:transcript>`). `npm run episodes` downloads it, turns the captions into paragraphs
  (`scripts/transcripts.mjs`) and saves `src/data/shows/feed/transcripts/<libsynId>.json`. The show notes show it in
  a scroll box with a .txt download, loaded only when someone opens that episode. Only episodes on the site get one.
  The hourly check also rebuilds when the number of transcripts in a feed changes.
- **Transcript PDFs** (optional): drop a PDF named by episode number into `src/data/shows/transcripts/offshore/` or
  `dream-chasers/` (e.g. `333.pdf`; `s3-9.pdf` for an old season) and that episode's show notes get a
  "Download transcript (PDF)" button. Details in that folder's README; the lookup is `src/data/shows/transcripts.ts`.
- **GGR Interviews** (Offshore) also shows older Golden Globe Race interviews, loaded only when that button is
  picked. Which episodes count is set by the name list at the top of `scripts/fetch-episodes.mjs`.
- GitHub turns off scheduled workflows after 60 days without a commit (affects the Pages preview only; Vercel's
  cron doesn't pause).

## Paul's editor (Sanity)

Paul edits these himself at **https://paultrammell.sanity.studio** (Sanity project `biyvlawh`, dataset `production`):
books and the Books page (featured book, order, home-page covers), short stories and the life-aboard timeline,
the Windflower page (ports, logbook, specs, Newfoundland), the Bahamas Fish & Coral page, the Bio page, interviews, and podcast sponsors.

- The Studio's code is in `studio/` (its own `package.json`). Content types are in `studio/schemaTypes/`; the
  sidebar is `studio/structure.ts`. Run it locally with `cd studio && npm install && npm run dev`; publish Studio
  changes with `cd studio && npx sanity deploy`.
- `npm run content` (`scripts/fetch-content.mjs`) reads the published content (no token needed: the dataset is
  public) and writes `src/data/cms/*.json` in the shapes the site's data files export. Every build runs it; if
  Sanity is unreachable, the saved JSON is used. Images and PDFs are served from Sanity's CDN.
- When Paul publishes, a Sanity webhook calls the Vercel deploy hook, so changes go live in a minute or two.
- Everything else (podcast pages, page headings) is still edited in `src/data/` and the
  components.

## Known TODOs

- **Logbook photos** were cropped from a screenshot of the old site and are low-res — swap in originals from Paul.
- **Boat year**: Sailboatdata lists the Cartwright 40 as first built in 1975; confirm 1972 with Paul.
- **Moving to Vercel + paultrammell.com**: follow `docs/DEPLOY-VERCEL.md`. The old transcript pages have no new home yet
  and redirect to the Dream Chasers page.
