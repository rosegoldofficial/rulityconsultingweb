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

/** Najbliższy termin z listy (wybierany w przeglądarce według dzisiejszej daty). */
export function NextDeadline({ items, locale, href }: { items: { date: string; title: string; dateLabel: string }[]; locale: 'pl' | 'en'; href: string }) {
  const [next, setNext] = useState<(typeof items)[number] | null>(null);
  useEffect(() => {
    const today = new Date().toISOString().slice(0, 10);
    setNext(items.find((i) => i.date >= today) ?? null);
  }, [items]);
  const pl = locale === 'pl';
  if (!next) return null;
  return (
    <a href={href} data-track="next_deadline" className="a-fade group flex flex-wrap items-center gap-x-4 gap-y-2 rounded-full border border-ice bg-white py-2 pl-2 pr-5 text-sm shadow-[0_18px_40px_-28px_rgb(26_60_88/0.5)] transition-colors hover:border-blue/40">
      <span className="rounded-full bg-blue px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-white">{pl ? 'Następny termin' : 'Next deadline'}</span>
      <span className="font-semibold text-ink">{next.title}</span>
      <span className="text-muted">
        {next.dateLabel} · <DaysLeft date={next.date} locale={locale} className="font-semibold text-blue" />
      </span>
      <span aria-hidden className="text-blue transition-transform group-hover:translate-x-1">→</span>
    </a>
  );
}
