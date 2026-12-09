import Link from 'next/link';
import { Switcher } from '../motion/Switcher';
import type { Pillar } from '@/lib/content';
import { href, type Locale } from '@/i18n/config';
import { ui } from '@/i18n/ui';
import { Icon, ArrowUpRight, Arrow } from '../icons/Icon';

type Item = { slug: string; name: string; excerpt: string; icon: string };
type P = { key: Pillar; slug: string; name: string; lead: string; icon: string; number: string; items: Item[] };

/** Filary oferty: lista po lewej (styl OFFICIAL – numery i linie), usługi po prawej (karty MODERN). */
export function PillarsTabs({ pillars, locale }: { pillars: P[]; locale: Locale }) {
  const t = ui(locale);
  return (
    <Switcher count={pillars.length} hover className="mt-16 grid gap-8 lg:grid-cols-[0.9fr_1.6fr] lg:gap-14">
      <div className="lg:sticky lg:top-28 lg:self-start">
        <div role="tablist" aria-label={t.section.serviceAreas}>
        {pillars.map((pl, i) => (
          <button
            key={pl.key}
            role="tab"
            id={`tab-${pl.key}`}
            aria-controls={`panel-${pl.key}`}
            aria-selected={i === 0}
            data-sw-tab={i}
            data-on={i === 0 ? '' : undefined}
            className="group relative flex w-full items-center gap-5 border-t border-ice py-6 text-left transition-colors hover:border-ink/40 data-on:border-ink"
          >
            <span className="a-line absolute -top-px left-0 hidden h-[2px] w-full bg-blue group-data-on:block" />
            <span className="font-serif text-sm text-muted group-data-on:text-blue">{pl.number}</span>
            <span className="flex-1 text-2xl font-bold tracking-[-0.02em] text-muted transition-colors group-hover:text-ink group-data-on:text-ink md:text-[1.7rem]">{pl.name}</span>
            <ArrowUpRight size={22} className="text-ink/30 transition-all duration-500 group-data-on:rotate-45 group-data-on:text-blue" />
          </button>
        ))}
        </div>
        <div className="border-t border-ice pt-6">
          <Link href={href(locale, 'services')} className="inline-flex items-center gap-2 font-semibold text-blue">
            {t.nav.mega.all} <Arrow size={16} />
          </Link>
        </div>
      </div>

      {pillars.map((p, pi) => (
      <div key={p.key} role="tabpanel" id={`panel-${p.key}`} aria-labelledby={`tab-${p.key}`} data-sw-panel={pi} data-on={pi === 0 ? '' : undefined} className="a-enter">
          <div className="bg-ink-gradient relative overflow-hidden rounded-[28px] p-8 text-white">
            <div className="grid-lines absolute inset-0 opacity-70" aria-hidden />
            <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-4">
                <span className="grid size-14 place-items-center rounded-2xl bg-white/10">
                  <Icon name={p.icon} size={30} className="text-white" fill="rgb(147 185 245 / 0.5)" />
                </span>
                <p className="max-w-md text-ice">{p.lead}</p>
              </div>
              <Link href={href(locale, 'offer', p.slug)} className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-ink">
                {t.section.exploreArea} <ArrowUpRight size={16} className="transition-transform group-hover:rotate-45" />
              </Link>
            </div>
          </div>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {p.items.map((s, i) => (
              <div key={s.slug} className="a-enter" style={{ '--ay': '14px', '--ab': '0px', '--adelay': `${0.05 + i * 0.04}s` } as React.CSSProperties}>
                <Link href={href(locale, 'services', s.slug)} className="spotlight group flex h-full gap-4 rounded-[20px] border border-ice bg-white p-5 transition-all duration-300 hover:border-blue/40 hover:shadow-[0_20px_50px_-30px_rgb(26_60_88/0.45)]" data-track="pillar_service">
                  <Icon name={s.icon} size={34} className="shrink-0 text-ink" />
                  <span>
                    <span className="flex items-center gap-2 font-semibold text-ink">
                      {s.name}
                      <Arrow size={14} className="-translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                    </span>
                    <span className="mt-1 block text-sm leading-relaxed text-muted">{s.excerpt}</span>
                  </span>
                </Link>
              </div>
            ))}
          </div>
      </div>
      ))}
    </Switcher>
  );
}
