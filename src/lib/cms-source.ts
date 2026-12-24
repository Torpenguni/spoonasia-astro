// Article files as they are in this build, for the back office (/admin).
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parsePost, hashOf } from './post-file.mjs';
import { SECTIONS, fromFile, urlOf } from './post-schema.mjs';

export interface SourcePost { slug: string; key: string; hash: string; url: string; data: Record<string, any>; body: string }

let cache: SourcePost[] | undefined;
export function sourcePosts(): SourcePost[] {
  if (cache && import.meta.env.PROD) return cache;
  cache = Object.entries(SECTIONS).flatMap(([section, s]) => readdirSync(s.dir).filter((f) => f.endsWith('.md')).map((f) => {
    const text = readFileSync(join(s.dir, f), 'utf8');
    const slug = f.slice(0, -3);
    const { data, body } = parsePost(text);
    return { slug, key: slug, hash: hashOf(text), url: urlOf(section, slug, data.lang), data: fromFile(section, data), body };
  }));
  // The back office finds an article by its address alone, so one address may not be used in both sections.
  const twice = cache.map((p) => p.slug).filter((s, i, all) => all.indexOf(s) !== i);
  if (twice.length) throw new Error(`Same file name in two sections: ${twice.join(', ')}`);
  return cache;
}
