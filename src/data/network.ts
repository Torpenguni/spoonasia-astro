// The Penguin X network, and where SpoonAsia sends each kind of reader.
// Every link between SpoonAsia and its sister sites comes from this file,
// so a domain change is one edit.
export const PENGUINX = 'https://www.penguinx.co';

/** What SpoonAsia is for. Shown under the logo, on the homepage, in the footer and in search results. */
export const TAGLINE = "Your gateway to Thailand's F&B market";
export const INTRO = 'Understand Thailand’s restaurant market before you expand, invest or look for opportunities here. From insiders with a network built over more than 10 years.';
/** The same promise at full length, for the homepage. */
export const PROMISE = [
  'SpoonAsia helps international readers understand Thailand’s restaurant market and business, whether they plan to expand here, invest or look for business opportunities.',
  'Our view comes from insiders: people who work in this business and have built a network here for more than 10 years.',
];

export const network = [
  { label: 'Penguin X', href: `${PENGUINX}/`, note: 'Business services and market entry' },
  { label: 'Torpenguin (Thai)', href: 'https://torpenguin.com/', note: 'Media for Thai restaurant owners' },
  { label: 'Restech', href: 'https://www.restechexpo.com/', note: 'Restaurant technology expo' },
  { label: 'CafCon', href: 'https://cafcon.co/', note: 'Café business conference' },
];

/** One next step per audience — the hand-off from reading to talking. */
export const nextSteps = [
  {
    who: 'Restaurant & café brands',
    head: 'Find the right location',
    body: 'Tell us your concept, size and rent range. We will suggest zones and projects worth a site visit.',
    cta: 'Request a location shortlist',
    href: '/shortlist/',
  },
  {
    who: 'Suppliers & manufacturers',
    head: 'Meet Thai restaurant owners',
    body: 'Show your product at Penguin X events and sit down with owners who buy for their own restaurants.',
    cta: 'See Exhibit & Meet',
    href: `${PENGUINX}/services/exhibit-and-meet.html`,
  },
  {
    who: 'Investors & franchisors',
    head: 'Find a Thai partner',
    body: 'Business matching with distributors, franchisees and investors through the Penguin X network.',
    cta: 'See Business Matching',
    href: `${PENGUINX}/services/partner-matching.html`,
  },
];

// Leads land in the Supabase project "torpenguin", table public.site_leads
// (supabase/migrations). The publishable key can only INSERT; it cannot read.
export const LEADS = {
  endpoint: 'https://pqxbieixljqfqjhycmxw.supabase.co/rest/v1/site_leads',
  key: 'sb_publishable_FNgnFtx4wM09JB7z6XGDHg_hTsosZPt',
  fallbackEmail: 'tor@penguinx.co',
};
