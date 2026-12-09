// Konfiguracja języków i tłumaczenie adresów.
// Polski bez prefiksu, angielski pod /en/. Nazwy pojedynczych wpisów (slug) są wspólne dla obu języków.

export const LOCALES = ['pl', 'en'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'pl';

/** Klucz trasy → segment adresu w danym języku. */
export const ROUTES = {
  home: { pl: '', en: '' },
  services: { pl: 'uslugi', en: 'services' },
  offer: { pl: 'oferta', en: 'offer' },
  epr: { pl: 'epr', en: 'epr' },
  terms: { pl: 'regulamin-sklepu', en: 'store-terms' },
  nis2: { pl: 'nis2-cyberbezpieczenstwo', en: 'nis2-cybersecurity' },
  about: { pl: 'o-nas', en: 'about' },
  clients: { pl: 'klienci', en: 'clients' },
  team: { pl: 'zespol', en: 'team' },
  careers: { pl: 'kariera', en: 'careers' },
  insights: { pl: 'wiedza', en: 'insights' },
  partners: { pl: 'partnerzy', en: 'partners' },
  contact: { pl: 'kontakt', en: 'contact' },
  cookies: { pl: 'polityka-cookies', en: 'cookie-policy' },
  privacy: { pl: 'polityka-prywatnosci', en: 'privacy-policy' },
  siteTerms: { pl: 'regulamin', en: 'terms-of-service' },
} as const satisfies Record<string, Record<Locale, string>>;

export type RouteKey = keyof typeof ROUTES;

/** Adres podstrony w danym języku, np. href('en','services','obsluga-prawna-e-commerce') → /en/services/obsluga-prawna-e-commerce/ */
export function href(locale: Locale, key: RouteKey, ...rest: string[]): string {
  const seg = ROUTES[key][locale];
  const parts = [locale === 'en' ? 'en' : '', seg, ...rest].filter(Boolean);
  return parts.length ? `/${parts.join('/')}/` : '/';
}

/** Ten sam adres w drugim języku (przełącznik języka, hreflang). */
export function switchPath(pathname: string, to: Locale): string {
  const segs = pathname.split('/').filter(Boolean);
  const from: Locale = segs[0] === 'en' ? 'en' : 'pl';
  if (from === 'en') segs.shift();
  if (!segs.length) return to === 'en' ? '/en/' : '/';
  const key = (Object.keys(ROUTES) as RouteKey[]).find((k) => ROUTES[k][from] === segs[0]);
  if (!key) return to === 'en' ? '/en/' : '/';
  return href(to, key, ...segs.slice(1));
}

/** Zamiana adresów wewnętrznych w treściach Markdown (import z rulity.pl używa polskich segmentów). */
export function localizeContentHref(path: string, locale: Locale): string {
  if (locale === 'pl') return path;
  const m = path.match(/^\/en\/([^/]+)(\/.*)?$/);
  if (!m) return path;
  const key = (Object.keys(ROUTES) as RouteKey[]).find((k) => ROUTES[k].pl === m[1]);
  return key ? `/en/${ROUTES[key].en}${m[2] ?? '/'}` : path;
}

export const HTML_LANG: Record<Locale, string> = { pl: 'pl', en: 'en' };
export const OG_LOCALE: Record<Locale, string> = { pl: 'pl_PL', en: 'en_GB' };

export function localeFromPath(pathname: string): Locale {
  return pathname === '/en' || pathname.startsWith('/en/') ? 'en' : 'pl';
}
