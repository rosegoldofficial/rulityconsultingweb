import type { Metadata } from 'next';
import { COMPANY, INDEXABLE, SITE_URL, SOCIAL } from './site';
import { ogImagePath } from './og-registry';
import { OG_LOCALE, switchPath, type Locale } from '@/i18n/config';

/**
 * Wspólne metadane podstrony (z hreflang PL/EN).
 * canonicalSource – dla treści przeniesionych 1:1 z rulity.pl wskazujemy oryginał,
 * żeby obie domeny nie konkurowały w Google (do czasu napisania nowej wersji tekstu).
 */
export function pageMeta({ title, description, path, locale, canonicalSource, image, type = 'website' }: { title: string; description?: string; path: string; locale: Locale; canonicalSource?: string; image?: string; type?: 'website' | 'article' }): Metadata {
  const url = `${SITE_URL}${path}`;
  // Długie tytuły bez dopisku marki (Google i tak je utnie), opisy przycięte do ~160 znaków.
  const og = `${SITE_URL}${ogImagePath(path, locale)}`;
  const short = shortTitle(title);
  const fullTitle = short.length > 44 ? { absolute: short } : short;
  description = clampText(description);
  const pl = `${SITE_URL}${switchPath(path, 'pl')}`;
  const en = `${SITE_URL}${switchPath(path, 'en')}`;
  return {
    title: fullTitle,
    description,
    alternates: { canonical: canonicalSource || url, languages: canonicalSource ? undefined : { pl, en, 'x-default': pl } },
    openGraph: { title, description, url, siteName: COMPANY.name, locale: OG_LOCALE[locale], type, images: [{ url: image ?? og, width: 1200, height: 630, alt: title }] },
    twitter: { card: 'summary_large_image', title, description, images: [image ?? og] },
    robots: INDEXABLE ? { index: true, follow: true } : { index: false, follow: false },
  };
}

/** Tytuł do <title>: długie tytuły (> 70 znaków) skracane na pierwszym separatorze („ – ”, „. ”, „? ”, „: ”). Nagłówek H1 zostaje pełny. */
export function shortTitle(t: string, max = 70) {
  if (t.length <= max) return t;
  const m = t.match(/^(.{25,}?)( [–-] |([.?!:]) (?=[A-ZĄĆĘŁŃÓŚŹŻ]))/);
  const cut = m ? m[1] + (m[3] === '?' || m[3] === '!' ? m[3] : '') : t;
  return cut.length <= max ? cut : clampText(cut, max)!;
}

export function clampText(t?: string, max = 160) {
  if (!t) return t;
  const clean = t.replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  return cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:–-]$/, '') + '…';
}

export function jsonLd(data: object) {
  return { __html: JSON.stringify(data).replace(/</g, '\\u003c') };
}

export function orgLd(locale: Locale) {
  return {
    '@context': 'https://schema.org',
    '@type': 'LegalService',
    '@id': `${SITE_URL}/#organization`,
    name: COMPANY.legalName,
    alternateName: COMPANY.name,
    url: SITE_URL,
    inLanguage: locale,
    logo: `${SITE_URL}/brand/logo.svg`,
    image: `${SITE_URL}/brand/logo.svg`,
    email: COMPANY.email,
    telephone: COMPANY.mainPhone,
    taxID: COMPANY.nip,
    vatID: `PL${COMPANY.nip}`,
    address: { '@type': 'PostalAddress', streetAddress: COMPANY.street.replace('ul. ', ''), postalCode: COMPANY.postal, addressLocality: COMPANY.city, addressCountry: 'PL' },
    geo: { '@type': 'GeoCoordinates', latitude: COMPANY.geo.lat, longitude: COMPANY.geo.lng },
    areaServed: [{ '@type': 'Place', name: locale === 'pl' ? 'Unia Europejska' : 'European Union' }],
    knowsAbout: locale === 'pl' ? ['prawo e-commerce', 'rejestracja EPR', 'ochrona marki na marketplace', 'regulamin sklepu internetowego', 'znak towarowy', 'GPSR', 'NIS2'] : ['e-commerce law', 'EPR registration', 'marketplace brand protection', 'online store terms', 'trademarks', 'GPSR', 'NIS2'],
    sameAs: ['https://rulity.pl', ...SOCIAL.map((s) => s.href)],
  };
}

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: `${SITE_URL}${it.path}` })),
  };
}

export const faqLd = (items: { q: string; a: string }[]) => ({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) });
