import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';

// GitHub Pages serves the site from /paul-trammell/; the deploy workflow sets BASE_PATH.
const base = process.env.BASE_PATH ?? '/';

// Link previews (Facebook, iMessage…) need the full address of the share image. On Vercel this is the
// production domain; SITE_URL overrides it; otherwise the GitHub Pages preview.
const production = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const siteUrl = (
  process.env.SITE_URL ?? (production ? `https://${production}` : `https://skipmarcel.github.io${base}`)
).replace(/\/$/, '');

/**
 * Pages with their own link preview. Facebook, iMessage etc. don't run JavaScript, so the build writes each of
 * these its own HTML file: a copy of index.html with these tags swapped in. Other pages share index.html's.
 */
const linkPreviews = [
  {
    path: '/podcasts/offshore-sailing-and-cruising',
    title: 'Offshore Sailing and Cruising with Paul Trammell',
    description:
      'Interviews with offshore sailors and people in the industry: exciting stories and useful information so we can better enjoy, and better prepare for, our own adventures.',
    image: '/images/podcasts/offshore-sailing-share.jpg',
    width: 1200,
    height: 1200,
    imageAlt: 'Offshore Sailing and Cruising with Paul Trammell podcast cover',
  },
  {
    path: '/podcasts/dream-chasers-and-eccentrics',
    title: 'Dream Chasers and Eccentrics',
    description:
      'Interviews with extraordinary people who make their own rules, chase their own dreams, live life by their own design, and achieve things the rest of us would never attempt.',
    image: '/images/podcasts/dream-chasers-share.jpg',
    width: 1167,
    height: 1167,
    imageAlt: 'Dream Chasers and Eccentrics podcast cover',
  },
];

function linkPreviewPages(): Plugin {
  let outDir = 'dist';
  return {
    name: 'link-preview-pages',
    apply: 'build',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      const index = readFileSync(resolve(outDir, 'index.html'), 'utf8');
      for (const page of linkPreviews) {
        const tags: Record<string, string> = {
          description: page.description,
          'og:title': page.title,
          'og:description': page.description,
          'og:image': siteUrl + page.image,
          'og:image:width': String(page.width),
          'og:image:height': String(page.height),
          'og:image:alt': page.imageAlt,
          // A square picture needs the square card; the large one would crop it.
          'twitter:card': page.width === page.height ? 'summary' : 'summary_large_image',
        };
        let html = index.replace(/<title>.*?<\/title>/, () => `<title>${page.title}</title>`);
        for (const [name, content] of Object.entries(tags)) {
          const tag = new RegExp(`(<meta (?:name|property)="${name}" content=")[^"]*`);
          if (!tag.test(html)) throw new Error(`link preview: index.html has no "${name}" tag`);
          html = html.replace(tag, (_, start: string) => start + content);
        }
        html = html.replace('</head>', () => `  <meta property="og:url" content="${siteUrl}${page.path}" />\n  </head>`);
        const file = resolve(outDir, `.${page.path}/index.html`);
        mkdirSync(dirname(file), { recursive: true });
        writeFileSync(file, html);
      }
    },
  };
}

export default defineConfig({
  base,
  plugins: [
    react(),
    {
      name: 'site-url',
      transformIndexHtml: (html) => html.replaceAll('%SITE_URL%', siteUrl),
    },
    linkPreviewPages(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
});
