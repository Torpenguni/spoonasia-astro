import type { APIRoute } from 'astro';
import { allStories } from '../../lib/story';
import { rss } from '../../lib/rss';
import { FRONT } from '../../lib/i18n';
import { has } from '../../lib/published.mjs';

export const getStaticPaths = () => (['ja', 'ko'] as const).filter((l) => has[l]).map((lang) => ({ params: { lang } }));
export const GET: APIRoute = async ({ site, params }) => {
  const lang = params.lang as 'ja' | 'ko';
  return rss(site, await allStories(lang), { lang, path: `/${lang}/rss.xml`, title: `SpoonAsia ${FRONT[lang].title}`, description: FRONT[lang].description });
};
