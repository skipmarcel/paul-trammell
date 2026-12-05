import { defineConfig } from 'vite';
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

export default defineConfig({
  base,
  plugins: [
    react(),
    {
      name: 'site-url',
      transformIndexHtml: (html) => html.replaceAll('%SITE_URL%', siteUrl),
    },
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
});
