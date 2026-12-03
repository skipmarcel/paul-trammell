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
| `*` (404)     | `src/pages/NotFoundPage.tsx`              |

## Folder structure

```
public/
  favicon.svg
  images/
    books/          book covers
    photos/         portraits of Paul
    podcasts/       show artwork
    windflower/     logbook photos, Fowl Cay hero, traced sail plan (sailplan.svg)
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
    books.ts        featured book, shelf, "also by"
    stories.ts      short-story links + life-aboard timeline
    windflower.ts   boat specs, refit, ports of call, logbook legs/photos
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
      sections/     WindflowerHero, TheBoat, PortsOfCall, Logbook, FollowVoyage
```

Each section is a component with a co-located `*.module.css`.

## Changing fonts

Edit the `--font-*` variables in `src/styles/tokens.css` and update the Google Fonts `<link>` in `index.html`.
Pairings tried in the mockup are listed at the top of `tokens.css`.

## Podcast episodes (automatic)

Each show page lists the **latest 15 episodes** from its Libsyn feed (Paul's limit). Nobody edits episode lists by hand:

- `npm run episodes` (`scripts/fetch-episodes.mjs`) reads both feeds and writes `src/data/shows/feed/*.json`:
  the latest 15 per show, the episode totals for the home page stats, and Offshore's GGR collection.
- The deploy workflow runs it before every build **and every hour**, so a new Libsyn episode appears within the
  hour and the oldest of the 15 drops off. If Libsyn is down, the last saved JSON is used.
- **Extras** (nicer title/teaser, guest line, photos, curated links, topic tags) are optional and live in the
  `curated` list in `src/data/shows/offshore.ts` / `dreamChasers.ts`, matched by `libsynId`. Episodes without
  extras are tagged for the topic buttons by each filter's `match` keywords.
- **GGR Interviews** (Offshore) also shows older Golden Globe Race interviews, loaded only when that button is
  picked. Which episodes count is set by the name list at the top of `scripts/fetch-episodes.mjs`.
- GitHub turns off scheduled workflows after 60 days without a commit; re-enable it in the repo's Actions tab
  (or push anything) if new episodes stop appearing.

## Known TODOs

- **The Gold Box** needs a cover image (`public/images/books/`), and the "Also by Paul" titles need Amazon links.
- **"Read the first five chapters"** needs a destination page.
- **Logbook photos** were cropped from a screenshot of the old site and are low-res — swap in originals from Paul.
- **Boat year**: Sailboatdata lists the Cartwright 40 as first built in 1975; confirm 1972 with Paul.
- **Deploying** to Netlify/Vercel: add an SPA fallback so `/windflower` resolves on refresh
  (Netlify: `public/_redirects` with `/* /index.html 200`; Vercel handles Vite SPAs automatically).
