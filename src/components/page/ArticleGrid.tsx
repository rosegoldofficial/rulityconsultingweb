'use client';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { href, type Locale } from '@/i18n/config';
import { ui } from '@/i18n/ui';
import { asset, mediaSrcSet } from '@/lib/site';
import { track } from '@/lib/tracking';
import { Arrow } from '../icons/Icon';

export type ArticleCard = { slug: string; title: string; description: string; date: string; dateLabel: string; image?: string; minutes: number; category?: string };
export type CategoryLink = { key: string; label: string; href: string };

const norm = (t: string) => t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ł/g, 'l');

/** Lista publikacji: kategorie z własnymi adresami + wyszukiwarka po tytule i opisie. */
export function ArticleGrid({ articles, locale, categories, active = 'all' }: { articles: ArticleCard[]; locale: Locale; categories: CategoryLink[]; active?: string }) {
  const t = ui(locale);
  const pl = locale === 'pl';
  const [q, setQ] = useState('');
  const list = useMemo(() => {
    const words = norm(q).split(/\s+/).filter(Boolean);
    if (!words.length) return articles;
    return articles.filter((a) => {
      const hay = norm(`${a.title} ${a.description}`);
      return words.every((w) => hay.includes(w));
    });
  }, [q, articles]);
  const [first, ...rest] = q ? [undefined, ...list] : list;
  return (
    <section className="py-20" data-section="articles">
      <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <nav className="flex flex-wrap gap-2" aria-label={pl ? 'Kategorie' : 'Categories'}>
            {categories.map((c) => (
              <Link key={c.key} href={c.href} scroll={false} aria-current={active === c.key ? 'page' : undefined} className={`relative rounded-full px-4 py-2 text-sm font-semibold transition-colors ${active === c.key ? 'text-white' : 'text-ink hover:bg-paper'}`}>
                {active === c.key && <span className="a-fade absolute inset-0 rounded-full bg-ink" />}
                <span className="relative">{c.label}</span>
              </Link>
            ))}
          </nav>
          <label className="relative block w-full lg:w-80">
            <span className="sr-only">{pl ? 'Szukaj w publikacjach' : 'Search articles'}</span>
            <svg viewBox="0 0 24 24" className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              onBlur={() => q && track('search', { search_term: q, results: list.length })}
              placeholder={pl ? 'Szukaj, np. GPSR, znak towarowy…' : 'Search, e.g. GPSR, trademark…'}
              className="w-full rounded-full border border-ice bg-paper/60 py-3 pl-12 pr-4 text-sm text-ink outline-none transition-colors focus:border-blue focus:bg-white"
            />
          </label>
        </div>
        {q && (
          <p className="mt-6 text-sm text-muted" role="status">
            {pl ? `Wyniki: ${list.length}` : `Results: ${list.length}`}
          </p>
        )}
          <div key={`${active}-${q ? 'q' : ''}`} className="a-enter" style={{ '--ay': '14px', '--ab': '0px', '--ad': '0.35s' } as React.CSSProperties}>
            {first && (
              <Link href={href(locale, 'insights', first.slug)} className="group mt-10 grid overflow-hidden rounded-[32px] bg-paper hover:bg-white hover:shadow-[0_24px_60px_-36px_rgb(26_60_88/0.45)] md:grid-cols-2">
                <div className="aspect-[16/11] overflow-hidden bg-ice md:aspect-auto">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  {first.image && <img src={asset(first.image)} srcSet={mediaSrcSet(first.image)} sizes="(max-width: 768px) 100vw, 640px" alt="" className="size-full object-cover transition-transform duration-[1.4s] ease-[var(--ease-out-expo)] group-hover:scale-105" />}
                </div>
                <div className="flex flex-col justify-center p-8 lg:p-12">
                  <p className="kicker text-blue">{t.section.latest}</p>
                  <h2 className="display mt-4 text-3xl lg:text-4xl">{first.title}</h2>
                  <p className="mt-4 text-muted">{first.description}</p>
                  <p className="mt-6 text-sm text-muted">
                    {first.dateLabel} · {first.minutes} {t.section.minRead}
                  </p>
                  <p className="mt-6 inline-flex items-center gap-2 font-semibold text-blue">
                    {t.cta.read} <Arrow size={16} className="transition-transform group-hover:translate-x-1" />
                  </p>
                </div>
              </Link>
            )}
            {list.length === 0 && (
              <div className="mt-10 rounded-[24px] border border-dashed border-ice p-10 text-center">
                <p className="font-semibold text-ink">{pl ? 'Brak publikacji dla tego zapytania.' : 'No articles match your search.'}</p>
                <p className="mt-2 text-sm text-muted">{pl ? 'Spróbuj innego słowa albo zapytaj nas bezpośrednio.' : 'Try another word or ask us directly.'}</p>
                <Link href={href(locale, 'contact')} className="mt-5 inline-flex items-center gap-2 font-semibold text-blue">
                  {t.cta.book} <Arrow size={16} />
                </Link>
              </div>
            )}
            <div className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {rest.map((a) =>
                a ? (
                  <Link key={a.slug} href={href(locale, 'insights', a.slug)} className="group flex flex-col overflow-hidden rounded-[24px] bg-paper hover:bg-white hover:shadow-[0_24px_60px_-36px_rgb(26_60_88/0.45)] transition-all hover:-translate-y-1 hover:shadow-[0_24px_60px_-34px_rgb(26_60_88/0.5)]">
                    <div className="aspect-[16/10] overflow-hidden bg-ice">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      {a.image && <img src={asset(a.image)} srcSet={mediaSrcSet(a.image)} sizes="(max-width: 768px) 100vw, 420px" alt="" className="size-full object-cover transition-transform duration-[1.2s] group-hover:scale-105" loading="lazy" />}
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <p className="text-xs text-muted">
                        {a.dateLabel} · {a.minutes} min
                      </p>
                      <h3 className="mt-3 font-bold leading-snug text-ink">{a.title}</h3>
                    </div>
                  </Link>
                ) : null,
              )}
            </div>
          </div>
      </div>
    </section>
  );
}
