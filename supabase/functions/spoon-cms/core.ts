// SpoonAsia's own copy of the Torpenguin back office: same database project and logins, separate team list and articles.
// Shared by every part of the back office: database, who is asking, errors.
import { createClient } from 'npm:@supabase/supabase-js@2.47.10';

export const db = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!, { auth: { persistSession: false } });

export class Stop extends Error { constructor(public code: string, public status = 400) { super(code); } }
export type Row = Record<string, any>;
export type Member = { user_id: string; email: string; name: string; role: string; active: boolean };

export const str = (v: unknown, n: number) => String(v ?? '').trim().slice(0, n);
export const ok = <T>(r: { data: T; error: any }): T => { if (r.error) throw r.error; return r.data; };
export const hash = async (t: string) => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)))].map((b) => b.toString(16).padStart(2, '0')).join('');
export const log = async (who: string, action: string, detail = '') => { const { error } = await db.from('spoon_cms_log').insert({ who, action, detail: detail.slice(0, 300) }); if (error) console.error('log', error); };

export async function member(req: Request): Promise<Member> {
  const jwt = (req.headers.get('authorization') ?? '').replace(/^Bearer /, '');
  const { data } = await db.auth.getUser(jwt);
  if (!data?.user) throw new Stop('login', 401);
  const m = ok(await db.from('spoon_cms_members').select('*').eq('user_id', data.user.id).maybeSingle()) as Member | null;
  if (!m?.active) throw new Stop('not_member', 403);
  return m;
}
export const adminOnly = (m: Member) => { if (m.role !== 'admin') throw new Stop('admin_only', 403); };

export type Action = (req: Request, b: Row) => Promise<unknown>;
export const EMAIL = /^[^@\s,;<>"]+@[^@\s,;<>"]+\.[^@\s,;<>"]+$/;
// Links in invitations point here. Set SPOON_SITE once the site has its own domain.
export const SITE = Deno.env.get('SPOON_SITE') ?? 'https://spoonasia-astro-production.up.railway.app';
export const REPO = 'Torpenguni/spoonasia-astro';
export const WORKFLOW = 'cms-publish.yml';
