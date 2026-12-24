// What is actually published, read straight from the Markdown frontmatter.
// The menu, the noindex rule and the sitemap all ask this file, so a section
// comes back on its own as soon as an editor switches one entry's Draft off.
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

function live(collection) {
  const dir = join(process.cwd(), 'src/content', collection);
  return readdirSync(dir)
    .filter((f) => /\.mdx?$/.test(f))
    .map((f) => {
      const front = readFileSync(join(dir, f), 'utf8').split(/^---\s*$/m)[1] ?? '';
      return {
        slug: f.replace(/\.mdx?$/, ''),
        draft: /^draft:\s*true\s*$/m.test(front),
        sample: /^sample:\s*true\s*$/m.test(front),
        tag: front.match(/^tag:\s*["']?([^"'\n]+)/m)?.[1]?.trim() ?? '',
        category: front.match(/^category:\s*["']?([\w-]+)/m)?.[1] ?? '',
      };
    })
    .filter((e) => !e.draft);
}

const articles = live('articles');
const news = live('market-watch');
const videos = live('videos');

export const has = {
  articles: articles.length > 0,
  news: news.length > 0,
  videos: videos.length > 0,
  deals: news.some((n) => n.tag === 'M&A'),
};

// Announced but not built yet. Take a path out of this list when it ships.
const UNBUILT = [
  // Phase 2 (decided 24 Dec 2026): suppliers and videos. The pages stay reachable by address.
  '/supplier-intel', '/videos',
  '/tools', '/data',
  '/market-watch/daily', '/market-watch/weekly', '/market-watch/deals', '/market-watch/market-entry', '/market-watch/operators',
  '/videos/operators', '/videos/walking-tours', '/videos/torpenguin', '/videos/founder-stories', '/videos/restaurant-tech',
];

/** True when a page has nothing to read yet: keep it out of menus and search. */
export function isPaused(pathname) {
  const p = pathname.replace(/\/+$/, '') || '/';
  if (UNBUILT.includes(p)) return true;
  if (p === '/deals') return !has.deals;
  if (p === '/market-watch') return !has.news;
  if (p === '/videos') return !has.videos;
  if (p === '/analysis') return !has.articles;
  const m = p.match(/^\/analysis\/([\w-]+)$/);
  if (m) return !articles.some((a) => a.slug === m[1] || a.category === m[1]);
  return false;
}

/** True when search engines should skip a page: nothing there yet, or only test content. */
export function isHidden(pathname) {
  if (isPaused(pathname)) return true;
  const p = pathname.replace(/\/+$/, '') || '/';
  const onlySamples = (list) => list.length > 0 && list.every((e) => e.sample);
  if (p === '/analysis') return onlySamples(articles);
  if (p === '/market-watch') return onlySamples(news);
  if (p === '/videos') return onlySamples(videos);
  if (p === '/deals') return onlySamples(news.filter((n) => n.tag === 'M&A'));
  const m = p.match(/^\/(analysis|market-watch|videos)\/([\w-]+)$/);
  if (!m) return false;
  const list = { analysis: articles, 'market-watch': news, videos }[m[1]];
  const entry = list.find((e) => e.slug === m[2]);
  return entry ? entry.sample : m[1] === 'analysis' && onlySamples(list.filter((e) => e.category === m[2]));
}

/** The site has not launched while it still lives on its Railway address. Setting SITE_URL to the real domain launches it. */
export const isPrelaunch = (site) => !!site && new URL(site).hostname.endsWith('.railway.app');
