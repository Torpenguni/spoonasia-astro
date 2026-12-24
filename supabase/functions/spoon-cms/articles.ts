// Articles: save, publish, discard, old versions.
import { db, member, adminOnly, Stop, str, ok, log, REPO, WORKFLOW, type Action, type Member, type Row } from './core.ts';

// Keep in step with SECTIONS in src/lib/post-schema.mjs.
const TOPICS: Record<string, string[]> = {
  news: ['Market outlook', 'Retail property', 'Brand entry', 'Operators', 'Suppliers', 'M&A', 'Events'],
  analysis: ['market-entry', 'neighborhood-alpha', 'markets', 'operators', 'unit-economics', 'supplier-intel', 'investment'],
};
// Addresses already used by pages under /market-watch and /analysis.
const RESERVED = [...TOPICS.analysis, 'manufacturing', 'founder-stories', 'deals', 'torpenguin', 'daily', 'weekly', 'index', 'admin'];
const UNSAFE = /<\s*(script|style|object|embed|form|base|meta|link)\b|<[^>]*\son\w+\s*=|(?:href|src)\s*=\s*["']?\s*(?:javascript|data|vbscript):/i;

/** A draft may still lack its topic; it is needed to publish. */
function article(b: Row, publish: boolean) {
  const slug = str(b.slug, 100);
  if (!/^[a-z0-9][a-z0-9-]*$/.test(slug) || RESERVED.includes(slug)) throw new Stop('bad_slug');
  const data = b.data, body = String(b.body ?? '');
  if (!data || typeof data !== 'object' || Array.isArray(data) || !str(data.title, 500)) throw new Stop('no_title');
  if (!Object.hasOwn(TOPICS, String(data.section))) throw new Stop('no_section');
  if ((publish || data.topic) && !TOPICS[data.section].includes(data.topic)) throw new Stop('no_topic');
  if (JSON.stringify(data).length > 200_000 || body.length > 600_000) throw new Stop('too_long');
  if (UNSAFE.test(body)) throw new Stop('unsafe_html');
  return { slug, data, body };
}

// One row per article. `version` is the one the editor opened; if it moved on, someone else saved first.
async function save(m: Member, b: Row, extra: Row = {}) {
  const a = article(b, extra.status === 'queued');
  const now = new Date().toISOString();
  const row = { ...a, status: 'draft', publish_at: null, error: null, updated_by: m.user_id, updated_by_name: m.name, updated_at: now, ...extra };
  if (b.id) {
    const old = ok(await db.from('spoon_cms_posts').select('*').eq('id', b.id).maybeSingle()) as Row | null;
    if (!old) throw new Stop('gone', 409);
    if (old.version !== b.version) throw new Stop('changed', 409);
    if ((old.slug !== a.slug || old.data.section !== a.data.section) && (old.base_hash || old.live_hash)) throw new Stop('slug_locked');
    const patch: Row = { ...row, version: old.version + 1 };
    if ('base_hash' in b) patch.base_hash = b.base_hash || null;
    const { data, error } = await db.from('spoon_cms_posts').update(patch).eq('id', b.id).eq('version', old.version).select().maybeSingle();
    if (error?.code === '23505') throw new Stop('slug_taken', 409);
    if (error) throw error;
    if (!data) throw new Stop('changed', 409);
    return data;
  }
  const { data, error } = await db.from('spoon_cms_posts').insert({ ...row, base_hash: b.base_hash || null, created_by_name: m.name }).select().single();
  if (error?.code === '23505') throw new Stop(b.base_hash ? 'changed' : 'slug_taken', 409);
  if (error) throw error;
  return data;
}

// Secret GH_DISPATCH_TOKEN: the fine-grained GitHub token Torpenguin's back office uses, Actions: read and write.
// It must list this repository too; or set SPOON_GH_DISPATCH_TOKEN to use a token of its own.
// Without it, articles wait for the workflow's own timer, which GitHub can run hours late.
const TOKEN = () => Deno.env.get('SPOON_GH_DISPATCH_TOKEN') ?? Deno.env.get('GH_DISPATCH_TOKEN');
async function startWorkflow() {
  const token = TOKEN();
  if (!token) return false;
  const r = await fetch(`https://api.github.com/repos/${REPO}/actions/workflows/${WORKFLOW}/dispatches`, {
    method: 'POST', headers: { authorization: `Bearer ${token}`, accept: 'application/vnd.github+json', 'user-agent': 'spoonasia-cms' }, body: JSON.stringify({ ref: 'main' }),
  }).catch(() => null);
  if (!r?.ok) console.error('dispatch', r?.status);
  await log('system', r?.ok ? 'dispatch' : 'dispatch failed', String(r?.status ?? 'no answer'));
  return !!r?.ok;
}

/** Can articles go live at once? Asks GitHub, so an expired token is noticed before someone publishes. */
async function publishHealth() {
  const token = TOKEN();
  if (!token) return 'missing';
  const r = await fetch(`https://api.github.com/repos/${REPO}/actions/workflows/${WORKFLOW}`, { headers: { authorization: `Bearer ${token}`, accept: 'application/vnd.github+json', 'user-agent': 'spoonasia-cms' } }).catch(() => null);
  return r?.ok ? 'ok' : r && [401, 403, 404].includes(r.status) ? 'refused' : 'unknown';
}

export const articles: Record<string, Action> = {
  async health(req) { adminOnly(await member(req)); return { publish: await publishHealth(), mail: !!Deno.env.get('RESEND_API_KEY') }; },

  // Called every 5 minutes by the database (supabase/migrations/20261224_spoon_cms.sql). Anyone may call it:
  // it only starts the workflow, only when something is due, and at most once every 4 minutes.
  async tick() {
    const now = new Date();
    const due = ok(await db.from('spoon_cms_posts').select('id').eq('status', 'queued').lte('publish_at', now.toISOString()).limit(1)) as Row[];
    if (!due.length) return { started: false };
    const recent = ok(await db.from('spoon_cms_log').select('id').in('action', ['dispatch', 'dispatch failed']).gt('at', new Date(+now - 240e3).toISOString()).limit(1)) as Row[];
    return { started: recent.length ? false : await startWorkflow() };
  },

  async save(req, b) { const m = await member(req); return { post: await save(m, b) }; },

  async publish(req, b) {
    const m = await member(req);
    const at = b.publish_at ? new Date(b.publish_at) : new Date();
    if (isNaN(+at)) throw new Stop('bad_date');
    // Taking a live article off the site breaks its links, so that needs an admin.
    if (b.data?.draft === true) adminOnly(m);
    const post = await save(m, b, { status: 'queued', publish_at: at.toISOString() });
    await log(m.name, b.data?.draft === true ? 'unpublish' : 'publish', post.slug);
    const now = +at <= Date.now() + 60_000 ? await startWorkflow() : false;
    return { post, instant: now };
  },

  async discard(req, b) {
    const m = await member(req);
    const r = ok(await db.from('spoon_cms_posts').delete().eq('id', b.id).eq('version', b.version).in('status', ['draft', 'failed']).select('slug')) as Row[];
    if (!r.length) throw new Stop('changed', 409);
    await log(m.name, 'discard', r[0].slug);
    return {};
  },
};
