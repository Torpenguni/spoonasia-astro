import type { APIRoute } from 'astro';
import { isPrelaunch } from '../lib/published.mjs';

// Open to search and AI answer engines alike: being cited is the point.
// Before launch every page says noindex, so crawling stays allowed (a blocked page cannot show that) and no sitemap is offered.
export const GET: APIRoute = ({ site }) => {
  const origin = (site?.href ?? '/').replace(/\/$/, '');
  const body = [
    'User-agent: *',
    'Allow: /',
    'Disallow: /admin/',
    '',
    ...(isPrelaunch(site) ? [] : [`Sitemap: ${origin}/sitemap-index.xml`, `Sitemap: ${origin}/news-sitemap.xml`, '']),
  ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
