// Shared reading of the Locations data for the static pages (hub, zone pages,
// project pages, llms.txt). The interactive map keeps its own client copy of
// the label tables; keep the two in step when a label changes.
import PROJ_RAW from '../data/locations/projects.json';
import GEO from '../data/locations/geo.json';
import PROFILES_RAW from '../data/locations/profiles.json';
import OWNER_RAW from '../data/locations/owner-photos.json';

export type Project = (typeof PROJ_RAW)[number];
export type Profile = {
  about: string;
  known_for?: string[];
  suits?: string[];
  think_twice?: string[];
  sources?: { title: string; url: string }[];
  checked?: string;
};
export type Zone = {
  key: string;
  slug: string;
  name: string;
  ring: RingKey;
  rent: { area: string; thb: number } | null;
  lp: number[];
};
export type RingKey = 'cbd' | 'fringe' | 'suburban' | 'vicinity';
export type Photo = { src: string; thumb: string; credit: string; creditHref?: string; license?: string; licenseHref?: string; official: boolean; caption?: string };

export const PROJECTS: Project[] = [...PROJ_RAW].sort((a, b) => a.name.localeCompare(b.name));
const PROFILES = PROFILES_RAW as Record<string, Profile>;
const OWNER = OWNER_RAW as Record<string, any>;

export const RINGS: Record<RingKey, { name: string; where: string; blurb: string }> = {
  cbd: { name: 'CBD', where: 'Siam–Ratchaprasong, Silom–Sathorn, lower Sukhumvit', blurb: 'the prime office and retail core, where flagship rents and tourist traffic are highest' },
  fringe: { name: 'City fringe', where: 'Rama 9–Ratchada, Ari–Phahon Yothin, upper Sukhumvit, riverside, old town', blurb: 'the ring around the CBD, mixing new office districts, dense residential catchments and destination malls' },
  suburban: { name: 'Suburban Bangkok', where: 'East, north, west and south-west Bangkok', blurb: 'large residential catchments served mainly by regional malls and family dining' },
  vicinity: { name: 'Vicinity (BMR)', where: 'Nonthaburi, Pathum Thani, Samut Prakan, Samut Sakhon, Nakhon Pathom', blurb: 'the provinces of the Bangkok Metropolitan Region, where regional malls anchor fast-growing suburbs' },
};
export const RING_ORDER: RingKey[] = ['cbd', 'fringe', 'suburban', 'vicinity'];

export const GROUPS: Record<string, string> = {
  central: 'Central Pattana / Central Group', themall: 'The Mall Group', siampiwat: 'Siam Piwat', tcc: 'TCC / Frasers / Golden Land',
  mqdc: 'MQDC', lhmall: 'LH Mall (Terminal 21)', siamfuture: 'Siam Future', other: 'Independent / other',
};
export const TYPES: Record<string, { name: string; plural: string }> = {
  mall: { name: 'Regional mall', plural: 'regional malls' },
  department: { name: 'Department store', plural: 'department stores' },
  community: { name: 'Lifestyle / community mall', plural: 'lifestyle or community malls' },
  mixeduse: { name: 'Mixed-use', plural: 'mixed-use projects' },
  office: { name: 'Office podium', plural: 'office podiums' },
};
export const SEGS: Record<string, string> = { tourist: 'Tourists', premium: 'Expats & premium Thai', office: 'Office workers', family: 'Thai families', student: 'Students', young: 'Young adults', mass: 'Mass market' };
export const TAGS: Record<string, string> = { supermarket: 'Supermarket', cinema: 'Cinema', foodcourt: 'Food court', '24h': '24 hours', tourist: 'Tourist draw', luxury: 'Luxury' };
export const STATUS: Record<string, string> = { open: 'Open', upcoming: 'Upcoming', phased: 'Phased opening', verify: 'To confirm' };
export const LINK: Record<string, string> = { direct: 'direct link', walk: 'walkable', none: 'no direct link' };
const PROVINCE: Record<string, string> = { nbi: 'Nonthaburi', pth: 'Pathum Thani', spk: 'Samut Prakan', skn: 'Samut Sakhon', npt: 'Nakhon Pathom' };

// Rent benchmarks are CBRE's zone-level averages, never a quote for a unit.
export const RENT_SOURCE = { label: 'CBRE, Q1 2026', href: 'https://www.cbre.com/press-releases/cbre-forecasts-year-of-repositioning-for-thai-retail' };

export const slugify = (s: string) =>
  s.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

export const ZONES: Zone[] = Object.entries(GEO.zones as Record<string, any>).map(([key, z]) => ({
  key, slug: slugify(z.name), name: z.name, ring: z.ring as RingKey, rent: z.rent ?? null, lp: z.lp,
}));
export const zoneByKey = (k: string) => ZONES.find((z) => z.key === k)!;
export const zoneUrl = (k: string) => `/locations/zones/${zoneByKey(k).slug}/`;
export const projectUrl = (p: Pick<Project, 'slug'>) => `/locations/${p.slug}/`;
export const provinceOf = (zoneKey: string) => PROVINCE[zoneKey] ?? 'Bangkok';
export const profileOf = (p: Project) => PROFILES[p.slug] as Profile | undefined;
export const projectsIn = (zoneKey: string) => PROJECTS.filter((p) => p.zone === zoneKey);
export const fmt = (n: number) => n.toLocaleString('en-US');

/** "a, b and c" */
export const listJoin = (xs: string[]) => (xs.length <= 1 ? xs.join('') : `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`);

export function countBy<T>(xs: T[], key: (x: T) => string | string[]) {
  const m = new Map<string, number>();
  for (const x of xs) for (const k of ([] as string[]).concat(key(x))) m.set(k, (m.get(k) || 0) + 1);
  return [...m.entries()].sort((a, b) => b[1] - a[1]);
}

/** Owner photos first (agreed with the landlord), then openly licensed ones. */
export function photosOf(p: Project): Photo[] {
  const out: Photo[] = [];
  const o = OWNER[p.slug];
  if (o && Array.isArray(o.photos)) {
    for (const f of o.photos) {
      const url = f.url || `/images/locations/projects/${p.slug}/${f.file}`;
      out.push({ src: url, thumb: url, credit: f.owner || o.owner, creditHref: o.page, official: true, caption: f.caption });
    }
  }
  const ph = (p as any).photos;
  if (ph?.cover) {
    for (const x of [ph.cover, ...(ph.album || [])]) {
      out.push({ src: x.src, thumb: x.thumb, credit: x.author, creditHref: x.page, license: x.license, licenseHref: x.licenseUrl, official: false });
    }
  }
  return out;
}

const toRad = (d: number) => (d * Math.PI) / 180;
export function distanceKm(a: { lat: number; lng: number }, b: { lat: number; lng: number }) {
  const dLat = toRad(b.lat - a.lat), dLng = toRad(b.lng - a.lng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * 6371 * Math.asin(Math.sqrt(h));
}
export function nearest(p: Project, n: number, maxKm = 6) {
  return PROJECTS.filter((o) => o.id !== p.id && o.zone !== p.zone)
    .map((o) => ({ p: o, km: distanceKm(p, o) }))
    .filter((x) => x.km <= maxKm)
    .sort((a, b) => a.km - b.km)
    .slice(0, n);
}

// ── Editorial notes. Zone dossiers and the signals that re-price a corridor. ──
// Photo licensing for dossier images lives in public/images/locations/CREDITS.md.
export const DOSSIERS = [
  { zone: 'suk1', tag: 'Premium CBD', img: 'sukhumvit', name: 'Sukhumvit — Asoke / Thonglor / Ekkamai', note: 'The densest mix of premium malls, community malls and foreign-chain flagships in the city. High spend, heavy competition. Benchmark rent against the CBD average, then expect the best units to price above it.', credit: 'Max221B · CC BY-SA 4.0', creditHref: 'https://commons.wikimedia.org/wiki/File:Bangkok_from_sukhumvit.jpg' },
  { zone: 'north1', tag: 'Creator corridor', img: 'ari', name: 'Ari', note: 'Residential neighbourhood on the BTS with a strong independent café and restaurant scene. Building rules keep high-rises out of the smaller sois, which caps new supply — good for independents, tight for anyone needing a large unit.', credit: 'Phoebus 28 · CC0', creditHref: 'https://commons.wikimedia.org/wiki/File:Ari_Samphan_Noodles_Stall.jpg' },
  { zone: 'suk2', tag: 'Frontier', img: 'phra-khanong', name: 'Phra Khanong', note: 'The next stretch of Sukhumvit after Ekkamai: a younger, more independent F&B scene than Thonglor, with new supply arriving to the south at Cloud 11 (opened July 2026). Entry costs are lower; so is the brand halo.', credit: 'Suikotei · CC BY-SA 4.0', creditHref: 'https://commons.wikimedia.org/wiki/File:Phra_Khanong_Station.jpg' },
  { zone: 'old', tag: 'Heritage', img: 'charoenkrung', name: 'Charoenkrung / Talad Noi', note: 'Heritage-led and slow to build. Suits independent concepts with a story that fit shophouse stock; mall-style chain formats rarely do.', credit: 'Phoebus 28 · CC BY-SA 4.0', creditHref: 'https://commons.wikimedia.org/wiki/File:Talat_Noi_Street_Art.jpg' },
  { zone: 'rama9', tag: 'Local-tier', img: 'ratchada', name: 'Ratchada / Huai Khwang', note: 'Carried by night markets and late-night trade — The Street Ratchada runs 24 hours — with the Rama 9 office cluster next door. Resilient for value concepts; lower price ceiling.', credit: 'aotaro · CC BY 2.0', creditHref: 'https://commons.wikimedia.org/wiki/File:Train_Night_Market_Ratchada_(34144230042).jpg' },
];

export const SIGNALS = [
  { tag: 'Transit', zones: ['east1', 'east2'], name: 'MRT Orange Line east — trial runs from December 2027', note: 'Thailand Cultural Centre to Min Buri. Civil works are complete; MRTA targets free trial service in December 2027 and full service in early 2028. The west section through Pratunam is targeted for 2030. The biggest pending re-pricing for Ramkhamhaeng and Bang Kapi, corridors still priced local-tier.', src: 'https://www.nationthailand.com/business/economy/40071255' },
  { tag: 'Transit', zones: ['north1', 'spk', 'east2', 'nbi'], name: 'Pink & Yellow monorails — watch the nodes', note: 'Both lines opened in 2023. For F&B, the interchange stations (Lat Phrao, Samrong, Min Buri) matter more than mid-line stops: node-adjacency beats line-adjacency.' },
  { tag: 'Corridor', zones: ['silom', 'siam'], name: 'Rama IV — from pass-through to destination', note: 'One Bangkok, Dusit Central Park and Samyan Mitrtown now anchor a continuous spine. Weekday office trade is the base; the open question for operators is whether weekend trade follows.' },
  { tag: 'Rail hub', zones: ['north1'], name: 'Krung Thep Aphiwat (Bang Sue) — patience capital', note: 'Thailand’s largest station. The land around it is still a long-term development story, so early F&B entry here is a bet on timing.' },
  { tag: 'Zoning', zones: ['north1'], name: 'Low-rise rules — the quiet moat', note: 'Where building rules keep high-rises out, as in Ari’s smaller sois, supply cannot flood in behind a rent run. That is one of the more durable protections a lease can sit behind.' },
] as { tag: string; zones: string[]; name: string; note: string; src?: string }[];

/** A zone page is worth indexing when it has enough projects or an editorial read of its own. */
export const zoneIndexable = (k: string) => projectsIn(k).length >= 3 || DOSSIERS.some((d) => d.zone === k) || SIGNALS.some((s) => s.zones.includes(k));

/** Plain-language summary of a zone, built only from the data on file. */
export function zoneSummary(k: string) {
  const z = zoneByKey(k);
  const ps = projectsIn(k);
  const open = ps.filter((p) => p.status === 'open');
  const types = countBy(ps, (p) => p.type).map(([t, n]) => `${n} ${n === 1 ? TYPES[t].name.toLowerCase() : TYPES[t].plural}`);
  const landlords = countBy(ps, (p) => p.group).filter(([g]) => g !== 'other').slice(0, 3).map(([g]) => GROUPS[g]);
  const rail = ps.filter((p) => p.link === 'direct').length;
  const parts = [
    `${z.name} is a ${RINGS[z.ring].name === 'CBD' ? 'CBD' : RINGS[z.ring].name.toLowerCase()} retail zone in ${provinceOf(k) === 'Bangkok' ? 'Bangkok' : `${provinceOf(k)}, in the Bangkok Metropolitan Region`}.`,
    `SpoonAsia maps ${ps.length} retail ${ps.length === 1 ? 'project' : 'projects'} here (${listJoin(types)})${open.length < ps.length ? `, ${open.length} of them open today` : ''}.`,
    landlords.length ? `The main landlords are ${listJoin(landlords)}.` : 'The projects here are run by independent landlords.',
    rail ? `${rail} ${rail === 1 ? 'project has' : 'projects have'} a direct rail link.` : '',
    z.rent ? `CBRE’s average mall rent for the ${z.rent.area === 'CBD' ? 'CBD' : z.rent.area.toLowerCase()} was ฿${fmt(z.rent.thb)} per sqm per month in Q1 2026.` : 'CBRE publishes no average rent benchmark for this zone.',
  ];
  return parts.filter(Boolean).join(' ');
}
