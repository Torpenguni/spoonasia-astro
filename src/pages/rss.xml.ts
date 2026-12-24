import type { APIRoute } from 'astro';
import { allStories } from '../lib/story';
import { rss } from '../lib/rss';
import { TAGLINE, INTRO } from '../data/network';

export const GET: APIRoute = async ({ site }) => rss(site, await allStories(), { lang: 'en', path: '/rss.xml', title: `SpoonAsia: ${TAGLINE}`, description: INTRO });
