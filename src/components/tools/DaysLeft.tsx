'use client';
import { useEffect, useState } from 'react';

/** Liczba dni do daty, liczona w przeglądarce (strona jest statyczna, więc nie może być wyliczona przy budowaniu). */
export function DaysLeft({ date, locale, className }: { date: string; locale: 'pl' | 'en'; className?: string }) {
  const [d, setD] = useState<number | null>(null);
  useEffect(() => {
    const t = new Date(`${date}T00:00:00`).getTime();
    setD(Math.ceil((t - Date.now()) / 86400000));
  }, [date]);
  if (d === null) return null;
  const pl = locale === 'pl';
  const txt = d > 1 ? (pl ? `za ${d} dni` : `in ${d} days`) : d === 1 ? (pl ? 'jutro' : 'tomorrow') : d === 0 ? (pl ? 'dziś' : 'today') : pl ? 'obowiązuje' : 'in force';
  return <span className={className}>{txt}</span>;
}

type DL = { date: string; title: string; dateLabel: string; text: string; tag: string; who: string; link?: string };

/**
 * Sekcja „Następny termin”: duża karta z licznikiem dni, opisem i dwoma kolejnymi terminami.
 * Najbliższy termin liczony w przeglądarce (strona jest statyczna); przy budowaniu pokazujemy stan z dnia budowy.
 */
export function NextDeadline({ items, locale, href, initial }: { items: DL[]; locale: 'pl' | 'en'; href: string; initial: number }) {
  const [idx, setIdx] = useState(initial);
  const [days, setDays] = useState<number | null>(null);
  useEffect(() => {
    const today = new Date().toISOString().slice(0, 10);
    const i = items.findIndex((x) => x.date >= today);
    setIdx(i);
    if (i >= 0) setDays(Math.ceil((new Date(`${items[i].date}T00:00:00`).getTime() - Date.now()) / 86400000));
  }, [items]);
  const pl = locale === 'pl';
  if (idx < 0 || !items[idx]) return null;
  const next = items[idx];
  const later = items.slice(idx + 1, idx + 3);
  return (
    <div className="bg-ink-gradient grain relative overflow-hidden rounded-[40px] text-white md:rounded-[56px]">
      <div className="grid-lines absolute inset-0 opacity-50" aria-hidden />
      <div className="relative grid gap-10 px-6 py-12 md:px-12 lg:grid-cols-[0.9fr_1.4fr] lg:gap-16 lg:px-16 lg:py-16">
        <div className="flex flex-col justify-between">
          <p className="kicker text-kicker">{pl ? 'Kalendarz przepisów · następny termin' : 'Regulatory calendar · next deadline'}</p>
          <div className="mt-6">
            <p className="display text-[clamp(4.5rem,11vw,9rem)] leading-[0.85]">
              {days ?? '–'}
              <span className="ml-3 align-top text-[0.32em] text-kicker">{pl ? (days === 1 ? 'dzień' : 'dni') : days === 1 ? 'day' : 'days'}</span>
            </p>
            <p className="mt-4 text-lg text-ice">{next.dateLabel}</p>
          </div>
        </div>
        <div>
          <span className="inline-flex rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-kicker">{next.tag}</span>
          <h2 className="display mt-4 text-3xl md:text-4xl">{next.title}</h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-ice">{next.text}</p>
          <p className="mt-3 text-sm text-ice/80">
            {pl ? 'Kogo dotyczy:' : 'Who it affects:'} <span className="font-semibold text-white">{next.who}</span>
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={href} data-track="next_deadline" className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-ink hover:bg-paper">
              {pl ? 'Zobacz cały kalendarz' : 'See the full calendar'} →
            </a>
            {next.link && (
              <a href={next.link} data-track="next_deadline_prepare" className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-3 text-sm font-semibold text-white hover:border-white/60">
                {pl ? 'Jak się przygotować' : 'How to prepare'}
              </a>
            )}
          </div>
          {later.length > 0 && (
            <div className="mt-10 grid gap-3 border-t border-white/15 pt-6 sm:grid-cols-2">
              {later.map((l) => (
                <a key={l.date + l.title} href={href} className="group rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition-colors hover:bg-white/[0.08]">
                  <span className="text-xs text-kicker">
                    {l.dateLabel} · <DaysLeft date={l.date} locale={locale} />
                  </span>
                  <span className="mt-1 block font-semibold">{l.title}</span>
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
