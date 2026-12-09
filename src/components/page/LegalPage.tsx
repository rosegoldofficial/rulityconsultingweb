import { PageHero } from './PageHero';
import { getDocument } from '@/lib/content';
import { renderMarkdown } from '@/lib/markdown';
import type { Locale } from '@/i18n/config';
import { ui } from '@/i18n/ui';

export function LegalPage({ k, path, locale }: { k: 'polityka-prywatnosci' | 'regulamin'; path: string; locale: Locale }) {
  const doc = getDocument(locale, k);
  const t = ui(locale).section;
  return (
    <>
      <PageHero locale={locale} crumbs={[{ name: doc.title, path }]} kicker={t.document} title={doc.title} lead={t.legalLead} />
      <section className="py-20">
        <div className="prose-rulity mx-auto max-w-[860px] px-6" dangerouslySetInnerHTML={{ __html: renderMarkdown(doc.body, locale) }} />
      </section>
    </>
  );
}
