import type { APIRoute } from 'astro';

// Open to search and AI answer engines alike: being cited is the point.
export const GET: APIRoute = ({ site }) => {
  const origin = (site?.href ?? '/').replace(/\/$/, '');
  const body = [
    'User-agent: *',
    'Allow: /',
    'Disallow: /admin/',
    '',
    `Sitemap: ${origin}/sitemap-index.xml`,
    '',
  ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
