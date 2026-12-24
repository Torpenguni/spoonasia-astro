#!/usr/bin/env node
// Tells Bing and Naver (through IndexNow) that an article changed, so they look within hours instead of days.
// Runs after publishing from /admin, in .github/workflows/cms-publish.yml. Google does not take part; it reads the sitemap.
// Does nothing until the repository variable SITE_URL holds the real domain, which is set at launch (docs/seo.md).
import { readFile } from 'node:fs/promises';

const SITE = (process.env.SITE_URL ?? '').replace(/\/$/, '');
const KEY = '40869da546e3115325e54eb4cc5aa50e'; // public by design: the same text sits at /${KEY}.txt
if (!SITE || SITE.includes('.railway.app')) { console.log('Not launched yet: nothing sent.'); process.exit(0); }

const sent = JSON.parse(await readFile(process.env.CMS_STATE ?? '/tmp/cms-results.json', 'utf8')).filter((r) => r.ok);
const urls = new Set();
// Wait until Railway serves the new version, or the engines would fetch the old page.
for (let i = 0; i < 24 && urls.size < sent.length; i++) {
  const live = await fetch(`${SITE}/admin/posts.json?t=${Date.now()}`).then((r) => r.json()).catch(() => []);
  for (const s of sent) { const p = live.find((x) => x.slug === s.slug && x.hash === s.hash); if (p) urls.add(SITE + p.url); }
  if (urls.size < sent.length) await new Promise((r) => setTimeout(r, 15_000));
}
if (!urls.size) { console.log('New version not live in time: nothing sent.'); process.exit(0); }
const r = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST', headers: { 'content-type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: new URL(SITE).host, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList: [...urls] }),
});
console.log('IndexNow', r.status, [...urls].join(' '));
