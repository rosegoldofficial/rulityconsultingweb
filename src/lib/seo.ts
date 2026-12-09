import type { Metadata } from 'next';
import { COMPANY, INDEXABLE, SITE_URL, SOCIAL } from './site';

/**
 * Wspólne metadane podstrony.
 * canonicalSource – dla treści przeniesionych 1:1 z rulity.pl wskazujemy oryginał,
 * żeby obie domeny nie konkurowały w Google (do czasu napisania nowej wersji tekstu).
 */
export function pageMeta({
  title,
  description,
  path,
  canonicalSource,
  image,
  type = 'website',
}: {
  title: string;
  description?: string;
  path: string;
  canonicalSource?: string;
  image?: string;
  type?: 'website' | 'article';
}): Metadata {
  const url = `${SITE_URL}${path}`;
  return {
    title,
    description,
    alternates: { canonical: canonicalSource || url },
    openGraph: { title, description, url, siteName: COMPANY.name, locale: 'pl_PL', type, images: image ? [{ url: image }] : undefined },
    twitter: { card: 'summary_large_image', title, description },
    robots: INDEXABLE ? { index: true, follow: true } : { index: false, follow: false },
  };
}

export function jsonLd(data: object) {
  return { __html: JSON.stringify(data).replace(/</g, '\\u003c') };
}

export const ORG_LD = {
  '@context': 'https://schema.org',
  '@type': 'LegalService',
  '@id': `${SITE_URL}/#organization`,
  name: COMPANY.legalName,
  alternateName: COMPANY.name,
  url: SITE_URL,
  logo: `${SITE_URL}/brand/logo.svg`,
  image: `${SITE_URL}/brand/logo.svg`,
  email: COMPANY.email,
  telephone: COMPANY.mainPhone,
  taxID: COMPANY.nip,
  vatID: `PL${COMPANY.nip}`,
  address: { '@type': 'PostalAddress', streetAddress: COMPANY.street.replace('ul. ', ''), postalCode: COMPANY.postal, addressLocality: COMPANY.city, addressCountry: 'PL' },
  geo: { '@type': 'GeoCoordinates', latitude: COMPANY.geo.lat, longitude: COMPANY.geo.lng },
  areaServed: [{ '@type': 'Place', name: 'Unia Europejska' }, { '@type': 'Country', name: 'Polska' }],
  knowsAbout: ['prawo e-commerce', 'rejestracja EPR', 'ochrona marki na marketplace', 'regulamin sklepu internetowego', 'znak towarowy', 'GPSR', 'NIS2', 'sprzedaż cross-border'],
  sameAs: ['https://rulity.pl', ...SOCIAL.map((s) => s.href)],
};

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: `${SITE_URL}${it.path}` })),
  };
}
