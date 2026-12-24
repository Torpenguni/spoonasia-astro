// "ดูตัวอย่าง": the article roughly as readers will see it, on a phone or a computer, before it goes live.
import { SECTIONS, topicLabel } from '../lib/post-schema.mjs';
import { h } from './ui';

const esc = (s: unknown) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

export function preview({ data, body }: { data: Record<string, any>; body: string }) {
  const cat = [(SECTIONS as any)[data.section]?.label, topicLabel(data.section, data.topic)].filter(Boolean).join(' · ');
  const date = new Date(`${(data.date || new Date().toLocaleString('sv-SE', { timeZone: 'Asia/Bangkok' })).slice(0, 10)}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
  const styles = [...document.querySelectorAll('link[rel=stylesheet],style')].map((e) => e.outerHTML).join('');
  const sources = (data.sources ?? []) as { label: string; url: string }[];
  // A frame of its own, cut off from the back office: the phone layout is real, and nothing in the text can reach the login.
  const page = `<!doctype html><html lang="${esc(data.lang ?? 'en')}"><head><meta charset="utf-8"><base href="${location.origin}/" target="_blank"><meta name="viewport" content="width=device-width">${styles}</head><body><article class="pre">
<p class="pre-cat">${esc(cat)}</p><h1>${esc(data.title || 'ยังไม่มีหัวข้อ')}</h1>${data.dek ? `<p class="pre-lead">${esc(data.dek)}</p>` : ''}<p class="pre-date">${esc(date)}</p>
${data.image ? `<img class="pre-cover" src="${esc(data.image)}" alt="">` : ''}${data.imageCredit ? `<p class="pre-date">Photo: ${esc(data.imageCredit)}</p>` : ''}${data.points?.length ? `<ul class="pre-points">${data.points.map((x: string) => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
<div class="prose">${body}</div>${(data.faq ?? []).map((f: any) => `<h4>${esc(f.q)}</h4><p>${esc(f.a)}</p>`).join('')}${sources.length ? `<h4>Sources</h4><ul>${sources.map((s) => `<li>${esc(s.label)}</li>`).join('')}</ul>` : ''}</article></body></html>`;
  const frame = h<HTMLIFrameElement>('iframe', { title: 'ตัวอย่างบทความ', sandbox: 'allow-popups' });
  frame.srcdoc = page;
  const stage = h('div.pre-stage.phone', {}, frame);
  const sizes = [['phone', 'มือถือ'], ['wide', 'คอม']].map(([k, l]) => h('button', { type: 'button', 'aria-pressed': String(k === 'phone'), onclick: (e: Event) => { stage.className = `pre-stage ${k}`; sizes.forEach((s) => s.setAttribute('aria-pressed', String(s === e.currentTarget))); } }, l));
  const d = h<HTMLDialogElement>('dialog.pre-dialog', { onclose: () => d.remove(), 'aria-label': 'ตัวอย่างบทความ' },
    h('div.pre-head', {}, h('div.tabs', {}, sizes), h('small', {}, 'ใกล้เคียงหน้าจริง ยังไม่ขึ้นเว็บ'), h('button.plain', { type: 'button', onclick: () => d.close() }, 'ปิด')), stage);
  document.body.append(d);
  d.showModal();
}
