import { notFound } from 'next/navigation';
import { PageHero } from '@/components/page/PageHero';
import { ArticleBody } from '@/components/page/ArticleBody';
import { ArticleGrid } from '@/components/page/ArticleGrid';
import { CtaBand } from '@/components/page/CtaBand';
import { formatDate, getArticles, readingTime } from '@/lib/content';
import { asset, SITE_URL, COMPANY } from '@/lib/site';
import { jsonLd, pageMeta } from '@/lib/seo';
import { href, type Locale } from '@/i18n/config';
import { ui } from '@/i18n/ui';

export function insightsMeta(locale: Locale) {
  const p = ui(locale).pages.insights;
  return pageMeta({ title: p.title, description: p.desc, path: href(locale, 'insights'), locale });
}

export function InsightsView({ locale }: { locale: Locale }) {
  const p = ui(locale).pages.insights;
  const cards = getArticles(locale).map((a) => ({ slug: a.slug, title: a.title, description: a.description, date: a.date, dateLabel: formatDate(a.date, locale), image: a.image, minutes: readingTime(a.body) }));
  return (
    <>
      <PageHero locale={locale} crumbs={[{ name: ui(locale).nav.insights, path: href(locale, 'insights') }]} kicker={p.kicker} title={p.h1} lead={p.lead} />
      <ArticleGrid articles={cards} locale={locale} />
      <CtaBand locale={locale} />
    </>
  );
}

export const articleParams = (locale: Locale) => getArticles(locale).map((a) => ({ slug: a.slug }));

export function articleMeta(locale: Locale, slug: string) {
  const a = getArticles(locale).find((x) => x.slug === slug);
  if (!a) return {};
  return pageMeta({ title: a.title, description: a.description, path: href(locale, 'insights', slug), locale, canonicalSource: a.source, type: 'article', image: a.image ? `${SITE_URL}${a.image}` : undefined });
}

export function ArticleView({ locale, slug }: { locale: Locale; slug: string }) {
  const a = getArticles(locale).find((x) => x.slug === slug);
  if (!a) notFound();
  const t = ui(locale);
  const ld = { '@context': 'https://schema.org', '@type': 'Article', headline: a.title, description: a.description, inLanguage: locale, datePublished: a.date, dateModified: a.updated || a.date, image: a.image ? `${SITE_URL}${a.image}` : undefined, author: { '@type': 'Organization', name: COMPANY.legalName }, publisher: { '@id': `${SITE_URL}/#organization` }, mainEntityOfPage: a.source };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(ld)} />
      <PageHero
        locale={locale}
        crumbs={[{ name: t.nav.insights, path: href(locale, 'insights') }, { name: a.title.length > 40 ? `${a.title.slice(0, 40)}…` : a.title, path: href(locale, 'insights', a.slug) }]}
        kicker={`${formatDate(a.date, locale)} · ${readingTime(a.body)} ${t.section.minRead}`}
        title={a.title}
        lead={a.description}
      />
      <ArticleBody
        locale={locale}
        md={a.body}
        before={
          a.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={asset(a.image)} alt="" className="mb-12 aspect-[16/9] w-full max-w-[760px] rounded-[24px] border border-ice object-cover" />
          ) : undefined
        }
      />
      <CtaBand locale={locale} />
    </>
  );
}
