// One shape for a story, whichever section it comes from.
import { getCollection, type CollectionEntry } from 'astro:content';
import { urlOf } from './post-schema.mjs';

export type Lang = 'en' | 'ja' | 'ko';

export type Entry = CollectionEntry<'articles'> | CollectionEntry<'market-watch'>;
export interface Story {
  slug: string; section: 'news' | 'analysis'; href: string; title: string; dek: string; tag: string; topic: string; author: string;
  date: Date; updated?: Date; image?: string; imageAlt?: string; imageCredit?: string; imageCreditUrl?: string;
  sources: { label: string; url: string }[]; sample: boolean;
  lang: Lang; markets: string[]; seoTitle?: string; points: string[]; faq: { q: string; a: string }[]; pair?: string; minutes: number; entry: Entry;
}

/** Dates in the files are Bangkok time written without a zone; they are read as UTC, so print them as UTC. */
export const showDate = (d: Date) => d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
export const isoBangkok = (d: Date) => d.toISOString().replace(/\.\d+Z$/, '+07:00');

function story(e: Entry): Story {
  const news = e.collection === 'market-watch';
  const d = e.data;
  const text = e.body.replace(/<[^>]+>|\]\([^)]*\)/g, ' ');
  // Japanese is counted in characters: it has no spaces between words.
  const minutes = d.lang === 'ja' ? text.replace(/\s/g, '').length / 500 : text.split(/\s+/).filter(Boolean).length / 220;
  return {
    slug: e.slug, section: news ? 'news' : 'analysis', href: urlOf(news ? 'news' : 'analysis', e.slug, d.lang),
    title: 'headline' in d ? d.headline : d.title, dek: d.dek, tag: d.tag, topic: 'category' in d ? d.category : d.tag, author: d.author,
    date: d.date, updated: d.updated, image: d.image, imageAlt: d.imageAlt, imageCredit: d.imageCredit, imageCreditUrl: d.imageCreditUrl,
    // Our own pages cited as a source follow the site when it moves to its real domain.
    sources: d.sources.map((x) => ({ ...x, url: x.url.replace('https://spoonasia-astro-production.up.railway.app', import.meta.env.SITE.replace(/\/$/, '')) })), sample: d.sample, minutes: Math.max(1, Math.round(minutes)), entry: e,
    lang: d.lang, markets: d.markets, seoTitle: d.seoTitle, points: d.points, faq: d.faq, pair: d.pair,
  };
}
const newest = (a: Story, b: Story) => +b.date - +a.date;
const live = (lang: Lang) => ({ data }: { data: { draft: boolean; lang: string } }) => !data.draft && data.lang === lang;
export const newsStories = async (lang: Lang = 'en') => (await getCollection('market-watch', live(lang))).map(story).sort(newest);
export const analysisStories = async (lang: Lang = 'en') => (await getCollection('articles', live(lang))).map(story).sort(newest);
export const allStories = async (lang: Lang = 'en') => [...(await newsStories(lang)), ...(await analysisStories(lang))].sort(newest);

/** What to read next: the same topic or country first, then the newest. */
export const relatedTo = (s: Story, all: Story[], n = 3) => all.filter((r) => r.slug !== s.slug)
  .map((r) => ({ r, near: (r.topic === s.topic || r.tag === s.tag ? 2 : 0) + r.markets.filter((m) => s.markets.includes(m)).length }))
  .sort((a, b) => b.near - a.near || newest(a.r, b.r)).slice(0, n).map((x) => x.r);

/** The same article in other languages, for hreflang. Only articles an editor paired count; fresh local pieces stand alone. */
export async function versionsOf(s: Story) {
  const base = s.pair ?? s.slug;
  const all = (await Promise.all((['en', 'ja', 'ko'] as Lang[]).map((l) => allStories(l)))).flat();
  const set = all.filter((x) => x.slug === base || x.pair === base);
  return set.length > 1 ? set.map((x) => ({ lang: x.lang, href: x.href })) : [];
}
