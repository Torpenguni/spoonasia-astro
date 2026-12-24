import type { APIRoute } from 'astro';
import { sourcePosts } from '../../lib/cms-source';

// The list in the back office: every article on the site, without its text.
export const GET: APIRoute = () => new Response(JSON.stringify(
  sourcePosts().map(({ slug, key, hash, url, data: d }) => ({ slug, key, hash, url, section: d.section, title: d.title, topic: d.topic, date: d.date, image: d.image, draft: !!d.draft, updated: d.updated, lang: d.lang, plan: d.plan })),
), { headers: { 'content-type': 'application/json' } });
