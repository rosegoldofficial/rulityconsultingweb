import type { MetadataRoute } from 'next';
import { ARTICLE_CATEGORIES, getArticles, getIndustries, getEpr, getPillars, getReferences, getRegulaminy, getServices } from '@/lib/content';
import { SITE_URL } from '@/lib/site';
import { EPR_CHECK_SLUG, href, type RouteKey } from '@/i18n/config';

export const dynamic = 'force-static';

/** Mapa strony – podstrony z własną treścią na rulityconsulting.pl, w obu językach, z alternatywami hreflang. */
export default function sitemap(): MetadataRoute.Sitemap {
  const keys: RouteKey[] = ['home', 'services', 'offer', 'about', 'industries', 'calendar', 'clients', 'team', 'careers', 'insights', 'partners', 'epr', 'terms', 'nis2', 'contact', 'cookies'];
  // Wpisy przeniesione z rulity.pl (z polem source) mają canonical do oryginału – trafiają tu dopiero po przepisaniu.
  const own = <T extends { slug: string; source?: string }>(items: T[], key: RouteKey) => items.filter((x) => !x.source).map((x) => [href('pl', key, x.slug), href('en', key, x.slug)]);
  const pairs = [
    ...keys.map((k) => [href('pl', k), href('en', k)]),
    ...getPillars('pl').map((p) => [href('pl', 'offer', p.slug), href('en', 'offer', p.slug)]),
    [href('pl', 'epr', EPR_CHECK_SLUG.pl), href('en', 'epr', EPR_CHECK_SLUG.en)],
    ...getIndustries('pl').map((i) => [href('pl', 'industries', i.slug), href('en', 'industries', i.slug)]),
    ...own(getServices('pl'), 'services'),
    ...own(getEpr('pl'), 'epr'),
    ...own(getRegulaminy('pl'), 'terms'),
    ...own(getArticles('pl'), 'insights'),
    ...ARTICLE_CATEGORIES.map((c) => [href('pl', 'insights', 'kategoria', c.slug.pl), href('en', 'insights', 'category', c.slug.en)]),
    ...own(getReferences('pl'), 'clients'),
  ];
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
