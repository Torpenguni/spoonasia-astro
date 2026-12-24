import { defineCollection, z } from 'astro:content';
import { articleSchema, newsSchema } from '../lib/post-schema.mjs'; // shared with the back office

const articles = defineCollection({ type: 'content', schema: articleSchema });
const marketWatch = defineCollection({ type: 'content', schema: newsSchema });

const videos = defineCollection({
  type: 'content',
  schema: z.object({
    episode: z.string(),
    title: z.string(),
    description: z.string(),
    duration: z.string(),
    views: z.string().default('0'),
    date: z.coerce.date(),
    youtubeId: z.string().default('dQw4w9WgXcQ'),
    draft: z.boolean().default(false),
    // Test content: tagged on homepage cards and kept out of search.
    sample: z.boolean().default(false),
  }),
});

export const collections = { articles, 'market-watch': marketWatch, videos };
