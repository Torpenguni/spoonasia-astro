// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { ZONES, zoneIndexable } from './src/lib/locations.ts';
import { isHidden, changedAt } from './src/lib/published.mjs';

// The public origin every canonical, sitemap and structured-data URL is built
// from. Set SITE_URL in Railway once the custom domain points at this app;
// until then the live Railway origin is the honest canonical.
const SITE = (process.env.SITE_URL || 'https://spoonasia-astro-production.up.railway.app').replace(/\/$/, '');

const NOINDEX = ZONES.filter((z) => !zoneIndexable(z.key)).map((z) => z.slug);

// https://astro.build/config
export default defineConfig({
  site: SITE,
  trailingSlash: 'ignore',
  // One About us page. torpenguin.com and older links still point at /penguin-x.
  redirects: { '/penguin-x': '/about/' },
  integrations: [
    sitemap({
      // Thin zone pages carry noindex; keep them out of the sitemap too.
      // So do sections with nothing published yet.
      filter: (page) => !isHidden(new URL(page).pathname) && !/\/(admin|404)(\/|$)/.test(page) && !NOINDEX.some((slug) => page.includes(`/locations/zones/${slug}/`)),
      // Tells crawlers which articles changed since they last looked.
      serialize: (item) => { const lastmod = changedAt(new URL(item.url).pathname); return lastmod ? { ...item, lastmod: new Date(lastmod).toISOString() } : item; },
    }),
  ],
  build: {
    inlineStylesheets: 'auto',
  },
  vite: {
    preview: {
      allowedHosts: true,
    },
  },
});
