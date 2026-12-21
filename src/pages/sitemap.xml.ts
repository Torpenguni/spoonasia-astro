import type { APIRoute } from 'astro';

// Crawlers and SEO tools often try /sitemap.xml first; point them at the index
// that @astrojs/sitemap writes at build time.
export const GET: APIRoute = ({ site }) => {
  const origin = (site?.href ?? '/').replace(/\/$/, '');
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><sitemap><loc>${origin}/sitemap-0.xml</loc></sitemap></sitemapindex>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
