// One shape for a story, whichever section it comes from.
import { getCollection, type CollectionEntry } from 'astro:content';

export type Entry = CollectionEntry<'articles'> | CollectionEntry<'market-watch'>;
export interface Story {
  slug: string; section: 'news' | 'analysis'; href: string; title: string; dek: string; tag: string; topic: string; author: string;
  date: Date; updated?: Date; image?: string; imageAlt?: string; imageCredit?: string; imageCreditUrl?: string;
  sources: { label: string; url: string }[]; sample: boolean; minutes: number; entry: Entry;
}

/** Dates in the files are Bangkok time written without a zone; they are read as UTC, so print them as UTC. */
export const showDate = (d: Date) => d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
export const isoBangkok = (d: Date) => d.toISOString().replace(/\.\d+Z$/, '+07:00');

function story(e: Entry): Story {
  const news = e.collection === 'market-watch';
  const d = e.data;
  const words = e.body.replace(/<[^>]+>|\]\([^)]*\)/g, ' ').split(/\s+/).filter(Boolean).length;
  return {
    slug: e.slug, section: news ? 'news' : 'analysis', href: `${news ? '/market-watch' : '/analysis'}/${e.slug}/`,
    title: 'headline' in d ? d.headline : d.title, dek: d.dek, tag: d.tag, topic: 'category' in d ? d.category : d.tag, author: d.author,
    date: d.date, updated: d.updated, image: d.image, imageAlt: d.imageAlt, imageCredit: d.imageCredit, imageCreditUrl: d.imageCreditUrl,
    sources: d.sources, sample: d.sample, minutes: Math.max(1, Math.round(words / 220)), entry: e,
  };
}
const newest = (a: Story, b: Story) => +b.date - +a.date;
export const newsStories = async () => (await getCollection('market-watch', ({ data }) => !data.draft)).map(story).sort(newest);
export const analysisStories = async () => (await getCollection('articles', ({ data }) => !data.draft)).map(story).sort(newest);
export const allStories = async () => [...(await newsStories()), ...(await analysisStories())].sort(newest);
