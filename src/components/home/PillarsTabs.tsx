'use client';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import type { Pillar } from '@/lib/content';
import { href, type Locale } from '@/i18n/config';
import { ui } from '@/i18n/ui';
import { Icon, ArrowUpRight, Arrow } from '../icons/Icon';

type Item = { slug: string; name: string; excerpt: string; icon: string };
type P = { key: Pillar; slug: string; name: string; lead: string; icon: string; number: string; items: Item[] };

/** Filary oferty: lista po lewej (styl OFFICIAL – numery i linie), usługi po prawej (karty MODERN). */
export function PillarsTabs({ pillars, locale }: { pillars: P[]; locale: Locale }) {
  const t = ui(locale);
  const [active, setActive] = useState(0);
  const p = pillars[active];
  return (
    <div className="mt-16 grid gap-8 lg:grid-cols-[0.9fr_1.6fr] lg:gap-14">
      <div className="lg:sticky lg:top-28 lg:self-start">
        <div role="tablist" aria-label={t.section.serviceAreas}>
        {pillars.map((pl, i) => (
          <button
            key={pl.key}
            role="tab"
            id={`tab-${pl.key}`}
            aria-controls="pillar-panel"
            aria-selected={active === i}
            onClick={() => setActive(i)}
            onMouseEnter={() => setActive(i)}
            className={`group relative flex w-full items-center gap-5 border-t py-6 text-left transition-colors ${active === i ? 'border-ink' : 'border-ice hover:border-ink/40'}`}
          >
            {active === i && <motion.span layoutId="pillar-line" className="absolute -top-px left-0 h-[2px] w-full bg-blue" />}
            <span className={`font-serif text-sm ${active === i ? 'text-blue' : 'text-muted'}`}>{pl.number}</span>
            <span className={`flex-1 text-2xl font-bold tracking-[-0.02em] transition-colors md:text-[1.7rem] ${active === i ? 'text-ink' : 'text-muted group-hover:text-ink'}`}>{pl.name}</span>
            <ArrowUpRight size={22} className={`transition-all duration-500 ${active === i ? 'rotate-45 text-blue' : 'text-ink/30'}`} />
          </button>
        ))}
        </div>
        <div className="border-t border-ice pt-6">
          <Link href={href(locale, 'services')} className="inline-flex items-center gap-2 font-semibold text-blue">
            {t.nav.mega.all} <Arrow size={16} />
          </Link>
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={p.key}
          role="tabpanel"
          id="pillar-panel"
          aria-labelledby={`tab-${p.key}`}
          initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, y: -10, filter: 'blur(6px)' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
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
              <motion.div key={s.slug} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 + i * 0.04, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}>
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
              </motion.div>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
