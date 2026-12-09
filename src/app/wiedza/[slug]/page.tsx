import { notFound } from 'next/navigation';
import { PageHero } from '@/components/page/PageHero';
import { ArticleBody } from '@/components/page/ArticleBody';
import { CtaBand } from '@/components/page/CtaBand';
import { ARTICLES, formatDate, readingTime } from '@/lib/content';
import { asset, SITE_URL, COMPANY } from '@/lib/site';
import { jsonLd, pageMeta } from '@/lib/seo';

export const dynamicParams = false;
export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = ARTICLES.find((x) => x.slug === slug);
  if (!a) return {};
  return pageMeta({ title: a.title, description: a.description, path: `/wiedza/${a.slug}/`, canonicalSource: a.source, type: 'article', image: a.image ? `${SITE_URL}${a.image}` : undefined });
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = ARTICLES.find((x) => x.slug === slug);
  if (!a) notFound();
  const ld = { '@context': 'https://schema.org', '@type': 'Article', headline: a.title, description: a.description, datePublished: a.published, dateModified: a.modified || a.published, image: a.image ? `${SITE_URL}${a.image}` : undefined, author: { '@type': 'Organization', name: COMPANY.legalName }, publisher: { '@id': `${SITE_URL}/#organization` }, mainEntityOfPage: a.source };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(ld)} />
      <PageHero
        crumbs={[{ name: 'Wiedza', path: '/wiedza/' }, { name: a.title.length > 40 ? `${a.title.slice(0, 40)}…` : a.title, path: `/wiedza/${a.slug}/` }]}
        kicker={`${formatDate(a.published)} · ${readingTime(a.body)} min czytania`}
        title={a.title}
        lead={a.description}
      />
      <ArticleBody
        md={a.body}
        before={
          a.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={asset(a.image)} alt="" className="mb-12 aspect-[16/9] w-full max-w-[760px] rounded-[24px] border border-ice object-cover" />
          ) : undefined
        }
      />
      <CtaBand />
    </>
  );
}
