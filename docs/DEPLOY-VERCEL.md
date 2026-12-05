# Moving the site to Vercel and paultrammell.com

The repo is ready for Vercel: `vercel.json` sets the build, the hourly episode check, redirects from the old
Wix pages, and the rule that makes links like `/windflower` work when opened directly. Setup is done in the
Vercel and Wix dashboards. Allow about 30 minutes, plus DNS propagation.

## 1. Create the Vercel project

1. Vercel → **Add New → Project** → import `skipmarcel/paul-trammell` from GitHub.
2. Leave the build settings alone; `vercel.json` provides them (`npm run episodes && npm run build`, output `dist`).
3. Deploy. The first build pulls the latest 15 episodes per show from Libsyn. Check the `*.vercel.app` URL:
   home page, both podcast pages, GGR Interviews, and `/windflower` opened directly.

## 2. Turn on the hourly episode check

1. **Settings → Git → Deploy Hooks**: create a hook named `Libsyn episodes` for branch `main`. Copy the URL.
2. **Settings → Environment Variables** (Production):
   - `VERCEL_DEPLOY_HOOK_URL`: the hook URL from step 1.
   - `CRON_SECRET`: a long random string, for example the output of `openssl rand -hex 32`.
     Vercel sends it with every cron call, and the check refuses calls without it.
3. **Deployments → ⋯ → Redeploy** the latest deployment so the variables take effect.
4. **Settings → Cron Jobs** should list `/api/check-episodes`, hourly at :17. Click **Run** to test it. The
   function log says `rebuild: false` when nothing changed, or lists the reasons it started a rebuild.

How it behaves: each hour it compares the Libsyn feeds with `/episode-version.json` on the live site. It
rebuilds when there's a new or removed episode, a new transcript, or an edit to the show notes, photos or titles of
the latest 15 (a fingerprint of them is saved in that file), plus once a day as a backstop. If Libsyn is down,
it waits for the next hour. Vercel doesn't pause cron jobs for inactivity, so this keeps running indefinitely.

## 3. Point paultrammell.com at Vercel

1. Vercel → **Settings → Domains**: add `paultrammell.com` and `www.paultrammell.com`. Vercel shows the DNS records
   to create (an `A` record for the bare domain and a `CNAME` for `www`). Use the values Vercel shows.
2. Wix → **Domains** → paultrammell.com → **Manage DNS records**: replace the existing `A` (@) and `CNAME` (www)
   records with Vercel's.
   - Don't touch `MX` or `TXT` records: those handle email and verification, if any are set up on the domain.
   - The domain registration stays with Wix (keep it renewing). Only where it points changes.
3. When Vercel shows the domain as valid, add `SITE_URL` = `https://www.paultrammell.com` (or the bare domain,
   whichever Vercel marks as primary) to the environment variables, and redeploy.
4. Once DNS switches, the Wix site stops appearing at paultrammell.com. Cancel the Wix site plan only after the
   new site is confirmed live; check Wix's terms so the domain itself isn't cancelled with it.

## 4. After it's live

- **Stop the GitHub Pages hourly job**: GitHub → repo **Settings → Secrets and variables → Actions → Variables** →
  add `PAGES_HOURLY` = `off`. The Pages preview still updates on every push.
- **Check the old links**, which are printed in every Libsyn episode description, for example:
  `curl -I https://www.paultrammell.com/offshoresailingandcruising` should answer `308` with
  `location: /podcasts/offshore-sailing-and-cruising`.

## Old Wix pages

| Old page | Goes to | Notes |
| --- | --- | --- |
| /offshoresailingandcruising | Offshore Sailing page | linked from every Libsyn episode description |
| /dream-chasers-and-eccentrics | Dream Chasers page | |
| /ggr-interviews | Offshore page, GGR Interviews | |
| /books | no redirect needed | the new Books page uses the same path |
| /contact | home page, Contact | |
| /paul-trammell (bio) | Bio page | bio text and photos carried over |
| /newsletter | home page, Short Stories | |
| /interviews | no redirect needed | the new Interviews page uses the same path |
| /dce-transcripts | Dream Chasers page | **transcripts not carried over** |
| /alcoholics-not-anonymous, /becoming-a-sailor, /chasing-the-nomadic-dream, /dead-flowers-on-wednesday, /journey-to-the-ragged-islands, /untiltheyburyme | that book on the Books page | each blurb, Amazon link and cover carried over; extra photos from those pages were not |
| /sailing-to-newfoundland | Windflower page, Newfoundland section | full story and John Kretschmer's review carried over |
| /fish-and-coral-of-the-bahamas | no redirect needed | the new Bahamas Fish & Coral page uses the same path |

The first five are permanent redirects. The rest are temporary, so they can be pointed at new pages later
without browsers having cached the old destination. Save any "not carried over" content from Wix before cancelling it.
