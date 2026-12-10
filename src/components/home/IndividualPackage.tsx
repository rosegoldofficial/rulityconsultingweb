'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { href, type Locale } from '@/i18n/config';
import { INDIVIDUAL_GROUPS } from '@/lib/individual';
import { track } from '@/lib/tracking';
import { ArrowUpRight } from '../icons/Icon';

/** Pakiet Individual: klient zaznacza usługi, a wybór przechodzi na stronę kontaktu (?pakiet=individual&uslugi=…). */
export function IndividualPackage({ locale }: { locale: Locale }) {
  const pl = locale === 'pl';
  const router = useRouter();
  const [sel, setSel] = useState<string[]>([]);
  const toggle = (id: string) => setSel((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  const go = () => {
    track('package_individual', { services: sel.join(','), count: sel.length });
    router.push(`${href(locale, 'contact')}?pakiet=individual&uslugi=${sel.join(',')}`);
  };

  return (
    <div className="mt-4 rounded-[28px] border border-ice bg-white p-6 sm:p-8 lg:mt-2" data-section="package_individual">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-xl">
          <span className="inline-flex items-center gap-2 text-sm font-semibold text-blue">
            <span className="size-1.5 rounded-full bg-current" /> {pl ? 'Pakiet' : 'Package'}
          </span>
          <p className="mt-4 font-serif text-[2.6rem] leading-none text-ink">Individual</p>
          <p className="mt-3 text-sm text-muted">
            {pl ? 'Złóż zakres sam: zaznacz usługi, których potrzebujesz, a przygotujemy wycenę.' : 'Build your own scope: tick the services you need and we will prepare a quote.'}
          </p>
        </div>
        <button
          type="button"
          onClick={go}
          disabled={!sel.length}
          className="inline-flex items-center gap-3 rounded-full bg-ink px-6 py-3.5 font-semibold text-white transition-colors hover:bg-blue disabled:cursor-not-allowed disabled:bg-ink/25"
        >
          {pl ? 'Zapytaj o pakiet Individual' : 'Ask about Individual'}
          {sel.length > 0 && <span className="grid min-w-6 place-items-center rounded-full bg-white/20 px-1.5 text-xs tabular">{sel.length}</span>}
          <ArrowUpRight size={18} />
        </button>
      </div>

      <div className="mt-7 space-y-5 border-t border-ice pt-6">
        {INDIVIDUAL_GROUPS.map((g) => (
          <fieldset key={g.id}>
            <legend className="text-xs font-semibold text-muted">{g[locale]}</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {g.items.map((it) => {
                const on = sel.includes(it.id);
                return (
                  <label
                    key={it.id}
                    className={`inline-flex cursor-pointer select-none items-center gap-2 rounded-full border px-3 py-1.5 text-sm transition-colors ${
                      on ? 'border-ink bg-ink text-white' : 'border-ice bg-paper text-ink hover:border-ink/30'
                    }`}
                  >
                    <input type="checkbox" checked={on} onChange={() => toggle(it.id)} className="size-3.5 accent-blue" />
                    {it[locale]}
                  </label>
                );
              })}
            </div>
          </fieldset>
        ))}
      </div>
    </div>
  );
}
