import type { APIRoute } from 'astro';
import { newsStories, isoBangkok } from '../lib/story';

// For Google News: only news from the last 48 hours, as Google asks. Often empty, which is allowed.
const TWO_DAYS = 48 * 3600 * 1000;
const esc = (s: string) => s.replace(/[<>&'"]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;' }[c]!));

export const GET: APIRoute = async ({ site }) => {
  const o = (site?.href ?? '/').replace(/\/$/, '');
  const fresh = (await newsStories()).filter((s) => !s.sample && Date.now() - +new Date(isoBangkok(s.date)) < TWO_DAYS);
  const urls = fresh.map((s) => `  <url>
    <loc>${o}${s.href}</loc>
    <news:news>
      <news:publication><news:name>SpoonAsia</news:name><news:language>en</news:language></news:publication>
      <news:publication_date>${isoBangkok(s.date)}</news:publication_date>
      <news:title>${esc(s.title)}</news:title>
    </news:news>
  </url>`).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">
${urls}
</urlset>
`, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
