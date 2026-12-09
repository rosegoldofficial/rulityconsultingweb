import type { MetadataRoute } from 'next';
import { getPillars } from '@/lib/content';
import { SITE_URL } from '@/lib/site';
import { href, type RouteKey } from '@/i18n/config';

export const dynamic = 'force-static';

/** Mapa strony – podstrony z własną treścią na rulityconsulting.pl, w obu językach, z alternatywami hreflang. */
export default function sitemap(): MetadataRoute.Sitemap {
  const keys: RouteKey[] = ['home', 'services', 'offer', 'about', 'clients', 'team', 'contact', 'cookies'];
  const pairs = [...keys.map((k) => [href('pl', k), href('en', k)]), ...getPillars('pl').map((p) => [href('pl', 'offer', p.slug), href('en', 'offer', p.slug)])];
  const now = new Date();
  return pairs.flatMap(([pl, en]) =>
    [pl, en].map((u) => ({
      url: `${SITE_URL}${u}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: u === '/' ? 1 : 0.7,
      alternates: { languages: { pl: `${SITE_URL}${pl}`, en: `${SITE_URL}${en}` } },
    })),
  );
}
