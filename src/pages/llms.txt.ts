import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { network, TAGLINE, INTRO } from '../data/network';
import { isPaused } from '../lib/published.mjs';
import { allStories } from '../lib/story';
import { LANGS } from '../lib/post-schema.mjs';
import { properties } from '../data/properties';
import { ZONES, RINGS, RING_ORDER, PROJECTS, TYPES, projectUrl, zoneUrl, zoneSummary, profileOf } from '../lib/locations';

// A plain-text map of the site for AI answer engines (llmstxt.org format):
// what SpoonAsia is, and where the citable pages live.
export const GET: APIRoute = async ({ site }) => {
  const o = (site?.href ?? '/').replace(/\/$/, '');
  const articles = (await getCollection('articles', ({ data }) => !data.draft && !data.sample && data.lang === 'en')).sort((a, b) => +b.data.date - +a.data.date);
  const news = (await getCollection('market-watch', ({ data }) => !data.draft && !data.sample && data.lang === 'en')).sort((a, b) => +b.data.date - +a.data.date);
  const local = (await Promise.all((['ja', 'ko'] as const).map(async (l) => ({ l, list: (await allStories(l)).filter((s) => !s.sample) })))).filter((x) => x.list.length);
  const one = (s: string) => s.replace(/\s+/g, ' ').trim();

  const lines = [
    '# SpoonAsia',
    '',
    `> ${TAGLINE}. ${INTRO} Covers the whole of Thailand; most of the data is from Bangkok, where most of the restaurant trade is. Published in English by Penguin X, Thailand. Figures are quoted from named sources; rent figures are CBRE market averages, not unit quotes.`,
    '',
    '## Locations — Bangkok retail for F&B',
    `- [Locations hub](${o}/locations/): ${PROJECTS.length} malls, department stores, community malls and mixed-use projects across ${ZONES.length} zones of Bangkok and vicinity, with landlord, audience, rail access and CBRE rent benchmarks; entry playbook and glossary for brands entering Thailand.`,
    `- [Property files](${o}/properties/): the supply pipeline of new mega-projects, read for F&B operators.`,
    '',
    '## Zones',
    ...RING_ORDER.flatMap((r) => ZONES.filter((z) => z.ring === r).map((z) => `- [${z.name} (${RINGS[r].name})](${o}${zoneUrl(z.key)}): ${one(zoneSummary(z.key))}`)),
    '',
    '## Retail projects',
    ...PROJECTS.map((p) => {
      const f = profileOf(p);
      return `- [${p.name}](${o}${projectUrl(p)}): ${TYPES[p.type].name}, ${ZONES.find((z) => z.key === p.zone)?.name}. ${f ? one(f.about) : ''}`.trim();
    }),
    '',
    '## Property files',
    ...properties.map((p) => `- [${p.name}](${o}/properties/${p.slug}/): ${one(p.read)}`),
    '',
    ...(articles.length ? ['## Analysis'] : []),
    ...articles.map((a) => `- [${one(a.data.title)}](${o}/analysis/${a.slug}/): ${one(a.data.dek)}`),
    '',
    ...(news.length ? ['', '## News'] : []),
    ...news.slice(0, 30).map((n) => `- [${one(n.data.headline)}](${o}/market-watch/${n.slug}/): ${one(n.data.dek)}`),
    ...local.flatMap(({ l, list }) => ['', `## ${LANGS[l].label}`, ...list.map((s) => `- [${one(s.title)}](${o}${s.href}): ${one(s.dek)}`)]),
    '',
    '## Work with the publisher',
    `- [Request a location shortlist](${o}/shortlist/): for restaurant and café brands choosing a site.`,
    `- [Work with Penguin X, the publisher](${o}/about/): business matching, market testing, events and franchise growth in Thailand.`,
    '',
    '## Penguin X network',
    ...network.map((n) => `- [${n.label}](${n.href}): ${n.note}`),
    '',
    '## Optional',
    `- [Operator stories](${o}/operators/)`,
    ...(isPaused('/supplier-intel') ? [] : [`- [Supplier intel](${o}/supplier-intel/)`]),
    `- [Events](${o}/events/)`,
    `- [About SpoonAsia](${o}/about/)`,
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
