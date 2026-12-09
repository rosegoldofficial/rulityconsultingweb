import type { MetadataRoute } from 'next';
import { ARTICLES, EPR, PILLARS, REFERENCES, REGULAMINY, SERVICES } from '@/lib/content';
import { SITE_URL } from '@/lib/site';

export const dynamic = 'force-static';

/** Mapa strony – tylko adresy z własną (kanoniczną) treścią na rulityconsulting.pl. */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const own = ['/', '/uslugi/', '/oferta/', '/klienci/', '/zespol/', '/kontakt/', '/polityka-cookies/', ...Object.values(PILLARS).map((p) => `/oferta/${p.slug}/`)];
  void [ARTICLES, EPR, REGULAMINY, SERVICES, REFERENCES];
  return own.map((p) => ({ url: `${SITE_URL}${p}`, lastModified: now, changeFrequency: 'monthly', priority: p === '/' ? 1 : 0.7 }));
}
