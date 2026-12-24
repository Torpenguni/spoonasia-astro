// Small builders for the schema.org nodes several pages share, so search and AI engines read one consistent site.
export interface Faq { q: string; a: string }
export const originOf = (site: URL | undefined, url: URL) => (site?.href ?? url.origin).replace(/\/$/, '');

export const breadcrumb = (o: string, trail: [name: string, path: string][]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [['SpoonAsia', '/'] as [string, string], ...trail].map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: `${o}${path}` })),
});

/** Use only for questions and answers that are also visible on the page. */
export const faqPage = (o: string, path: string, faq: Faq[], lang = 'en') => ({
  '@type': 'FAQPage',
  '@id': `${o}${path}#faq`,
  inLanguage: lang,
  mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});

/** A front that lists other pages. `items` are in the order shown; pass full schema nodes for things that are not pages, such as events. */
export const collection = (o: string, path: string, name: string, description: string, items: ({ name: string; path: string } | { node: Record<string, unknown> })[]) => ({
  '@type': 'CollectionPage',
  '@id': `${o}${path}#page`,
  url: `${o}${path}`,
  name,
  description,
  inLanguage: 'en',
  isPartOf: { '@id': `${o}/#website` },
  ...(items.length ? {
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: items.length,
      itemListElement: items.map((x, i) => ({ '@type': 'ListItem', position: i + 1, ...('node' in x ? { item: x.node } : { name: x.name, url: `${o}${x.path}` }) })),
    },
  } : {}),
});

/** Fits a text to a search description: whole sentences where possible, never cut inside a word. */
export function clip(text: string, max = 155) {
  const t = text.replace(/\s+/g, ' ').trim();
  if (t.length <= max) return t;
  const whole = (t.slice(0, max + 1).match(/^.*[.!?](?=\s)/) ?? [''])[0];
  return whole.length >= 70 ? whole : `${t.slice(0, max - 1).replace(/[\s,;:—–-]+\S*$/, '')}…`;
}
/** The first title that fits in a search result. */
export const fitTitle = (...options: string[]) => options.find((t) => t.length <= 60) ?? options[options.length - 1];
