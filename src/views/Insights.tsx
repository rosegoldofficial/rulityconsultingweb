import { notFound } from 'next/navigation';
import { PageHero } from '@/components/page/PageHero';
import { ArticleBody } from '@/components/page/ArticleBody';
import { ArticleGrid } from '@/components/page/ArticleGrid';
import { CtaBand } from '@/components/page/CtaBand';
import Link from 'next/link';
import { ARTICLE_CATEGORIES, formatDate, getArticles, getTeam, readingTime, type Article, type ArticleCategory } from '@/lib/content';
import { ShareButtons } from '@/components/page/ShareButtons';
import { ReadingMode } from '@/components/page/ReadingMode';
import { Sygnet } from '@/components/ui/Logo';
import { asset, mediaSrcSet, SITE_URL, COMPANY } from '@/lib/site';
import { jsonLd, pageMeta } from '@/lib/seo';
import { href, type Locale } from '@/i18n/config';
import { ui } from '@/i18n/ui';

export function insightsMeta(locale: Locale) {
  const p = ui(locale).pages.insights;
  return pageMeta({ title: p.title, description: p.desc, path: href(locale, 'insights'), locale });
}

function categoryLinks(locale: Locale) {
  const topics = ui(locale).pages.insights.topics;
  return [
    { key: 'all', label: topics.all, href: href(locale, 'insights') },
    ...ARTICLE_CATEGORIES.map((c) => ({ key: c.key, label: topics[c.key], href: href(locale, 'insights', locale === 'pl' ? 'kategoria' : 'category', c.slug[locale]) })),
  ];
}

export function InsightsView({ locale, category }: { locale: Locale; category?: ArticleCategory }) {
  const p = ui(locale).pages.insights;
  const cat = category ? ARTICLE_CATEGORIES.find((c) => c.key === category)! : undefined;
  const cards = getArticles(locale)
    .filter((a) => !category || a.category === category)
    .map((a) => ({ slug: a.slug, title: a.title, description: a.description, date: a.date, dateLabel: formatDate(a.date, locale), image: a.image, minutes: readingTime(a.body), category: a.category }));
  const crumbs = [{ name: ui(locale).nav.insights, path: href(locale, 'insights') }];
  if (cat) crumbs.push({ name: p.topics[cat.key], path: href(locale, 'insights', locale === 'pl' ? 'kategoria' : 'category', cat.slug[locale]) });
  return (
    <>
      <PageHero locale={locale} crumbs={crumbs} kicker={cat ? p.kicker : p.kicker} title={cat ? `${p.topics[cat.key]}` : p.h1} lead={p.lead} />
      <ArticleGrid articles={cards} locale={locale} categories={categoryLinks(locale)} active={category ?? 'all'} />
      <CtaBand locale={locale} />
    </>
  );
}

export const categoryParamsFor = (locale: Locale) => ARTICLE_CATEGORIES.map((c) => ({ cat: c.slug[locale] }));
export const categoryKey = (locale: Locale, slug: string) => ARTICLE_CATEGORIES.find((c) => c.slug[locale] === slug)?.key;

export function categoryMeta(locale: Locale, slug: string) {
  const key = categoryKey(locale, slug);
  if (!key) return {};
  const p = ui(locale).pages.insights;
  const name = p.topics[key];
  return pageMeta({
    title: locale === 'pl' ? `${name} – publikacje o prawie e-commerce` : `${name} – e-commerce law insights`,
    description: locale === 'pl' ? `Publikacje Rulity Consulting w kategorii ${name}: praktyczne analizy i komentarze do przepisów dla sprzedawców online.` : `Rulity Consulting insights on ${name.toLowerCase()}: practical analysis and commentary for online sellers.`,
    path: href(locale, 'insights', locale === 'pl' ? 'kategoria' : 'category', slug),
    locale,
  });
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
  const pl = locale === 'pl';
  const person = a.author ? getTeam(locale).find((m) => m.slug === a.author && !m.example) : undefined;
  const stateDate = a.updated || a.date;
  const related = relatedArticles(locale, a);
  const ld = {
    '@context': 'https://schema.org', '@type': 'Article', headline: a.title, description: a.description, inLanguage: locale, datePublished: a.date, dateModified: stateDate,
    image: a.image ? `${SITE_URL}${a.image}` : undefined,
    author: person ? { '@type': 'Person', name: person.name, jobTitle: person.role, worksFor: { '@id': `${SITE_URL}/#organization` } } : { '@type': 'Organization', name: COMPANY.legalName, url: SITE_URL },
    publisher: { '@id': `${SITE_URL}/#organization` }, mainEntityOfPage: a.source,
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(ld)} />
      <PageHero
        locale={locale}
        crumbs={[{ name: t.nav.insights, path: href(locale, 'insights') }, { name: a.title.length > 40 ? `${a.title.slice(0, 40)}…` : a.title, path: href(locale, 'insights', a.slug) }]}
        kicker={`${formatDate(a.date, locale)}${a.updated && a.updated !== a.date ? ` · ${pl ? 'aktualizacja' : 'updated'} ${formatDate(a.updated, locale)}` : ''} · ${readingTime(a.body)} ${t.section.minRead}`}
        title={a.title}
        lead={a.description}
      />
      <ArticleBody
        locale={locale}
        md={a.body}
        before={
          <>
          <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
            <ReadingMode label={pl ? 'Tryb czytania' : 'Reading mode'} offLabel={pl ? 'Zwykły widok' : 'Normal view'} />
            <span className="text-sm text-muted">{pl ? 'Stan prawny na dzień' : 'Legal status as of'} {formatDate(stateDate, locale)}</span>
          </div>
          {a.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={asset(a.image)} srcSet={mediaSrcSet(a.image)} sizes="(max-width: 800px) 100vw, 760px" alt="" width={1280} height={720} fetchPriority="high" decoding="async" className="mb-12 aspect-[16/9] h-auto w-full max-w-[760px] rounded-[24px] border border-ice object-cover" />
          ) : null}
          </>
        }
        after={
          <div className="mt-14 max-w-[760px] space-y-6 border-t border-ice pt-10">
            <p className="inline-flex items-center gap-2 rounded-full bg-paper px-4 py-2 text-sm text-ink">
              <span className="size-2 rounded-full bg-blue" aria-hidden />
              {pl ? 'Stan prawny na dzień' : 'Legal status as of'} <strong className="font-semibold">{formatDate(stateDate, locale)}</strong>
            </p>
            <div className="bg-paper hover:bg-white hover:shadow-[0_24px_60px_-36px_rgb(26_60_88/0.45)] flex items-center gap-4 rounded-[24px] p-5">
              {person ? (
                <span className="grid size-14 shrink-0 place-items-center rounded-full bg-ink font-serif text-xl text-white">{person.initials}</span>
              ) : (
                <span className="bg-ink-gradient grid size-14 shrink-0 place-items-center rounded-full">
                  <Sygnet variant="white" className="h-7 w-auto" />
                </span>
              )}
              <span>
                <span className="block text-xs tracking-[0.01em] text-muted">{pl ? 'Autor' : 'Author'}</span>
                <span className="block font-semibold text-ink">{person ? person.name : pl ? 'Zespół prawny Rulity Consulting' : 'Rulity Consulting legal team'}</span>
                <span className="block text-sm text-muted">{person ? person.role : pl ? 'Prawo e-commerce, EPR i ochrona marki' : 'E-commerce law, EPR and brand protection'}</span>
              </span>
            </div>
            <ShareButtons title={a.title} label={pl ? 'Udostępnij:' : 'Share:'} copyLabel={pl ? 'Kopiuj link' : 'Copy link'} copiedLabel={pl ? 'Skopiowano' : 'Copied'} />
          </div>
        }
      />
      {related.length > 0 && (
        <section className="pb-24" data-section="related_articles">
          <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
            <h2 className="display text-3xl text-ink md:text-4xl">{pl ? 'Przeczytaj także' : 'Read also'}</h2>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {related.map((r) => (
                <Link key={r.slug} href={href(locale, 'insights', r.slug)} data-track="related_article" className="spotlight group flex h-full flex-col overflow-hidden rounded-[24px] bg-paper hover:bg-white hover:shadow-[0_24px_60px_-36px_rgb(26_60_88/0.45)] transition-all duration-300 hover:shadow-[0_20px_50px_-30px_rgb(26_60_88/0.45)]">
                  {r.image && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={asset(r.image)} srcSet={mediaSrcSet(r.image)} sizes="(max-width: 768px) 100vw, 420px" alt="" loading="lazy" className="aspect-[16/9] w-full object-cover" />
                  )}
                  <span className="flex flex-1 flex-col p-6">
                    <span className="text-xs text-muted">{formatDate(r.date, locale)}</span>
                    <span className="mt-2 font-semibold leading-snug text-ink group-hover:text-blue">{r.title}</span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
      <CtaBand locale={locale} />
    </>
  );
}

const STOP = new Set('i w z na do o od dla oraz jak co czy sie się to the a of in on for and to how what is are your w-e-commerce e-commerce'.split(' '));
const words = (t: string) => new Set(t.toLowerCase().split(/[^a-ząćęłńóśźż0-9]+/).filter((w) => w.length > 2 && !STOP.has(w)));

/** 3 powiązane artykuły: wspólne słowa w tytule i opisie, potem najnowsze. */
function relatedArticles(locale: Locale, a: Article) {
  const base = words(`${a.title} ${a.description}`);
  return getArticles(locale)
    .filter((x) => x.slug !== a.slug)
    .map((x) => ({ x, score: [...words(`${x.title} ${x.description}`)].filter((w) => base.has(w)).length }))
    .sort((p, q) => q.score - p.score || q.x.date.localeCompare(p.x.date))
    .slice(0, 3)
    .map((p) => p.x);
}
