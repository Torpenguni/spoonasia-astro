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
        lang: front.match(/^lang:\s*["']?(\w+)/m)?.[1] ?? 'en',
        date: (front.match(/^updated:\s*["']?([\dT:-]+)/m) ?? front.match(/^date:\s*["']?([\dT:-]+)/m))?.[1] ?? '',
        markets: (front.match(/^markets:\s*\n((?:\s+-.*\n?)+)/m)?.[1] ?? '').match(/[a-z][a-z-]+/g) ?? [],
      };
    })
    .filter((e) => !e.draft);
}

const every = { articles: live('articles'), news: live('market-watch') };
const inLang = (list, lang) => list.filter((e) => e.lang === lang);
const articles = inLang(every.articles, 'en');
const news = inLang(every.news, 'en');
const local = { ja: [...inLang(every.articles, 'ja'), ...inLang(every.news, 'ja')], ko: [...inLang(every.articles, 'ko'), ...inLang(every.news, 'ko')] };
const videos = live('videos');

export const has = {
  articles: articles.length > 0,
  news: news.length > 0,
  videos: videos.length > 0,
  deals: news.some((n) => n.tag === 'M&A'),
  ja: local.ja.length > 0,
  ko: local.ko.length > 0,
};

/** Countries with enough articles for a page of their own. Fewer would be a thin page that search engines ignore. */
export const MARKET_MIN = 3;
export const liveMarkets = ['singapore', 'malaysia', 'japan', 'south-korea'].filter((m) => [...articles, ...news].filter((e) => !e.sample && e.markets.includes(m)).length >= MARKET_MIN);

/** When an article page last changed, for the sitemap. Undefined for other pages. */
export function changedAt(pathname) {
  const m = pathname.match(/^\/(analysis|market-watch|ja|ko)\/([\w-]+)\/?$/);
  const e = m && { analysis: articles, 'market-watch': news, ...local }[m[1]].find((x) => x.slug === m[2]);
  return e?.date ? `${e.date.length > 10 ? e.date : `${e.date}T00:00:00`}+07:00` : undefined;
}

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
  if (p === '/ja' || p === '/ko') return onlySamples(local[p.slice(1)]);
  const m = p.match(/^\/(analysis|market-watch|videos|ja|ko)\/([\w-]+)$/);
  if (!m) return false;
  const list = { analysis: articles, 'market-watch': news, videos, ...local }[m[1]];
  const entry = list.find((e) => e.slug === m[2]);
  return entry ? entry.sample : m[1] === 'analysis' && onlySamples(list.filter((e) => e.category === m[2]));
}

/** The site has not launched while it still lives on its Railway address. Setting SITE_URL to the real domain launches it. */
export const isPrelaunch = (site) => !!site && new URL(site).hostname.endsWith('.railway.app');
