// Ustawienia globalne serwisu. Dane firmy pochodzą z content/ustawienia/firma.json (edytowalne w panelu CMS).
import firma from '../../content/ustawienia/firma.json';

export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

/** Docelowy adres produkcyjny – używany w canonical, sitemap i danych strukturalnych. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://rulityconsulting.pl').replace(/\/$/, '');

/** Dopóki strona działa na podglądzie (GitHub Pages), blokujemy indeksowanie. Na produkcji ustaw NEXT_PUBLIC_INDEXABLE=1. */
export const INDEXABLE = process.env.NEXT_PUBLIC_INDEXABLE === '1';

/** Ścieżka do pliku z /public z uwzględnieniem basePath (dla <img>, <a href="/media/...">). */
export function asset(path: string): string {
  if (!path) return path;
  if (/^(https?:|data:|mailto:|tel:)/.test(path)) return path;
  return `${BASE_PATH}${path.startsWith('/') ? path : `/${path}`}`;
}

export const COMPANY = {
  name: firma.name,
  legalName: firma.legalName,
  street: firma.street,
  postal: firma.postal,
  city: firma.city,
  country: 'PL',
  krs: firma.krs,
  nip: firma.nip,
  regon: firma.regon,
  court: firma.court,
  capital: firma.capital,
  email: firma.email,
  phones: firma.phones,
  mainPhone: firma.phones[0],
  geo: { lat: 52.4006, lng: 16.8913 },
};

export const CONTACT_PERSON = firma.contactPerson;
export const SOCIAL = firma.social;
export const LINKS = { calendly: firma.calendly, crmForm: firma.crmForm, rulity: 'https://rulity.pl' };

export const tel = (p: string) => `tel:${p.replace(/\s/g, '')}`;

/** srcset dla obrazków treści: wersja 640 px (public/media/sm/) dla telefonów + oryginał. */
export function mediaSrcSet(path: string): string | undefined {
  if (!path.startsWith('/media/') || path.startsWith('/media/sm/')) return undefined;
  const name = path.split('/').pop();
  return `${asset(`/media/sm/${name}`)} 640w, ${asset(path)} 1280w`;
}
