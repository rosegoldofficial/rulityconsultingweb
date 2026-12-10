import Link from 'next/link';
import type { ReactNode } from 'react';
import { Sygnet } from '../ui/Logo';
import { SplitWords } from '../motion/SplitWords';
import { breadcrumbLd, jsonLd } from '@/lib/seo';
import { href, type Locale } from '@/i18n/config';
import { ui } from '@/i18n/ui';

export type Crumb = { name: string; path: string };

/** Granatowy panel nagłówka podstrony (MODERN) z okruszkami i szeryfowym tytułem (OFFICIAL). */
export function PageHero({
  locale,
  crumbs,
  kicker,
  title,
  lead,
  children,
  aside,
  size = 'md',
}: {
  locale: Locale;
  crumbs: Crumb[];
  kicker?: ReactNode;
  title: string;
  lead?: ReactNode;
  children?: ReactNode;
  aside?: ReactNode;
  size?: 'md' | 'lg';
}) {
  const t = ui(locale);
  const all = [{ name: t.home, path: href(locale, 'home') }, ...crumbs];
  // etykieta nad tytułem tylko wtedy, gdy nie powtarza nazwy strony z okruszków
  const showKicker = !!kicker && !(typeof kicker === 'string' && crumbs.some((c) => c.name.toLowerCase() === kicker.toLowerCase()));
  return (
    <section data-section="page_hero" className={`bg-ink-hero grain relative isolate overflow-hidden rounded-b-[40px] pt-36 text-white md:rounded-b-[56px] ${size === 'lg' ? 'pb-36 lg:pb-44' : 'pb-20 lg:pb-28'}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbLd(all))} />
      <div className="grid-lines absolute inset-0" aria-hidden />
      <div aria-hidden className="absolute -left-32 top-10 size-[420px] rounded-full bg-[radial-gradient(closest-side,rgb(37_99_235/0.40),transparent)] scale-150" />
      <Sygnet variant="white" className="pointer-events-none absolute -right-24 -top-16 hidden h-[560px] w-auto rotate-[14.88deg] opacity-[0.05] md:block" />
      <div className={`relative mx-auto grid max-w-[1320px] gap-12 px-6 lg:px-10 ${aside ? 'lg:grid-cols-[1.4fr_1fr] lg:items-end' : ''}`}>
        <div>
          <div className="anim-rise">
            <nav aria-label={t.section.breadcrumbs} className="flex flex-wrap items-center gap-2 text-sm text-ice/80">
              {all.map((c, i) => (
                <span key={c.path} className="flex items-center gap-2">
                  {i < all.length - 1 ? (
                    <Link href={c.path} className="inline-block py-2 hover:text-white">
                      {c.name}
                    </Link>
                  ) : (
                    <span className="text-white" aria-current="page">
                      {c.name}
                    </span>
                  )}
                  {i < all.length - 1 && <span aria-hidden className="text-white/25">/</span>}
                </span>
              ))}
            </nav>
          </div>
          {showKicker && (
            <div className="anim-rise" style={{ animationDelay: '0.05s' }}>
              <div className="kicker mt-10 flex items-center gap-3 text-kicker">{kicker}</div>
            </div>
          )}
          <h1 className={`display ${showKicker ? 'mt-5' : 'mt-10'} max-w-4xl text-balance ${title.length > 70 ? 'text-[clamp(2rem,3.6vw,3.2rem)]' : title.length > 40 ? 'text-[clamp(2.2rem,4.4vw,3.9rem)]' : 'text-[clamp(2.4rem,5.4vw,4.6rem)]'}`}>
            <SplitWords text={title} accentClass="text-kicker" />
          </h1>
          {lead && (
            <div className="anim-lift" style={{ animationDelay: '0.25s' }}>
              <div className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-ice">{lead}</div>
            </div>
          )}
          {children && (
            <div className="anim-rise" style={{ animationDelay: '0.35s' }}>
              <div className="mt-10">{children}</div>
            </div>
          )}
        </div>
        {aside && <div className="anim-rise" style={{ animationDelay: '0.3s' }}>{aside}</div>}
      </div>
    </section>
  );
}
