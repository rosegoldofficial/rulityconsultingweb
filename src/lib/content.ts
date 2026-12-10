// Warstwa danych: czyta pliki Markdown z katalogu /content (edytowane w panelu CMS).
// Plik: content/<kolekcja>/<slug>.<język>.md – frontmatter (YAML) + treść.
// Działa wyłącznie przy budowaniu strony (serwer / statyczny eksport).
import 'server-only';
import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import type { Locale } from '@/i18n/config';
import mapRaw from '@/data/europe-map.json';

const ROOT = path.join(process.cwd(), 'content');
const cache = new Map<string, unknown>();

type Entry<T> = T & { slug: string; body: string };

function readCollection<T>(dir: string, locale: Locale): Entry<T>[] {
  const key = `${dir}:${locale}`;
  if (cache.has(key)) return cache.get(key) as Entry<T>[];
  const full = path.join(ROOT, dir);
  if (!fs.existsSync(full)) return [];
  const out = fs
    .readdirSync(full)
    .filter((f) => f.endsWith(`.${locale}.md`))
    .map((f) => {
      const { data, content } = matter(fs.readFileSync(path.join(full, f), 'utf8'));
      return { ...(data as T), slug: (data as { slug?: string }).slug ?? f.replace(`.${locale}.md`, ''), body: content.trim() } as Entry<T>;
    });
  cache.set(key, out);
  return out;
}

function readSingle<T>(file: string, locale: Locale): Entry<T> {
  const f = path.join(ROOT, `${file}.${locale}.md`);
  const { data, content } = matter(fs.readFileSync(f, 'utf8'));
  return { ...(data as T), slug: path.basename(file), body: content.trim() } as Entry<T>;
}

const byOrder = <T extends { order?: number }>(a: T, b: T) => (a.order ?? 999) - (b.order ?? 999);
const str = (v: unknown) => (v instanceof Date ? v.toISOString().slice(0, 10) : String(v ?? ''));

// ---------------------------------------------------------------- ustawienia
export type Settings = {
  name: string; legalName: string; street: string; postal: string; city: string; krs: string; nip: string; regon: string; court: string; capital: string;
  email: string; phones: string[];
  contactPerson: { name: string; role: Record<Locale, string>; phones: string[]; email: string };
  social: { label: string; href: string }[];
  calendly: string; crmForm: string;
};
export function getSettings(): Settings {
  if (!cache.has('settings')) cache.set('settings', JSON.parse(fs.readFileSync(path.join(ROOT, 'ustawienia/firma.json'), 'utf8')));
  return cache.get('settings') as Settings;
}

// ---------------------------------------------------------------- obszary
export type Pillar = 'ecommerce' | 'crossborder' | 'biznes';
export type PillarData = { key: Pillar; slug: string; number: string; icon: string; order: number; name: string; short: string; lead: string; help: { title: string; items: string[] }[]; faq: { q: string; a: string }[]; source: string };
export const getPillars = (l: Locale) => readCollection<PillarData>('obszary', l).sort(byOrder);
export const getPillar = (l: Locale, key: Pillar) => getPillars(l).find((p) => p.key === key)!;

// ---------------------------------------------------------------- usługi
export type Service = Entry<{ title: string; name: string; excerpt: string; pillar: Pillar; icon: string; order: number; description: string; image?: string; source: string }>;
export const getServices = (l: Locale): Service[] => readCollection<Service>('uslugi', l).sort((a, b) => a.pillar.localeCompare(b.pillar) || byOrder(a, b));
export const servicesByPillar = (l: Locale, p: Pillar) => getServices(l).filter((s) => s.pillar === p).sort(byOrder);

// ---------------------------------------------------------------- kraje
export type CountryPage = Entry<{ country: string; title: string; description: string; flag: string | null; iso: string; mapIdx: number; source: string }>;
export const getEpr = (l: Locale): CountryPage[] => readCollection<CountryPage>('epr', l).sort((a, b) => a.country.localeCompare(b.country, l));
export const getRegulaminy = (l: Locale): CountryPage[] => readCollection<CountryPage>('regulaminy', l).sort((a, b) => a.country.localeCompare(b.country, l));

// ---------------------------------------------------------------- artykuły
export type Article = Entry<{ title: string; description: string; date: string; updated?: string; image?: string; source: string; author?: string; category?: ArticleCategory }>;
export type ArticleCategory = 'marka' | 'epr' | 'nis2' | 'umowy' | 'firma';
/** Kategorie publikacji z własnymi adresami: /wiedza/kategoria/<slug>/ */
export const ARTICLE_CATEGORIES: { key: ArticleCategory; slug: Record<Locale, string> }[] = [
  { key: 'marka', slug: { pl: 'marka-i-ip', en: 'brand-and-ip' } },
  { key: 'epr', slug: { pl: 'epr-i-produkt', en: 'epr-and-product' } },
  { key: 'umowy', slug: { pl: 'umowy-i-regulaminy', en: 'contracts-and-terms' } },
  { key: 'nis2', slug: { pl: 'nis2', en: 'nis2' } },
  { key: 'firma', slug: { pl: 'firma-i-podatki', en: 'company-and-tax' } },
];
export const getArticles = (l: Locale): Article[] =>
  readCollection<Article>('wiedza', l)
    .map((a) => ({ ...a, date: str(a.date), updated: str(a.updated) }))
    .sort((a, b) => b.date.localeCompare(a.date));

// ---------------------------------------------------------------- referencje
export type Reference = Entry<{ company: string; date: string; person: string; role: string; facts: { label: string; value: string }[]; pdf?: string; order: number; description: string; source: string; case?: { problem: string; action: string; result: string; metrics: { value: string; label: string }[]; example?: boolean } }> & { quote: string[] };
export const getReferences = (l: Locale): Reference[] =>
  readCollection<Omit<Reference, 'quote'>>('referencje', l)
    .map((r) => ({ ...r, date: str(r.date).replace(/ r\.,?/, ',').replace(/,$/, ''), facts: r.facts ?? [], quote: r.body.split(/\n\s*\n/).map((x) => x.trim()).filter(Boolean) }))
    .sort(byOrder);

// ---------------------------------------------------------------- partnerzy, zespół, kariera, pakiety
export type Partner = Entry<{ name: string; category: string; description: string; logo?: string; tile?: string; href?: string; order: number }>;
export const getPartners = (l: Locale): Partner[] => readCollection<Partner>('partnerzy', l).sort(byOrder);

export type TeamMember = Entry<{ name: string; role: string; initials: string; photo?: string; email?: string; phone?: string; tags: string[]; example?: boolean; order: number }>;
export const getTeam = (l: Locale): TeamMember[] => readCollection<TeamMember>('zespol', l).sort(byOrder);

export type Job = Entry<{ title: string; tags: string[]; date: string; order: number }>;
export const getJobs = (l: Locale): Job[] => readCollection<Job>('kariera', l).map((j) => ({ ...j, date: str(j.date) })).sort(byOrder);

export type Package = Entry<{ id: 'start' | 'core' | 'pro'; order: number; name: string; featured?: boolean; audience: string; response: string; features: string[] }>;
export const getPackages = (l: Locale): Package[] => readCollection<Package>('pakiety', l).sort(byOrder);
export type Matrix = { title: string; groups: { group: string; rows: { name: string; desc: string; values: [string, string, string] }[] }[] };
export const getMatrix = (l: Locale) => readSingle<Matrix>('strony/pakiety-tabela', l);

// ---------------------------------------------------------------- strony
export type HomeContent = ReturnType<typeof readSingle<HomeShape>>;
type Item = { icon: string; title: string; text: string };
type HomeShape = {
  seoTitle: string; seoDescription: string;
  compare: { kicker: string; title: string; lead: string; beforeLabel: string; afterLabel: string; items: { before: string; after: string }[] };
  hero: { badge: string; tagline: string; title: string; rotatorPrefix: string; markets: string[]; lead: string; cta: string; ctaSecondary: string; cards: string[] };
  kpis: { value: number; suffix: string; label: string; desc: string; icon: string }[];
  logosTitle: string;
  problems: { kicker: string; title: string; lead: string; items: Item[] };
  services: { kicker: string; title: string; lead: string };
  map: { kicker: string; title: string; lead: string };
  process: { kicker: string; title: string; cta: string; steps: Item[] };
  packages: { kicker: string; title: string; lead: string };
  testimonials: { kicker: string; title: string };
  ecosystem: { kicker: string; title: string; lead: string; financeTitle: string; financeText: string; financeCta: string };
  knowledge: { kicker: string; title: string };
  faq: { kicker: string; title: string; lead: string; items: { q: string; a: string }[] };
  finalCta: { kicker: string; title: string; text: string; cta: string };
};
export const getHome = (l: Locale) => readSingle<HomeShape>('strony/glowna', l);
export const getIntro = (l: Locale, which: 'epr' | 'regulaminy') => readSingle<{ title: string }>(`strony/${which}-wstep`, l).body;
export type AboutShape = {
  seoTitle: string; seoDescription: string; kicker: string; title: string; lead: string;
  storyKicker: string; storyTitle: string; story: string[]; storyExample?: boolean; factsTitle: string;
  valuesKicker: string; valuesTitle: string; values: { icon: string; title: string; text: string }[];
  milestonesKicker: string; milestonesTitle: string; milestones: { year: string; title: string; text: string }[]; milestonesExample?: boolean;
  teamTitle: string; teamLead: string; officeTitle: string;
};
export type Industry = Entry<{ name: string; title: string; lead: string; seoTitle: string; seoDescription: string; icon: string; order: number; problems: { title: string; text: string }[]; obligations: { title: string; text: string; link?: string }[]; services: string[]; faq: { q: string; a: string }[]; case?: string }>;
export const getIndustries = (l: Locale): Industry[] => readCollection<Industry>('branze', l).sort(byOrder);
export type CalendarItem = { date: string; tag: string; title: string; text: string; who: string; link?: string };
export const getCalendar = (l: Locale) => {
  const c = readSingle<{ title: string; lead: string; seoTitle: string; seoDescription: string; verified?: boolean; items: CalendarItem[] }>('strony/kalendarz', l);
  return { ...c, items: (c.items ?? []).map((i) => ({ ...i, date: str(i.date) })).sort((a, b) => a.date.localeCompare(b.date)) };
};
export const getAbout = (l: Locale) => readSingle<AboutShape>('strony/o-nas', l);
export const getDocument = (l: Locale, which: 'polityka-prywatnosci' | 'regulamin') => readSingle<{ title: string; source: string }>(`dokumenty/${which}`, l);

// ---------------------------------------------------------------- klienci i mapa
export const CLIENT_LOGOS: { name: string; file: string; w: number; h: number; ref?: string }[] = [
  { name: 'KKS Lech Poznań', file: 'lech-pozna.webp', w: 600, h: 111, ref: 'kks-lech-poznan-s-a' }, { name: 'SodaStream', file: 'sodastream.webp', w: 600, h: 73 }, { name: 'Wojas', file: 'wojas.webp', w: 600, h: 130 },
  { name: 'Kussner', file: 'kussner.webp', w: 600, h: 103 }, { name: 'Nesstra', file: 'nesstra.webp', w: 600, h: 60 }, { name: 'Khortytsa', file: 'khortytsa.webp', w: 515, h: 150 },
  { name: 'Hardy', file: 'hardy.webp', w: 300, h: 150 }, { name: 'Deltologic', file: 'deltologic.webp', w: 600, h: 136 }, { name: 'Jurga', file: 'jurga.webp', w: 399, h: 101 },
  { name: 'MAX4', file: 'max4.webp', w: 600, h: 110 }, { name: 'Zakazany Długopis', file: 'zakazanydlugopis.webp', w: 600, h: 116 }, { name: 'Toys4Boys', file: 'toys4boys.webp', w: 329, h: 51 },
  { name: 'Mr Cleaner', file: 'mrcleaner.webp', w: 223, h: 54 }, { name: 'Kaem', file: 'kaem.webp', w: 444, h: 150 }, { name: 'Konsmetal', file: 'konsmetal.webp', w: 600, h: 92 }, { name: 'Scley', file: 'scley.webp', w: 262, h: 150 },
];

export type MapShape = { id: string; name: string; eu: boolean; d: string; tx: number; ty: number; cx: number; cy: number };
export const EUROPE_MAP = mapRaw as MapShape[];

/** Dane krajów dla mapy (przekazywane do komponentów klienckich). */
export type MapCountry = { mapIdx: number; name: string; flag: string | null; epr?: string; reg?: string };
export function getMapCountries(l: Locale, hrefEpr: (s: string) => string, hrefReg: (s: string) => string): MapCountry[] {
  const m = new Map<number, MapCountry>();
  getEpr(l).forEach((c) => m.set(c.mapIdx, { mapIdx: c.mapIdx, name: c.country, flag: c.flag, epr: hrefEpr(c.slug) }));
  getRegulaminy(l).forEach((c) => m.set(c.mapIdx, { ...(m.get(c.mapIdx) ?? { mapIdx: c.mapIdx, name: c.country, flag: c.flag }), reg: hrefReg(c.slug) }));
  return [...m.values()];
}

export function formatDate(iso: string, l: Locale) {
  if (!iso) return '';
  return new Date(iso).toLocaleDateString(l === 'pl' ? 'pl-PL' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
}
export const readingTime = (md: string) => Math.max(2, Math.round(md.split(/\s+/).length / 200));

/** Czy kolor tła kafelka jest ciemny (wtedy logo bez mieszania „multiply”, żeby nie zniknęło). */
export function isDark(hex?: string): boolean {
  const m = hex?.match(/^#?([0-9a-f]{6})$/i);
  if (!m) return false;
  const n = parseInt(m[1], 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  return 0.299 * r + 0.587 * g + 0.114 * b < 110;
}
