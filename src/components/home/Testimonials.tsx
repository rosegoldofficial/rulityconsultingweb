'use client';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import type { Reference } from '@/lib/content';
import { href, type Locale } from '@/i18n/config';
import { ui } from '@/i18n/ui';
import { Arrow } from '../icons/Icon';

/** Karuzela rekomendacji: duży cytat szeryfowy (OFFICIAL) na jasnym tle, automatyczne przełączanie. */
export function Testimonials({ items, locale }: { items: Pick<Reference, 'slug' | 'company' | 'person' | 'role' | 'quote' | 'facts'>[]; locale: Locale }) {
  const t = ui(locale).section;
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const r = items[i];
  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => setI((v) => (v + 1) % items.length), 7000);
    return () => clearTimeout(t);
  }, [i, paused, items.length]);

  const short = r.quote.find((q) => q.length > 80 && q.length < 260) ?? r.quote[0];

  return (
    <div className="mt-16 grid gap-10 lg:grid-cols-[1.6fr_1fr]" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="relative min-h-[320px]">
        <span aria-hidden className="absolute -left-2 -top-10 font-serif text-[9rem] leading-none text-blue/15">“</span>
        <AnimatePresence mode="wait">
          <motion.figure key={r.slug} initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} exit={{ opacity: 0, y: -10, filter: 'blur(8px)' }} transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}>
            <blockquote className="display relative text-[clamp(1.45rem,2.3vw,2.05rem)] leading-[1.25] text-ink">{short}</blockquote>
            <figcaption className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
              <span className="grid size-14 place-items-center rounded-full bg-ink font-serif text-xl text-white">{r.company.slice(0, 1)}</span>
              <span>
                <span className="block font-semibold text-ink">{r.person || r.company}</span>
                <span className="block text-sm text-muted">
                  {r.role}
                  {r.role && ', '}
                  {r.company}
                </span>
              </span>
              <Link href={href(locale, 'clients', r.slug)} className="ml-auto inline-flex items-center gap-2 text-sm font-semibold text-blue">
                {t.fullReference} <Arrow size={14} />
              </Link>
            </figcaption>
          </motion.figure>
        </AnimatePresence>
      </div>
      <div className="flex flex-col gap-2">
        {items.map((it, k) => (
          <button key={it.slug} onClick={() => setI(k)} className={`group relative overflow-hidden rounded-2xl border px-5 py-4 text-left transition-colors ${k === i ? 'border-ink bg-ink text-white' : 'border-ice bg-white text-ink hover:border-ink/30'}`} aria-current={k === i}>
            <span className="block text-sm font-semibold">{it.company}</span>
            <span className={`block text-xs ${k === i ? 'text-ice' : 'text-muted'}`}>{it.facts[0]?.value}</span>
            {k === i && !paused && <motion.span className="absolute bottom-0 left-0 h-[2px] bg-kicker" initial={{ width: '0%' }} animate={{ width: '100%' }} transition={{ duration: 7, ease: 'linear' }} />}
          </button>
        ))}
      </div>
    </div>
  );
}
