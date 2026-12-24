// Newsletter sign-ups, shortlist requests and enquiries sent from the SpoonAsia site. Personal data: admins only, and every look is logged.
import { db, member, adminOnly, ok, log, type Action, type Row } from './core.ts';

async function leads(kind: 'newsletter' | 'enquiry', columns: string) {
  const out: Row[] = [];
  for (let last = 0; out.length < 50_000;) {
    let q = db.from('site_leads').select(columns).eq('site', 'spoonasia').gt('id', last);
    q = kind === 'newsletter' ? q.eq('kind', 'newsletter') : q.neq('kind', 'newsletter');
    const page = ok(await q.order('id').limit(1000)) as unknown as Row[];
    out.push(...page);
    if (page.length < 1000) break;
    last = page[page.length - 1].id;
  }
  return out.reverse().map(({ id: _id, ...rest }) => rest);
}

export const people: Record<string, Action> = {
  async people(req) {
    const m = await member(req); adminOnly(m);
    const [subscribers, enquiries] = await Promise.all([
      leads('newsletter', 'id,created_at,email,country,page'),
      leads('enquiry', 'id,created_at,kind,name,email,company,country,role,location,message,page'),
    ]);
    await log(m.name, 'people list', `${subscribers.length} + ${enquiries.length}`);
    return { subscribers, enquiries };
  },
};
