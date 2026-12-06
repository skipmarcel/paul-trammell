# CLAUDE.md

Project notes for Claude Code.

## Stack
- Vite + React 18 + TypeScript (strict) + React Router 6 (`createBrowserRouter` in `src/router.tsx`).
- Styling: CSS Modules co-located with each component, plus design tokens in `src/styles/tokens.css`.
  No Tailwind, no CSS-in-JS. Always use `var(--token)` values rather than hard-coded colors or fonts.
- Path alias: `@/` → `src/`.

## Conventions
- Content lives in `src/data/*.ts` as typed arrays/objects. Components render data; don't hard-code copy
  in components when it's a list or likely to change.
- Pages are `src/pages/<page>/<Page>Page.tsx`, composed of section components in `src/pages/<page>/sections/`.
- Shared building blocks are in `src/components/ui/`. Use `<Button to=…>` for pill buttons and
  `<SmartLink to=…>` for links: both use a router `<Link>` for paths starting with `/`, otherwise an `<a>`
  (external `http(s)` links open in a new tab).
- In-page anchors use `/#section-id`; `ScrollManager` scrolls to the hash after navigation.
- Paul edits books, short stories & timeline, the Windflower page, the Bahamas Fish & Coral page, the Bio page, interviews and podcast sponsors
  himself in Sanity (Studio in `studio/`, live at https://paultrammell.sanity.studio, project `biyvlawh`).
  `npm run content` (`scripts/fetch-content.mjs`) writes `src/data/cms/*.json` (generated, don't hand-edit); the
  matching `src/data/*.ts` files only add types. Change that content in the Studio, not in code. See README "Paul's editor".
- Podcast episodes come from the Libsyn feeds: `npm run episodes` writes `src/data/shows/feed/*.json` (generated,
  don't hand-edit). The site shows the latest 15 per show (client rule); per-episode extras go in the `curated`
  list in `src/data/shows/<show>.ts`, matched by `libsynId`. See README "Podcast episodes".
- Images are served from `public/images/...`. Reference them with `asset('/images/books/x.jpg')` from
  `@/lib/asset` (never a bare `/images/...` string in JS): the site is deployed under `/paul-trammell/` on GitHub Pages.
- Accessibility: real `<button>`/`<a>` elements, `aria-label` on icon-only buttons, alt text on content
  images, `alt=""` + `aria-hidden` on decorative ones. Keep 4.5:1 text contrast and touch targets of 44px or more.
- Responsive breakpoints: 900px (two-column → one) and 640px (tighter gutters).

## Commands
- `npm run dev` — dev server
- `npm run typecheck` — TypeScript only
- `npm run build` — typecheck + production build
- Deploy: every push to `main` publishes to https://skipmarcel.github.io/paul-trammell/ via `.github/workflows/deploy.yml`.
  Production is moving to Vercel (`vercel.json`, `api/check-episodes.js`); setup in `docs/DEPLOY-VERCEL.md`.
  Feeds and the 15-episode limit live in `scripts/feeds.config.mjs` (shared by the build script and the Vercel check).
