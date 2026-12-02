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
    podcasts.ts     the two shows + latest episodes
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

## Known TODOs

- **GGR archive** (`src/data/shows/ggrArchive.ts`) ships in the main bundle on every page; load it only when the
  Golden Globe Race topic or a search needs it.
- **Episodes** on the show pages are hand-entered in `src/data/shows/`. Next step: build them from the Libsyn
  RSS feeds (Offshore `http://feeds.libsyn.com/283658/rss`, Dream Chasers `http://feeds.libsyn.com/482418/rss`).
- **The Gold Box** needs a cover image (`public/images/books/`), and the "Also by Paul" titles need Amazon links.
- **"Read the first five chapters"** needs a destination page.
- **Logbook photos** were cropped from a screenshot of the old site and are low-res — swap in originals from Paul.
- **Boat year**: Sailboatdata lists the Cartwright 40 as first built in 1975; confirm 1972 with Paul.
- **Deploying** to Netlify/Vercel: add an SPA fallback so `/windflower` resolves on refresh
  (Netlify: `public/_redirects` with `/* /index.html 200`; Vercel handles Vite SPAs automatically).
