// Dane firmy i ustawienia globalne serwisu rulityconsulting.pl
// Źródło danych rejestrowych: stopka rulity.pl (stan 23.11.2026).

export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

/** Docelowy adres produkcyjny – używany w canonical, sitemap i danych strukturalnych. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://rulityconsulting.pl').replace(/\/$/, '');

/**
 * Dopóki strona działa na podglądzie (GitHub Pages), blokujemy indeksowanie.
 * Na produkcji ustaw NEXT_PUBLIC_INDEXABLE=1.
 */
export const INDEXABLE = process.env.NEXT_PUBLIC_INDEXABLE === '1';

/** Ścieżka do pliku z /public z uwzględnieniem basePath (dla <img>, <a href="/media/...">). */
export function asset(path: string): string {
  if (!path) return path;
  if (/^(https?:|data:|mailto:|tel:)/.test(path)) return path;
  return `${BASE_PATH}${path.startsWith('/') ? path : `/${path}`}`;
}

export const COMPANY = {
  name: 'Rulity Consulting',
  legalName: 'Rulity Consulting sp. z o.o.',
  street: 'ul. Chełmońskiego 22/1',
  postal: '60-756',
  city: 'Poznań',
  country: 'PL',
  krs: '0000893846',
  nip: '7812019625',
  regon: '388644521',
  court: 'Sąd Rejonowy Poznań-Nowe Miasto i Wilda w Poznaniu, VIII Wydział Gospodarczy KRS',
  capital: '5 000 zł',
  email: 'biuro@rulity.pl',
  phones: ['+48 573 569 071', '+48 573 568 221', '+48 609 555 023'],
  mainPhone: '+48 573 569 071',
  geo: { lat: 52.4006, lng: 16.8913 },
};

export const CONTACT_PERSON = {
  name: 'Michał Foryś',
  role: 'Dyrektor Działu Rozwoju',
  phones: ['+48 573 569 071', '+48 609 555 023'],
  email: 'm.forys@rulity.pl',
};

export const SOCIAL = [
  { label: 'LinkedIn', href: 'https://pl.linkedin.com/company/rulity-consulting' },
  { label: 'Facebook', href: 'https://www.facebook.com/p/Rulity-Consulting-100064927627421/?locale=pl_PL' },
];

export const LINKS = {
  /** Formularz kontaktowy z CRM Rulity – ten sam, który działa na rulity.pl/kontakt/ (do podłączenia na końcu). */
  crmForm: 'https://rulity-crm.vercel.app/w.html?f=www-form',
  calendly: 'https://calendly.com/d/d3sf-pzw-vzc/konsultacja-brand-protection',
  rulity: 'https://rulity.pl',
  rulityFinance: 'https://rulity.pl/rozwiazania/ksiegowosc-dla-e-commerce-rulity-finance/',
};

export const tel = (p: string) => `tel:${p.replace(/\s/g, '')}`;

export type NavItem = { label: string; href: string; desc?: string; icon?: string };

export const NAV: { label: string; href: string; children?: NavItem[] }[] = [
  {
    label: 'Usługi',
    href: '/uslugi/',
    children: [
      { label: 'Obsługa prawna e-commerce', href: '/oferta/obsluga-prawna-e-commerce/', desc: 'Umowy, regulaminy, marketplace, ochrona marki', icon: 'e-commerce' },
      { label: 'Doradztwo cross-border', href: '/oferta/doradztwo-cross-border/', desc: 'Ekspansja, import, dokumentacja produktowa', icon: 'rynki-ue' },
      { label: 'Obsługa biznesu', href: '/oferta/obsluga-biznesu/', desc: 'Znaki towarowe, spółki, compliance, windykacja', icon: 'firma' },
      { label: 'Rejestracja EPR w Europie', href: '/epr/', desc: '27 krajów UE: rejestracje i raportowanie', icon: 'recykling' },
      { label: 'Regulaminy sklepów w Europie', href: '/regulamin-sklepu/', desc: '30 rynków, lokalne przepisy konsumenckie', icon: 'przepisy' },
      { label: 'NIS2 i cyberbezpieczeństwo', href: '/nis2-cyberbezpieczenstwo/', desc: 'Audyt luk, wdrożenia, stały nadzór', icon: 'bezpieczenstwo' },
    ],
  },
  { label: 'Pakiety', href: '/oferta/' },
  { label: 'Klienci', href: '/klienci/' },
  { label: 'Zespół', href: '/zespol/' },
  { label: 'Wiedza', href: '/wiedza/' },
  { label: 'Kariera', href: '/kariera/' },
];
