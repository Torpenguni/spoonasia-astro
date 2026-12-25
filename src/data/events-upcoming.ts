// SpoonAsia — industry event calendar
//
// industryEvents: third-party F&B events, Thai and international. A service to
// readers, so two rules apply (below). ownEvents: the Penguin X shows with
// confirmed dates; the homepage mixes them in by date and marks them as ours.
// Their full cards live in src/pages/events.astro.
//
//   1. Every entry carries a `source`. A calendar that is wrong is worse than
//      no calendar, so nothing goes in here without a URL you can check it
//      against. Verify before you add.
//   2. Dates are ISO. `end` is optional for single-day events.
//
// Past events drop off automatically at build time — see upcomingEvents().
// The site is statically built, so the list only re-filters on a deploy. The
// ticker Action commits with [skip ci], so if nothing else ships for a while,
// redeploy to clear events that have passed.

export interface IndustryEvent {
  name: string;
  start: string;          // ISO date, e.g. '2027-05-25'
  end?: string;           // ISO date for multi-day runs
  venue: string;
  city: string;
  country: string;
  organiser: string;
  category: 'Trade show' | 'Conference' | 'Seminar' | 'Expo';
  href: string;
  source: string;         // where the dates were checked
  note?: string;
  image?: string;         // a photo we have the right to use, 900px wide or more
  imageShows?: string;    // say what it shows, unless it is the event's own venue
  imageCredit?: string;
  imageCreditHref?: string;
  ours?: boolean;         // run by Penguin X; the homepage says so
}

export const industryEvents: IndustryEvent[] = [
  {
    name: 'Roadmap Meat & Poultry Edition 2026',
    start: '2026-10-16',
    venue: 'Jupiter Room 4–13, Challenger Hall, IMPACT',
    city: 'Nonthaburi',
    country: 'Thailand',
    organiser: 'Food Focus Thailand',
    category: 'Seminar',
    href: 'https://foodfocusthailand.com/events/',
    source: 'https://foodfocusthailand.com/events/',
    note: 'Single-day technical programme on meat and poultry processing.',
  },
  {
    name: 'SIAL InterFOOD Jakarta 2026',
    start: '2026-11-04',
    end: '2026-11-06',
    venue: 'JIExpo Kemayoran',
    city: 'Jakarta',
    country: 'Indonesia',
    organiser: 'SIAL Network',
    category: 'Trade show',
    href: 'https://www.sial-network.com/en/sial-exhibitions/sial-jakarta',
    source: 'https://www.sial-network.com/en/sial-exhibitions/sial-jakarta',
    note: 'Indonesia’s largest B2B food and beverage expo.',
  },
  {
    name: 'Gulfood 2027',
    start: '2027-03-15',
    end: '2027-03-19',
    venue: 'Dubai World Trade Centre',
    city: 'Dubai',
    country: 'UAE',
    organiser: 'Dubai World Trade Centre',
    category: 'Trade show',
    href: 'https://www.gulfood.com/',
    source: 'https://www.gulfood.com/',
    note: 'A large food sourcing show in Dubai. Useful if you want to export to the Gulf.',
    image: '/images/events/industry-gulfood.webp',
    imageShows: 'Gulfood 2026',
    imageCredit: 'Tatarstan.ru / CC BY 4.0',
    imageCreditHref: 'https://commons.wikimedia.org/wiki/File:Tatarstan_in_Gulfood-2026_-_28.jpg',
  },
  {
    name: 'THAIFEX – Anuga Asia 2027',
    start: '2027-05-25',
    end: '2027-05-29',
    venue: 'IMPACT Muang Thong Thani',
    city: 'Nonthaburi',
    country: 'Thailand',
    organiser: 'Koelnmesse · DITP · TCC',
    category: 'Trade show',
    href: 'https://thaifex-anuga.com/',
    source: 'https://thaifex-anuga.com/date-opening-hours/', // HOREC Asia dates: https://thaifex-horec.asia/trade-fair/about/
    note: 'The food and drink trade show to visit first if you want to meet Thai suppliers. Its hotel and restaurant show, HOREC Asia, runs earlier, on 2–5 March.',
    image: '/images/events/industry-thaifex-anuga.webp',
    imageCredit: 'กสิณธร ราชโอรส / CC BY-SA 4.0',
    imageCreditHref: 'https://commons.wikimedia.org/wiki/File:%E0%B9%80%E0%B8%A1%E0%B8%B7%E0%B8%AD%E0%B8%87%E0%B8%97%E0%B8%AD%E0%B8%87%E0%B8%98%E0%B8%B2%E0%B8%99%E0%B8%B5_%284%29.jpg',
  },
  {
    name: 'ProPak Asia 2027',
    start: '2027-06-09',
    end: '2027-06-12',
    venue: 'IMPACT Muang Thong Thani',
    city: 'Nonthaburi',
    country: 'Thailand',
    organiser: 'Informa Markets',
    category: 'Trade show',
    href: 'https://www.propakasia.com/',
    // Venue moved from BITEC for this edition — worth re-checking closer to the date.
    source: 'https://www.propakasia.com/',
    note: 'Machines for food processing and packaging. Go if you plan a central kitchen or a factory.',
    image: '/images/events/industry-propak.webp',
    imageShows: 'Bottling line',
    imageCredit: 'Petr Kadlec / CC BY-SA 3.0',
    imageCreditHref: 'https://commons.wikimedia.org/wiki/File:Staropramen_filling_line_2.jpg',
  },
  {
    name: 'Fi Asia Thailand 2027',
    start: '2027-09-01',
    end: '2027-09-03',
    venue: 'Queen Sirikit National Convention Center',
    city: 'Bangkok',
    country: 'Thailand',
    organiser: 'Informa Markets',
    category: 'Trade show',
    href: 'https://www.figlobal.com/asia-thailand/',
    source: 'https://www.figlobal.com/asia-thailand/',
    note: 'Food ingredients from many suppliers under one roof, in the centre of Bangkok.',
    image: '/images/events/industry-fi-asia.webp',
    imageCredit: 'กสิณธร ราชโอรส / CC BY-SA 4.0',
    imageCreditHref: 'https://commons.wikimedia.org/wiki/File:%E0%B8%A8%E0%B8%B9%E0%B8%99%E0%B8%A2%E0%B9%8C%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%9B%E0%B8%A3%E0%B8%B0%E0%B8%8A%E0%B8%B8%E0%B8%A1%E0%B9%81%E0%B8%AB%E0%B9%88%E0%B8%87%E0%B8%8A%E0%B8%B2%E0%B8%95%E0%B8%B4%E0%B8%AA%E0%B8%B4%E0%B8%A3%E0%B8%B4%E0%B8%81%E0%B8%B4%E0%B8%95%E0%B8%B4%E0%B9%8C_Queen_Sirikit_National_Convention_Center_%2814%29.jpg',
  },
  {
    name: 'Anuga 2027',
    start: '2027-10-09',
    end: '2027-10-13',
    venue: 'Koelnmesse',
    city: 'Cologne',
    country: 'Germany',
    organiser: 'Koelnmesse',
    category: 'Trade show',
    href: 'https://www.anuga.com/',
    source: 'https://www.anuga.com/',
    note: 'A global food trade fair, held every two years. New products often appear here before they reach Asia.',
    image: '/images/events/industry-anuga.webp',
    imageCredit: 'KölnKongress GmbH / public domain',
    imageCreditHref: 'https://commons.wikimedia.org/wiki/File:Congress-Centrum_Nord_-_Eingang_Nordhallen.jpg',
  },
];

// Dates confirmed by Penguin X, December 2026. The event sites still show the
// 2026 editions, so check them again once they move to 2027.
export const ownEvents: IndustryEvent[] = [
  {
    name: 'Cafcon 2027',
    start: '2027-04-22',
    end: '2027-04-23',
    venue: 'Hall 8, IMPACT Muang Thong Thani',
    city: 'Nonthaburi',
    country: 'Thailand',
    organiser: 'Penguin X',
    category: 'Conference',
    href: 'https://penguinx.co/events/cafcon.html',
    source: 'Penguin X events team',
    note: 'Two days on running a café as a business, with talks and a trade floor. A good place to meet Thai café owners.',
    image: '/images/events/cafcon.webp',
    imageShows: 'Cafcon 2026',
    imageCredit: 'Penguin X',
    ours: true,
  },
  {
    name: 'Restech 2027',
    start: '2027-08-26',
    end: '2027-08-28',
    venue: 'IMPACT Muang Thong Thani',
    city: 'Nonthaburi',
    country: 'Thailand',
    organiser: 'Penguin X',
    category: 'Expo',
    href: 'https://penguinx.co/events/restech.html',
    source: 'Penguin X events team',
    note: 'Restaurant technology and equipment, with live demos. It runs beside the Thailand Restaurant Conference.',
    image: '/images/events/restech.webp',
    imageShows: 'An earlier Restech',
    imageCredit: 'Penguin X',
    ours: true,
  },
];

/** Third-party events that have not finished yet, soonest first. */
export function upcomingEvents(now: Date = new Date()): IndustryEvent[] {
  return notOver(industryEvents, now);
}

/** The same, with our own shows in their place by date. */
export function fullCalendar(now: Date = new Date()): IndustryEvent[] {
  return notOver([...industryEvents, ...ownEvents], now);
}

function notOver(list: IndustryEvent[], now: Date): IndustryEvent[] {
  const today = now.toISOString().slice(0, 10);
  return list
    .filter((e) => (e.end ?? e.start) >= today)
    .sort((a, b) => a.start.localeCompare(b.start));
}

/** "16 Oct 2026" for a single day, "25–29 May 2027" when it runs a few days. */
export function formatRun(e: IndustryEvent): string {
  const d = (iso: string) => new Date(`${iso}T00:00:00Z`);
  const day = (x: Date) => x.getUTCDate();
  const mon = (x: Date) =>
    x.toLocaleDateString('en-GB', { month: 'short', timeZone: 'UTC' });
  const yr = (x: Date) => x.getUTCFullYear();

  const s = d(e.start);
  if (!e.end) return `${day(s)} ${mon(s)} ${yr(s)}`;

  const t = d(e.end);
  if (mon(s) === mon(t) && yr(s) === yr(t)) return `${day(s)}–${day(t)} ${mon(s)} ${yr(s)}`;
  if (yr(s) === yr(t)) return `${day(s)} ${mon(s)} – ${day(t)} ${mon(t)} ${yr(s)}`;
  return `${day(s)} ${mon(s)} ${yr(s)} – ${day(t)} ${mon(t)} ${yr(t)}`;
}
