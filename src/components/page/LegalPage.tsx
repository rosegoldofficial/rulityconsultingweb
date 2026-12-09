import misc from '@/content/_misc_raw.json';
import { PageHero } from './PageHero';
import { renderMarkdown } from '@/lib/markdown';

export function LegalPage({ k, title, path }: { k: 'polityka-prywatnosci' | 'regulamin'; title: string; path: string }) {
  const body = (misc as Record<string, { body: string }>)[k].body.replace(/^## [^\n]*\n+/, '');
  return (
    <>
      <PageHero crumbs={[{ name: title, path }]} kicker="Dokument" title={title} lead="Treść przeniesiona z rulity.pl. Przed startem nowej domeny należy zaktualizować adres serwisu i zakres przetwarzania." />
      <section className="py-20">
        <div className="prose-rulity mx-auto max-w-[860px] px-6" dangerouslySetInnerHTML={{ __html: renderMarkdown(body) }} />
      </section>
    </>
  );
}
