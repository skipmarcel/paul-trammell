/**
 * Hourly Vercel cron job (see "crons" in vercel.json): rebuilds the site when Libsyn has changed.
 *
 * It reads both podcast feeds, compares the newest episode, episode count, number of transcripts and a
 * fingerprint of the latest episodes' show notes with what the live site was built with
 * (/episode-version.json, written by `npm run episodes`), and calls the Vercel deploy hook if anything
 * differs, so an edit to show notes or photos in Libsyn appears within the hour. The rebuild then pulls
 * the latest 15 episodes per show and their transcripts. It also rebuilds once a day regardless, as a
 * backstop. Most hours it does nothing.
 *
 * Environment variables (Vercel → Project → Settings → Environment Variables):
 *   CRON_SECRET             any long random string; Vercel sends it with each cron call
 *   VERCEL_DEPLOY_HOOK_URL  Settings → Git → Deploy Hooks → create one for the production branch
 *   SITE_URL                optional, e.g. https://www.paultrammell.com (defaults to the production domain)
 */
import { SHOWS, VERSION_FILE, contentHash, fetchFeed, itemId, transcriptCount } from '../scripts/feeds.config.mjs';

const DAILY_REFRESH_HOURS = 24;

export async function GET(request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || request.headers.get('authorization') !== `Bearer ${secret}`) {
    return new Response('Unauthorized', { status: 401 });
  }
  const hook = process.env.VERCEL_DEPLOY_HOOK_URL;
  if (!hook) return Response.json({ error: 'VERCEL_DEPLOY_HOOK_URL is not set' }, { status: 500 });

  const production = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  const site = (process.env.SITE_URL ?? (production ? `https://${production}` : '')).replace(/\/$/, '');

  // What the live site was built with.
  let live = null;
  try {
    const res = await fetch(`${site}/${VERSION_FILE}`, { cache: 'no-store' });
    if (res.ok) live = await res.json();
  } catch {
    // Treated as "unknown" below.
  }

  // What Libsyn has now.
  const feeds = {};
  const reasons = [];
  for (const show of SHOWS) {
    try {
      const items = await fetchFeed(show.feed);
      const now = {
        latestId: itemId(items[0]) ?? null,
        total: items.length,
        transcripts: transcriptCount(items),
        contentHash: contentHash(items),
      };
      feeds[show.key] = now;
      const was = live?.shows?.[show.key];
      if (!was || was.latestId !== now.latestId || was.total !== now.total) {
        reasons.push(
          `${show.key}: ${was ? `${was.total} → ${now.total} episodes, newest ${was.latestId} → ${now.latestId}` : 'not in live build'}`,
        );
      } else if (was.transcripts != null && was.transcripts !== now.transcripts) {
        reasons.push(`${show.key}: ${was.transcripts} → ${now.transcripts} transcripts`);
      } else if (was.contentHash != null && was.contentHash !== now.contentHash) {
        reasons.push(`${show.key}: show notes, photos or titles edited in Libsyn`);
      }
    } catch (err) {
      feeds[show.key] = { error: err.message };
    }
  }

  const feedsUp = Object.values(feeds).some((f) => !f.error);
  if (!feedsUp) {
    // Libsyn is unreachable: a rebuild would only reuse the saved episodes, so wait for the next hour.
    return Response.json({ rebuild: false, reason: 'Libsyn feeds unreachable', feeds }, { status: 503 });
  }
  if (!live) reasons.push(`couldn't read ${site}/${VERSION_FILE}`);
  if (live?.builtAt && Date.now() - Date.parse(live.builtAt) > DAILY_REFRESH_HOURS * 3600_000) {
    reasons.push('daily refresh');
  }

  if (reasons.length === 0) return Response.json({ rebuild: false, feeds });

  const res = await fetch(hook, { method: 'POST' });
  return Response.json({ rebuild: res.ok, reasons, feeds }, { status: res.ok ? 200 : 502 });
}
