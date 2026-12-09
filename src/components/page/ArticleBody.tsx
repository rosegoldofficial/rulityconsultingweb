import type { ReactNode } from 'react';
import { renderMarkdown, toc, withHeadingIds } from '@/lib/markdown';
import { ContactAside } from './ContactAside';
import { Toc } from './Toc';
import type { Locale } from '@/i18n/config';
import { ui } from '@/i18n/ui';

/** Treść długiej podstrony: spis treści (OFFICIAL), proza, boczny panel kontaktu. */
export function ArticleBody({ md, topic, before, after, locale }: { md: string; topic?: string; before?: ReactNode; after?: ReactNode; locale: Locale }) {
  const items = toc(md);
  return (
    <section className="py-20 lg:py-28" data-section="article_body">
      <div className="mx-auto grid max-w-[1320px] gap-12 px-6 lg:grid-cols-[240px_minmax(0,1fr)_300px] lg:px-10">
        <aside className="hidden lg:block">
          {items.length > 2 && (
            <div className="sticky top-28">
              <Toc items={items} label={ui(locale).section.toc} />
            </div>
          )}
        </aside>
        <div className="min-w-0">
          {before}
          <div className="prose-rulity max-w-[760px]" dangerouslySetInnerHTML={{ __html: withHeadingIds(renderMarkdown(md, locale)) }} />
          {after}
        </div>
        <aside>
          <div className="sticky top-28">
            <ContactAside topic={topic} locale={locale} />
          </div>
        </aside>
      </div>
    </section>
  );
}
