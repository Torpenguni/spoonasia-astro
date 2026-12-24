// What an article holds. Used in three places, so a mistake is caught before it can break a build:
// the site (src/content/config.ts), the back office form (src/cms) and the publish script (scripts/cms-sync.mjs).
import { z } from 'astro/zod';

/** Sections an editor can write in: where the files live, and the topics each one offers. */
export const SECTIONS = {
  news: {
    label: 'News', dir: 'src/content/market-watch', path: '/market-watch',
    topics: ['Market outlook', 'Retail property', 'Brand entry', 'Operators', 'Suppliers', 'M&A', 'Events'].map((t) => ({ value: t, label: t })),
  },
  analysis: {
    label: 'Analysis', dir: 'src/content/articles', path: '/analysis',
    topics: [
      { value: 'market-entry', label: 'Market Entry' },
      { value: 'neighborhood-alpha', label: 'Neighborhood Alpha' },
      { value: 'markets', label: 'Markets' },
      { value: 'operators', label: 'Operators' },
      { value: 'unit-economics', label: 'Unit Economics' },
      { value: 'supplier-intel', label: 'Supplier Intel' },
      { value: 'investment', label: 'Investment' },
    ],
  },
};
export const topicLabel = (section, value) => SECTIONS[section]?.topics.find((t) => t.value === value)?.label;

const shared = {
  dek: z.string(),
  author: z.string().default('SpoonAsia Desk'),
  date: z.coerce.date(),
  updated: z.coerce.date().optional(),
  image: z.string().optional(),
  imageAlt: z.string().optional(),
  imageCredit: z.string().optional(), // "Name · CC BY 4.0"
  imageCreditUrl: z.string().url().optional(),
  sources: z.array(z.object({ label: z.string(), url: z.string().url() })).default([]),
  draft: z.boolean().default(false),
  // Test content: tagged on homepage cards and kept out of search.
  sample: z.boolean().default(false),
};

export const articleSchema = z.object({
  title: z.string(),
  category: z.enum(['unit-economics', 'neighborhood-alpha', 'market-entry', 'supplier-intel', 'manufacturing', 'markets', 'operators', 'investment', 'founder-stories', 'deals', 'torpenguin']),
  tag: z.string(),
  readTime: z.string().optional(), // worked out from the text when empty
  ...shared,
});
export const newsSchema = z.object({ headline: z.string(), tag: z.string(), ...shared });
export const schemaOf = (section) => (section === 'news' ? newsSchema : articleSchema);

/** The back office knows one kind of article: { section, title, topic, … }. These two turn it into a file's front matter and back. */
export function toFile({ section, title, topic, ...rest }) {
  if (rest.sources) rest.sources = rest.sources.map(({ label, url }) => ({ label, url })); // always in this order
  return section === 'news' ? { headline: title, tag: topic, ...rest } : { title, category: topic, tag: topicLabel('analysis', topic) ?? topic, ...rest };
}
export function fromFile(section, data) {
  if (section === 'news') { const { headline, tag, ...rest } = data; return { section, title: headline, topic: tag, ...rest }; }
  const { title, category, tag: _tag, ...rest } = data;
  return { section, title, topic: category, ...rest };
}
