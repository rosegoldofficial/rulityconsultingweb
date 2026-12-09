import { PageHero } from '@/components/page/PageHero';
import { CtaBand } from '@/components/page/CtaBand';
import { ArticleGrid } from '@/components/page/ArticleGrid';
import { ARTICLES } from '@/lib/content';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Wiedza – publikacje o prawie e-commerce',
  description: 'Analizy i porady Rulity Consulting: EPR, GPSR, NIS2, ochrona marki, regulaminy, znaki towarowe, VAT OSS, windykacja i sprzedaż na marketplace.',
  path: '/wiedza/',
  canonicalSource: 'https://rulity.pl/publikacje-rulity-consulting/',
});

export default function KnowledgePage() {
  return (
    <>
      <PageHero crumbs={[{ name: 'Wiedza', path: '/wiedza/' }]} kicker="Publikacje" title="Wiedza, która *chroni sprzedaż.*" lead="Praktyczne analizy, komentarze do zmian w przepisach i opracowania o ochronie marki, compliance i sprzedaży transgranicznej." />
      <ArticleGrid articles={ARTICLES} />
      <CtaBand />
    </>
  );
}
