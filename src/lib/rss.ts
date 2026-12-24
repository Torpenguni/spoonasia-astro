import type { Lang, Story } from './story';
import { isoBangkok } from './story';

const x = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
/** A plain RSS feed. Naver asks for one next to the sitemap, and feed readers use it. */
export function rss(site: URL | undefined, stories: Story[], o: { lang: Lang; path: string; title: string; description: string }) {
  const base = (site?.href ?? '/').replace(/\/$/, '');
  const items = stories.filter((s) => !s.sample).slice(0, 50).map((s) => `<item><title>${x(s.title)}</title><link>${base}${s.href}</link><guid isPermaLink="true">${base}${s.href}</guid><description>${x(s.dek)}</description><category>${x(s.tag)}</category><pubDate>${new Date(isoBangkok(s.date)).toUTCString()}</pubDate></item>`);
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>${x(o.title)}</title><link>${base}/</link><description>${x(o.description)}</description><language>${o.lang}</language><atom:link href="${base}${o.path}" rel="self" type="application/rss+xml"/>\n${items.join('\n')}\n</channel></rss>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
