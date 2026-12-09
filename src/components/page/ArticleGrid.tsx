'use client';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { href, type Locale } from '@/i18n/config';
import { ui } from '@/i18n/ui';

export type ArticleCard = { slug: string; title: string; description: string; date: string; dateLabel: string; image?: string; minutes: number };
import { asset } from '@/lib/site';
import { Arrow } from '../icons/Icon';

const TOPICS = [
  { key: 'all', re: /./ },
  { key: 'marka', re: /mark|brand|znak|trademark|własności|intellectual|podrób|counterfeit|EAN|konkurenc|competition/i },
  { key: 'epr', re: /EPR|GPSR|dokumentac|documentation|produkt|product|TEMU|eMAG/i },
  { key: 'nis2', re: /NIS2|UKSC|cyber/i },
  { key: 'umowy', re: /umow|contract|regulamin|terms|SLA|opini|review/i },
  { key: 'firma', re: /spółk|compan|VAT|JDG|CIT|windyk|debt|UG|GmbH|blokada|block|suspen/i },
] as const;

export function ArticleGrid({ articles, locale }: { articles: ArticleCard[]; locale: Locale }) {
  const t = ui(locale);
  const [topic, setTopic] = useState('all');
  const list = useMemo(() => articles.filter((a) => TOPICS.find((t) => t.key === topic)!.re.test(a.title)), [topic, articles]);
  const [first, ...rest] = list;
  return (
    <section className="py-20" data-section="articles">
      <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Topics">
          {TOPICS.map((tp) => (
            <button key={tp.key} role="tab" aria-selected={topic === tp.key} onClick={() => setTopic(tp.key)} className={`relative rounded-full px-4 py-2 text-sm font-semibold transition-colors ${topic === tp.key ? 'text-white' : 'text-ink hover:bg-paper'}`}>
              {topic === tp.key && <motion.span layoutId="topic-pill" className="absolute inset-0 rounded-full bg-ink" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
              <span className="relative">{t.pages.insights.topics[tp.key]}</span>
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={topic} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
            {first && (
              <Link href={href(locale, 'insights', first.slug)} className="group mt-10 grid overflow-hidden rounded-[32px] border border-ice bg-white md:grid-cols-2">
                <div className="aspect-[16/11] overflow-hidden bg-ice md:aspect-auto">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  {first.image && <img src={asset(first.image)} alt="" className="size-full object-cover transition-transform duration-[1.4s] ease-[var(--ease-out-expo)] group-hover:scale-105" />}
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
            <div className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {rest.map((a) => (
                <Link key={a.slug} href={href(locale, 'insights', a.slug)} className="group flex flex-col overflow-hidden rounded-[24px] border border-ice bg-white transition-all hover:-translate-y-1 hover:shadow-[0_24px_60px_-34px_rgb(26_60_88/0.5)]">
                  <div className="aspect-[16/10] overflow-hidden bg-ice">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    {a.image && <img src={asset(a.image)} alt="" className="size-full object-cover transition-transform duration-[1.2s] group-hover:scale-105" loading="lazy" />}
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-xs text-muted">
                      {a.dateLabel} · {a.minutes} min
                    </p>
                    <h3 className="mt-3 font-bold leading-snug text-ink">{a.title}</h3>
                  </div>
                </Link>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
