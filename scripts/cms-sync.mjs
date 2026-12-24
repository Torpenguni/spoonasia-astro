#!/usr/bin/env node
// Puts articles published at /admin into its section's folder. Run by .github/workflows/cms-publish.yml:
//   node scripts/cms-sync.mjs fetch    collect queued articles, check them, write the files + pictures
//   (the workflow then builds the whole site, and commits and pushes only if the build passes)
//   node scripts/cms-sync.mjs report ok|failed ["reason"]
// One bad article is sent back to its editor and does not hold up the others.
import { readFile, writeFile, mkdir, appendFile } from 'node:fs/promises';
import { existsSync, readdirSync } from 'node:fs';
import { isDeepStrictEqual } from 'node:util';
import { parsePost, stringifyPost, hashOf } from '../src/lib/post-file.mjs';
import { SECTIONS, schemaOf, toFile, fromFile } from '../src/lib/post-schema.mjs';

const SUPABASE = 'https://pqxbieixljqfqjhycmxw.supabase.co';
const MEDIA = `${SUPABASE}/storage/v1/object/public/spoon-cms-media/`;
const STATE = process.env.CMS_STATE ?? '/tmp/cms-results.json';

async function call(action, extra = {}) {
  // GitHub signs a short-lived token that says which repository and workflow is asking.
  const { ACTIONS_ID_TOKEN_REQUEST_URL: url, ACTIONS_ID_TOKEN_REQUEST_TOKEN: key } = process.env;
  const t = await fetch(`${url}&audience=spoonasia-cms`, { headers: { authorization: `Bearer ${key}` } });
  if (!t.ok) throw new Error(`GitHub token ${t.status}`);
  const r = await fetch(`${SUPABASE}/functions/v1/spoon-cms`, {
    method: 'POST', headers: { 'content-type': 'application/json', authorization: `Bearer ${(await t.json()).value}` }, body: JSON.stringify({ action, ...extra }),
  });
  if (!r.ok) throw new Error(`cms ${action} ${r.status} ${await r.text()}`);
  return r.json();
}
const output = (k, v) => process.env.GITHUB_OUTPUT && appendFile(process.env.GITHUB_OUTPUT, `${k}=${v}\n`);

const TYPES = { webp: (b) => b.subarray(0, 4).toString() === 'RIFF' && b.subarray(8, 12).toString() === 'WEBP', jpg: (b) => b[0] === 0xff && b[1] === 0xd8, png: (b) => b.readUInt32BE(0) === 0x89504e47 };

/** Pictures were uploaded to temporary storage: copy them into the site and point the article at the copies. */
async function localImages(text) {
  const found = new Map();
  for (const [url, file] of text.matchAll(new RegExp(`${MEDIA.replace(/[.?]/g, '\\$&')}([\\w./-]+)`, 'g'))) found.set(url, file);
  // Longest first, so one address that starts with another is not cut short.
  for (const [url, file] of [...found].sort((a, b) => b[0].length - a[0].length)) {
    const m = file.match(/^(\d{4}-\d\d)\/([a-z0-9-]{8,80})\.(webp|jpg|png)$/);
    if (!m) throw new Error(`ที่อยู่รูปไม่ถูกต้อง: ${file}`);
    const path = `/images/articles/${file}`;
    if (!existsSync(`public${path}`)) {
      const r = await fetch(url);
      if (!r.ok) throw new Error(`โหลดรูปไม่ได้: ${file}`);
      const bytes = Buffer.from(await r.arrayBuffer());
      if (bytes.length > 4_200_000 || !TYPES[m[3]](bytes)) throw new Error(`ไฟล์รูปไม่ถูกต้อง: ${file}`);
      await mkdir(`public/images/articles/${m[1]}`, { recursive: true });
      await writeFile(`public${path}`, bytes);
    }
    text = text.replaceAll(url, path);
  }
  return text;
}

export async function apply(post) {
  const { section } = post.data;
  if (!Object.hasOwn(SECTIONS, section)) throw new Error('ไม่รู้จักหมวดนี้');
  if (!/^[a-z0-9][a-z0-9-]*$/.test(post.slug)) throw new Error('ที่อยู่บทความใช้ไม่ได้');
  const file = `${SECTIONS[section].dir}/${post.slug}.md`;
  if (Object.entries(SECTIONS).some(([k, s]) => k !== section && existsSync(`${s.dir}/${post.slug}.md`))) throw new Error('มีบทความใช้ที่อยู่นี้แล้วในอีกหมวด');
  const now = existsSync(file) ? await readFile(file, 'utf8') : null;
  // The language is part of the address: changing it would break the links to a live article.
  if (now !== null && (parsePost(now).data.lang ?? 'en') !== (post.data.lang ?? 'en')) throw new Error('บทความขึ้นเว็บแล้ว เปลี่ยนภาษาไม่ได้');
  const nowHash = now === null ? null : hashOf(now);
  // The file changed on the site since this editor opened it (someone else, or a change made in code).
  if (nowHash !== (post.base_hash ?? null)) throw new Error(now === null ? 'บทความนี้ถูกลบออกจากเว็บไปแล้ว' : 'conflict');

  const { data, body } = JSON.parse(await localImages(JSON.stringify({ data: post.data, body: post.body })));
  const front = toFile(data), schema = schemaOf(section);
  const text = stringifyPost(front, body);
  const check = schema.safeParse(parsePost(text).data);
  if (!check.success) throw new Error(check.error.issues.slice(0, 3).map((i) => `${i.path.join('.')}: ${i.message}`).join(' / '));
  if (!isDeepStrictEqual(check.data, schema.parse(front))) throw new Error('ข้อมูลบทความอ่านกลับไม่ตรง');
  await writeFile(file, text);
  const old = now === null ? null : parsePost(now);
  return { hash: hashOf(text), before: old ? { hash: nowHash, data: fromFile(section, old.data), body: old.body } : undefined, after: { data, body } };
}

const [cmd, arg, reason] = process.argv.slice(2);
if (cmd === 'fetch') {
  const { posts } = await call('queue');
  const results = [];
  for (const p of posts) {
    try {
      results.push({ id: p.id, version: p.version, slug: p.slug, who: p.updated_by_name, ok: true, ...(await apply(p)) });
      console.log(`✓ ${p.slug} (${p.updated_by_name})`);
    } catch (e) {
      results.push({ id: p.id, version: p.version, slug: p.slug, ok: false, error: e.message });
      console.log(`✗ ${p.slug}: ${e.message}`);
    }
  }
  await writeFile(STATE, JSON.stringify(results));
  await output('write', results.some((r) => r.ok));
  await output('any', results.length > 0);
} else if (cmd === 'report') {
  let results = JSON.parse(await readFile(STATE, 'utf8'));
  if (arg !== 'ok') results = results.map((r) => (r.ok ? { ...r, ok: false, error: reason || 'สร้างเว็บไม่ผ่าน บทความยังไม่ขึ้น' } : r));
  if (results.length) await call('done', { results });
}
