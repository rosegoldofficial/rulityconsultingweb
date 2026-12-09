// Warstwa danych serwisu. Treści pochodzą z rulity.pl (import 09.12.2026)
// i są uzupełnione o metadane nowej strony (filary, ikony, skróty).
import eprRaw from '@/content/epr.json';
import regsRaw from '@/content/regulaminy.json';
import servicesRaw from '@/content/services_raw.json';
import articlesRaw from '@/content/articles.json';
import refsRaw from '@/content/references_raw.json';
import partnersRaw from '@/content/partners.json';
import mapRaw from '@/content/europe-map.json';

export type Pillar = 'ecommerce' | 'crossborder' | 'biznes';

export const PILLARS: Record<Pillar, { slug: string; name: string; short: string; lead: string; icon: string; number: string }> = {
  ecommerce: {
    slug: 'obsluga-prawna-e-commerce',
    name: 'Obsługa prawna e-commerce',
    short: 'Prawo e-commerce',
    lead: 'Wszystko, czego potrzebuje sklep internetowy i sprzedawca na marketplace: umowy, regulaminy, ochrona marki i reakcja na nieuczciwą konkurencję.',
    icon: 'e-commerce',
    number: '01',
  },
  crossborder: {
    slug: 'doradztwo-cross-border',
    name: 'Doradztwo cross-border',
    short: 'Cross-border',
    lead: 'Wejście na rynki zagraniczne bez blokad sprzedaży: EPR, dokumentacja produktowa, spółki w Niemczech, dystrybucja i import.',
    icon: 'rynki-ue',
    number: '02',
  },
  biznes: {
    slug: 'obsluga-biznesu',
    name: 'Obsługa biznesu',
    short: 'Obsługa biznesu',
    lead: 'Fundamenty firmy: znaki towarowe i wzory, compliance, konsultacje, prawo spółek, podatki i windykacja należności B2B.',
    icon: 'firma',
    number: '03',
  },
};

type ServiceMeta = { pillar: Pillar; name: string; excerpt: string; icon: string; order: number };

// Krótkie nazwy i opisy kafelków – na podstawie kart z podstron „Oferta” na rulity.pl.
const SERVICE_META: Record<string, ServiceMeta> = {
  'tworzenie-i-dostosowywanie-umow': { pillar: 'ecommerce', order: 1, icon: 'podpis', name: 'Tworzenie i weryfikowanie umów', excerpt: 'Przygotowanie i audyt kontraktów handlowych, umów B2B, NDA oraz umów wdrożeniowych i dostawczych dla e-commerce.' },
  'regulamin-sklepu-i-serwisu-internetowego': { pillar: 'ecommerce', order: 2, icon: 'checklista', name: 'Regulamin i polityka prywatności', excerpt: 'Regulamin, cookies i RODO skrojone pod Twój sklep internetowy lub serwis SaaS.' },
  'ochrona-marki-na-marketplace': { pillar: 'ecommerce', order: 3, icon: 'marketplace', name: 'Ochrona marki na marketplace', excerpt: 'Amazon, Allegro, Kaufland, eBay, eMAG: zgłoszenia brand registry i usuwanie naruszycieli.' },
  'skuteczna-ochrona-marki-w-e-commerce-jak-realnie-walczyc-z-podrobkami-w-sieci': { pillar: 'ecommerce', order: 4, icon: 'ochrona-marki', name: 'Ochrona marki i podróbki w sieci', excerpt: 'Procedury usuwania naruszeń, blokowanie podróbek i egzekwowanie praw do marki w internecie.' },
  'usuwanie-negatywnych-komentarzy': { pillar: 'ecommerce', order: 5, icon: 'uwaga', name: 'Usuwanie negatywnych komentarzy', excerpt: 'Prawna ochrona reputacji: usuwanie zniesławiających i nieuczciwych opinii z marketplace i wizytówek.' },
  'nieuczciwa-konkurencja-w-e-commerce': { pillar: 'ecommerce', order: 6, icon: 'kara', name: 'Nieuczciwa konkurencja w e-commerce', excerpt: 'Reakcja na czyny nieuczciwej konkurencji, naruszenia tajemnicy przedsiębiorstwa i czarny PR.' },
  'nieuczciwa-konkurencja-e-commerce': { pillar: 'ecommerce', order: 7, icon: 'wyszukiwanie', name: 'Podpięte oferty i cudze EAN-y', excerpt: 'Wykrywanie i dokumentowanie podszywania się pod Twoje produkty oraz interwencje u platform.' },
  'ochrona-wlasnosci-intelektualnej-w-e-commerce': { pillar: 'ecommerce', order: 8, icon: 'znak-towarowy', name: 'Ochrona własności intelektualnej', excerpt: 'Znaki towarowe, wzory przemysłowe oraz ochrona autorskich opisów i zdjęć produktowych.' },
  'obsluga-prawna-e-commerce': { pillar: 'ecommerce', order: 9, icon: 'e-commerce', name: 'Obsługa prawna e-commerce', excerpt: 'Bieżący outsourcing prawny dla e-sklepów: jeden zespół od umów, regulaminów i sporów.' },
  'monitoring-prawny-e-commerce': { pillar: 'ecommerce', order: 10, icon: 'raport', name: 'Monitoring prawny e-commerce', excerpt: 'Śledzimy zmiany przepisów na Twoich rynkach i wdrażamy je w sklepie oraz dokumentach.' },

  'zalozenie-spolki-w-niemczech': { pillar: 'crossborder', order: 1, icon: 'firma', name: 'Spółka UG lub GmbH w Niemczech', excerpt: 'Notariusz, dokumenty, siedziba, konto bankowe, wpis do Handelsregister i VAT DE.' },
  'dokumentacja-temu': { pillar: 'crossborder', order: 2, icon: 'marketplace', name: 'Dokumentacja TEMU', excerpt: 'Dokumentacja produktowa zgodna z wymogami UE, GPSR, certyfikacją CE i EPR na Temu.' },
  'dokumentacja-emag': { pillar: 'crossborder', order: 3, icon: 'checklista', name: 'Dokumentacja eMAG', excerpt: 'Komplet dokumentów do szybkiej akceptacji konta i startu sprzedaży na eMAG.' },
  'dokumentacja-produktowa-w-e-commerce': { pillar: 'crossborder', order: 4, icon: 'certyfikat', name: 'Dokumentacja produktowa UE', excerpt: 'Instrukcje, deklaracje CE, etykiety i adaptacja dokumentów do handlu w Unii Europejskiej.' },
  'dystrybucja-selektywna': { pillar: 'crossborder', order: 5, icon: 'wspolpraca', name: 'Dystrybucja selektywna', excerpt: 'Budowa i legalne zarządzanie siecią sprzedaży marek premium zgodnie z VBER.' },
  'dystrybucja-wylaczna': { pillar: 'crossborder', order: 6, icon: 'przedstawiciel', name: 'Dystrybucja wyłączna', excerpt: 'Model z jednym dystrybutorem na danym terytorium UE z pełnym zabezpieczeniem marki.' },
  'przeciwdzialanie-nieautoryzowanej-dystrybucji': { pillar: 'crossborder', order: 7, icon: 'bezpieczenstwo', name: 'Nieautoryzowana sprzedaż', excerpt: 'Przeciwdziałanie nieautoryzowanej sprzedaży produktów w Europie i naruszeniom w kanałach dystrybucji.' },
  'ekspansja-na-rynki-zagraniczne-w-e-commerce': { pillar: 'crossborder', order: 8, icon: 'rynki-ue', name: 'Ekspansja na rynki zagraniczne', excerpt: 'Przygotowanie sklepu i oferty do wyjścia na rynek europejski z ograniczeniem ryzyk.' },

  'rejestracja-znaku-towarowego': { pillar: 'biznes', order: 1, icon: 'znak-towarowy', name: 'Rejestracja znaku towarowego', excerpt: 'Zabezpiecz nazwę, logo lub grafikę na wybranych terytoriach, zanim zrobi to ktoś inny.' },
  'rejestracja-wzoru-przemyslowego-zadbaj-o-ochrone-unikalnego-designu': { pillar: 'biznes', order: 2, icon: 'certyfikat', name: 'Rejestracja wzoru przemysłowego', excerpt: 'Ochrona wyglądu produktu przed skopiowaniem przez nieuczciwą konkurencję (UPRP, EUIPO).' },
  'compliance-i-obsluga-prawna': { pillar: 'biznes', order: 3, icon: 'zweryfikowane', name: 'Compliance i obsługa prawna', excerpt: 'Monitoring zmian w przepisach, aktualizacja regulaminów i ochrona przed UOKiK.' },
  'konsultacje-prawne': { pillar: 'biznes', order: 4, icon: 'konsultacja', name: 'Konsultacje prawne', excerpt: 'Szybkie doradztwo, analiza umów i wsparcie w decyzjach zarządczych.' },
  'windykacja-naleznosci': { pillar: 'biznes', order: 5, icon: 'oplaty', name: 'Windykacja należności B2B', excerpt: 'Odzyskiwanie należności polubownie, sądowo i egzekucyjnie.' },
  'ksiegowosc-dla-e-commerce-rulity-finance': { pillar: 'biznes', order: 6, icon: 'kalkulator', name: 'Księgowość dla e-commerce', excerpt: 'Rozliczenia VAT, CIT estoński i integracje z marketplace – z Rulity Finance.' },
};

export type Service = {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  source: string;
  image: string;
  body: string;
} & ServiceMeta;

export const SERVICES: Service[] = (servicesRaw as Omit<Service, keyof ServiceMeta>[])
  .filter((s) => SERVICE_META[s.slug])
  .map((s) => ({ ...s, ...SERVICE_META[s.slug] }))
  .sort((a, b) => a.order - b.order);

export const servicesByPillar = (p: Pillar) => SERVICES.filter((s) => s.pillar === p);

export type CountryPage = {
  slug: string;
  country: string;
  flag: string | null;
  mapIdx: number;
  iso: string;
  title: string;
  seoTitle: string;
  description: string;
  source: string;
  body: string;
};

export const EPR = eprRaw as CountryPage[];
export const REGULAMINY = regsRaw as CountryPage[];

export type Article = {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  published: string;
  modified: string;
  image: string;
  source: string;
  body: string;
};
export const ARTICLES = articlesRaw as Article[];

// ---------------- referencje ----------------
type RefRaw = { slug: string; company: string; seoTitle: string; description: string; source: string; lines: string[]; pdf: string; logo: string };

export type Reference = {
  slug: string;
  company: string;
  date: string;
  facts: { label: string; value: string }[];
  quote: string[];
  person: string;
  role: string;
  pdf: string;
  description: string;
  source: string;
};

function parseRef(r: RefRaw): Reference {
  const L = r.lines;
  const start = L.indexOf('REFERENCJE I REKOMENDACJA');
  const date = L[start + 2] ?? '';
  const quoteIdx = L.indexOf('“');
  const facts: { label: string; value: string }[] = [];
  for (let i = start + 3; i + 1 < quoteIdx; i += 2) facts.push({ label: L[i], value: L[i + 1] });
  const end = L.findIndex((x, i) => i > quoteIdx && (x === 'PDF' || x === 'SKAN'));
  const body = L.slice(quoteIdx + 1, end > 0 ? end : undefined);
  // Ostatnie wiersze: osoba, stanowisko, firma, adres...
  const personIdx = body.findIndex((x, i) => i > 0 && x.length < 40 && !/[.,!]$/.test(x) && /^[A-ZŁŚŻŹĆ]/.test(x) && body[i + 1] && body[i + 1].length < 40 && i > 2);
  const quoteLines = personIdx > 0 ? body.slice(0, personIdx) : body;
  // scal fragmenty rozbite przez pogrubienia („Współpracujemy z” + „Rulity Consulting” + „od dłuższego…”)
  const paras: string[] = [];
  for (const line of quoteLines) {
    const prev = paras[paras.length - 1];
    if (prev !== undefined && (!/[.!?:]$/.test(prev) || /^[a-ząćęłńóśźż,!]/.test(line))) paras[paras.length - 1] = `${prev}${/^[,!.]/.test(line) ? '' : ' '}${line}`;
    else paras.push(line);
  }
  return {
    slug: r.slug,
    company: r.company,
    date: /\d{4}/.test(date) ? date.replace(/ r\.,?/, ',').replace(/,$/, '') : '',
    facts,
    quote: paras,
    person: personIdx > 0 ? body[personIdx] : '',
    role: personIdx > 0 ? body[personIdx + 1] : '',
    pdf: r.pdf,
    description: r.description,
    source: r.source,
  };
}

export const REFERENCES: Reference[] = (refsRaw as RefRaw[]).map(parseRef);

// ---------------- klienci (logotypy z rulity.pl) ----------------
export const CLIENT_LOGOS = [
  { name: 'KKS Lech Poznań', file: 'lech-pozna.webp' },
  { name: 'SodaStream', file: 'sodastream.webp' },
  { name: 'Wojas', file: 'wojas.webp' },
  { name: 'Kussner', file: 'kussner.webp' },
  { name: 'Nesstra', file: 'nesstra.webp' },
  { name: 'Khortytsa', file: 'khortytsa.webp' },
  { name: 'Hardy', file: 'hardy.webp' },
  { name: 'Deltologic', file: 'deltologic.webp' },
  { name: 'Jurga', file: 'jurga.webp' },
  { name: 'MAX4', file: 'max4.webp' },
  { name: 'Zakazany Długopis', file: 'zakazanydlugopis.webp' },
  { name: 'Toys4Boys', file: 'toys4boys.webp' },
  { name: 'Mr Cleaner', file: 'mrcleaner.webp' },
  { name: 'Kaem', file: 'kaem.webp' },
  { name: 'Konsmetal', file: 'konsmetal.webp' },
  { name: 'Scley', file: 'scley.webp' },
];

// ---------------- partnerzy ----------------
export type Partner = { category: string; label: string; name: string; desc: string; logo: string; href: string };
export const PARTNERS: Partner[] = (partnersRaw as Partner[]).map((p) =>
  p.label === 'Allegro' ? { ...p, label: 'Marketplace', name: 'Allegro', desc: p.desc.replace(/^Allegro\s*/, '') } : p,
);

// ---------------- mapa ----------------
export type MapCountry = { id: string; name: string; eu: boolean; d: string; tx: number; ty: number; cx: number; cy: number };
export const EUROPE_MAP = mapRaw as MapCountry[];

export const ACTIVE_EPR = new Set(EPR.map((c) => c.mapIdx));
export const ACTIVE_REGS = new Set(REGULAMINY.map((c) => c.mapIdx));

export function formatDate(iso: string) {
  if (!iso) return '';
  return new Date(iso).toLocaleDateString('pl-PL', { day: 'numeric', month: 'long', year: 'numeric' });
}

export function readingTime(md: string) {
  return Math.max(2, Math.round(md.split(/\s+/).length / 200));
}
