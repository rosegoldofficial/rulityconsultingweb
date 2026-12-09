'use client';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import { useMemo, useState } from 'react';
import { href, type Locale } from '@/i18n/config';
import { track } from '@/lib/tracking';
import { Flag } from '../ui/Flag';
import { Icon, Arrow } from '../icons/Icon';

export type CheckerCountry = { slug: string; name: string; flag: string | null; iso: string };
type Product = 'packaging' | 'weee' | 'batteries' | 'textiles' | 'furniture' | 'other';
type Channel = 'shop' | 'marketplace' | 'b2b';

const T = {
  pl: {
    steps: ['Rynki', 'Produkty', 'Sprzedaż'],
    q1: 'Do których krajów UE wysyłasz towar?', q1h: 'Zaznacz wszystkie kraje, do których trafia towar do klientów.',
    q2: 'Co sprzedajesz?', q2h: 'Opakowania wysyłkowe dotyczą prawie każdego sklepu.',
    q3: 'Jak sprzedajesz?', q3h: 'Kanał sprzedaży wpływa na to, kto i co sprawdza.',
    products: { packaging: 'Towary w opakowaniach / wysyłka paczek', weee: 'Elektronika i sprzęt elektryczny', batteries: 'Baterie (także w urządzeniach)', textiles: 'Odzież, tekstylia, obuwie', furniture: 'Meble i wyposażenie', other: 'Inne produkty' },
    channels: { shop: 'Własny sklep internetowy (B2C)', marketplace: 'Marketplace: Amazon, Allegro, Kaufland, eMAG, Temu…', b2b: 'Sprzedaż hurtowa / B2B' },
    next: 'Dalej', back: 'Wstecz', result: 'Pokaż wynik', restart: 'Zacznij od nowa', all: 'Zaznacz wszystkie', none: 'Wyczyść',
    resultKicker: 'Wstępny wynik', resultTitle: (n: number, s: number) => `${n} ${n === 1 ? 'kraj' : n < 5 ? 'kraje' : 'krajów'} · ${s} ${s === 1 ? 'obszar' : s < 5 ? 'obszary' : 'obszarów'} do sprawdzenia`,
    streams: { packaging: 'Rejestracja w systemie opakowań i raportowanie mas opakowań', weee: 'Rejestracja producenta elektroniki (WEEE)', batteries: 'Rejestracja w rejestrze baterii', textiles: 'EPR dla tekstyliów – w części krajów (np. Francja, Holandia, Węgry)', furniture: 'EPR dla mebli – w części krajów (np. Francja)' },
    ar: 'Upoważniony przedstawiciel – przy sprzedaży wysyłkowej z innego kraju UE zwykle wymagany dla elektroniki i baterii',
    mp: 'Marketplace może zablokować oferty bez numeru rejestracji EPR (np. LUCID w Niemczech, UIN we Francji)',
    guide: 'Przewodnik po kraju', other: 'Dla innych produktów obowiązki zależą od kategorii – omówimy je na konsultacji.',
    disclaimer: 'To wstępna, orientacyjna analiza na podstawie ogólnych zasad EPR w UE, a nie porada prawna. Zakres obowiązków zależy od produktu, roli w łańcuchu dostaw i progów krajowych – potwierdzimy go na bezpłatnej konsultacji.',
    cta: 'Umów bezpłatną konsultację', ctaLead: 'Prześlij nam wynik – przygotujemy listę rejestracji z terminami i kosztami.',
    pick: 'Wybierz co najmniej jedną opcję.',
  },
  en: {
    steps: ['Markets', 'Products', 'Sales'],
    q1: 'Which EU countries do you ship to?', q1h: 'Select every country where your goods reach customers.',
    q2: 'What do you sell?', q2h: 'Shipping packaging applies to almost every online store.',
    q3: 'How do you sell?', q3h: 'Your sales channel affects who checks what.',
    products: { packaging: 'Packaged goods / parcel shipping', weee: 'Electronics and electrical equipment', batteries: 'Batteries (also inside devices)', textiles: 'Clothing, textiles, footwear', furniture: 'Furniture and furnishings', other: 'Other products' },
    channels: { shop: 'Own online store (B2C)', marketplace: 'Marketplace: Amazon, Allegro, Kaufland, eMAG, Temu…', b2b: 'Wholesale / B2B' },
    next: 'Next', back: 'Back', result: 'Show result', restart: 'Start again', all: 'Select all', none: 'Clear',
    resultKicker: 'Preliminary result', resultTitle: (n: number, s: number) => `${n} ${n === 1 ? 'country' : 'countries'} · ${s} ${s === 1 ? 'area' : 'areas'} to check`,
    streams: { packaging: 'Packaging scheme registration and packaging weight reporting', weee: 'Electronics producer registration (WEEE)', batteries: 'Battery register registration', textiles: 'Textile EPR – in some countries (e.g. France, the Netherlands, Hungary)', furniture: 'Furniture EPR – in some countries (e.g. France)' },
    ar: 'Authorised representative – usually required for electronics and batteries when you sell at a distance from another EU country',
    mp: 'Marketplaces may block listings without an EPR registration number (e.g. LUCID in Germany, UIN in France)',
    guide: 'Country guide', other: 'For other products, obligations depend on the category – we will cover them in a consultation.',
    disclaimer: 'This is a preliminary, indicative check based on general EU EPR principles, not legal advice. The scope of obligations depends on the product, your role in the supply chain and national thresholds – we will confirm it in a free consultation.',
    cta: 'Book a free consultation', ctaLead: 'Send us your result – we will prepare a list of registrations with deadlines and costs.',
    pick: 'Select at least one option.',
  },
} as const;

/** Narzędzie „Sprawdź obowiązki EPR”: 3 pytania → lista obszarów do sprawdzenia w każdym kraju + CTA. */
export function EprChecker({ countries, locale }: { countries: CheckerCountry[]; locale: Locale }) {
  const t = T[locale];
  const [step, setStep] = useState(0);
  const [sel, setSel] = useState<string[]>([]);
  const [prod, setProd] = useState<Product[]>(['packaging']);
  const [chan, setChan] = useState<Channel[]>([]);
  const [error, setError] = useState(false);
  const toggle = <V,>(arr: V[], v: V, set: (x: V[]) => void) => set(arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);

  const valid = [sel.length > 0, prod.length > 0, chan.length > 0][Math.min(step, 2)];
  const go = (n: number) => {
    if (n > step && !valid) return setError(true);
    setError(false);
    if (n === 1 && step === 0) track('epr_check_start', { countries: sel.length });
    if (n === 3) track('epr_check_complete', { countries: sel.join('|'), products: prod.join('|'), channels: chan.join('|') });
    setStep(n);
  };

  const streams = useMemo(() => (['packaging', 'weee', 'batteries', 'textiles', 'furniture'] as const).filter((s) => prod.includes(s) || (s === 'batteries' && prod.includes('weee'))), [prod]);
  const chosen = countries.filter((c) => sel.includes(c.slug));
  const needsAr = prod.includes('weee') || prod.includes('batteries');

  const opt = (on: boolean) => `flex items-center gap-3 rounded-2xl border px-4 py-3 text-left text-sm font-medium transition-all ${on ? 'border-blue bg-blue/5 text-ink shadow-[0_0_0_1px_var(--color-blue)]' : 'border-ice bg-white text-ink hover:border-ink/30'}`;
  const check = (on: boolean) => (
    <span className={`grid size-5 shrink-0 place-items-center rounded-md border transition-colors ${on ? 'border-blue bg-blue text-white' : 'border-ink/25'}`} aria-hidden>
      {on && <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="m3.5 8.5 3 3 6-7" /></svg>}
    </span>
  );

  return (
    <div className="overflow-hidden rounded-[32px] border border-ice bg-white shadow-[0_40px_90px_-50px_rgb(26_60_88/0.55)]" data-section="epr_checker">
      {/* postęp */}
      <div className="bg-ink-gradient flex items-center gap-3 px-6 py-5 text-white sm:px-8">
        {t.steps.map((s, i) => (
          <div key={s} className="flex flex-1 items-center gap-3">
            <span className={`grid size-8 shrink-0 place-items-center rounded-full text-sm font-bold transition-colors ${i < step || step === 3 ? 'bg-kicker text-ink' : i === step ? 'bg-white text-ink' : 'bg-white/10 text-white/60'}`}>{i < step || step === 3 ? '✓' : i + 1}</span>
            <span className={`hidden text-sm font-semibold sm:inline ${i === step ? 'text-white' : 'text-white/60'}`}>{s}</span>
            {i < 2 && <span className="h-px flex-1 bg-white/15" aria-hidden />}
          </div>
        ))}
      </div>

      <div className="p-6 sm:p-8 lg:p-10">
        <AnimatePresence mode="wait">
          <motion.div key={step} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}>
            {step === 0 && (
              <fieldset>
                <legend className="display text-3xl text-ink">{t.q1}</legend>
                <p className="mt-2 text-sm text-muted">{t.q1h}</p>
                <div className="mt-4 flex gap-4 text-sm font-semibold">
                  <button type="button" className="text-blue" onClick={() => setSel(countries.map((c) => c.slug))}>{t.all}</button>
                  <button type="button" className="text-muted" onClick={() => setSel([])}>{t.none}</button>
                </div>
                <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
                  {countries.map((c) => {
                    const on = sel.includes(c.slug);
                    return (
                      <button key={c.slug} type="button" aria-pressed={on} onClick={() => toggle(sel, c.slug, setSel)} className={opt(on)}>
                        <Flag code={c.flag} size={22} />
                        <span className="truncate">{c.name}</span>
                      </button>
                    );
                  })}
                </div>
              </fieldset>
            )}
            {step === 1 && (
              <fieldset>
                <legend className="display text-3xl text-ink">{t.q2}</legend>
                <p className="mt-2 text-sm text-muted">{t.q2h}</p>
                <div className="mt-6 grid gap-2 sm:grid-cols-2">
                  {(Object.keys(t.products) as Product[]).map((k) => {
                    const on = prod.includes(k);
                    return (
                      <button key={k} type="button" aria-pressed={on} onClick={() => toggle(prod, k, setProd)} className={opt(on)}>
                        {check(on)} {t.products[k]}
                      </button>
                    );
                  })}
                </div>
              </fieldset>
            )}
            {step === 2 && (
              <fieldset>
                <legend className="display text-3xl text-ink">{t.q3}</legend>
                <p className="mt-2 text-sm text-muted">{t.q3h}</p>
                <div className="mt-6 grid gap-2">
                  {(Object.keys(t.channels) as Channel[]).map((k) => {
                    const on = chan.includes(k);
                    return (
                      <button key={k} type="button" aria-pressed={on} onClick={() => toggle(chan, k, setChan)} className={opt(on)}>
                        {check(on)} {t.channels[k]}
                      </button>
                    );
                  })}
                </div>
              </fieldset>
            )}
            {step === 3 && (
              <div>
                <p className="kicker text-blue">{t.resultKicker}</p>
                <h3 className="display mt-3 text-3xl text-ink">{t.resultTitle(chosen.length, streams.length + (needsAr ? 1 : 0) + (chan.includes('marketplace') ? 1 : 0))}</h3>
                <div className="mt-8 grid gap-4 lg:grid-cols-2">
                  {chosen.map((c) => (
                    <div key={c.slug} className="rounded-[24px] border border-ice p-5">
                      <div className="flex items-center justify-between gap-3">
                        <p className="flex items-center gap-3 font-semibold text-ink">
                          <Flag code={c.flag} size={26} /> {c.name}
                        </p>
                        <Link href={href(locale, 'epr', c.slug)} className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue" data-track="epr_check_guide">
                          {t.guide} <Arrow size={14} />
                        </Link>
                      </div>
                      <ul className="mt-4 space-y-2 text-sm text-ink">
                        {streams.map((s) => (
                          <li key={s} className="flex gap-2.5">
                            <Icon name="checklista" size={18} className="mt-0.5 shrink-0 text-blue" /> {t.streams[s]}
                          </li>
                        ))}
                        {needsAr && (
                          <li className="flex gap-2.5">
                            <Icon name="przedstawiciel" size={18} className="mt-0.5 shrink-0 text-blue" /> {t.ar}
                          </li>
                        )}
                        {chan.includes('marketplace') && (
                          <li className="flex gap-2.5">
                            <Icon name="marketplace" size={18} className="mt-0.5 shrink-0 text-blue" /> {t.mp}
                          </li>
                        )}
                      </ul>
                    </div>
                  ))}
                </div>
                {prod.includes('other') && <p className="mt-4 text-sm text-muted">{t.other}</p>}
                <p className="mt-6 flex gap-3 rounded-2xl bg-paper p-4 text-xs leading-relaxed text-muted">
                  <Icon name="informacja" size={18} className="shrink-0 text-ink" /> {t.disclaimer}
                </p>
                <div className="bg-ink-gradient mt-6 flex flex-col gap-4 rounded-[24px] p-6 text-white sm:flex-row sm:items-center sm:justify-between">
                  <p className="max-w-md text-sm text-ice">{t.ctaLead}</p>
                  <Link href={href(locale, 'contact')} data-track="epr_check_cta" className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-ink hover:bg-paper">
                    {t.cta} <Arrow size={16} />
                  </Link>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {error && <p className="mt-4 text-sm font-medium text-red-600" role="alert">{t.pick}</p>}

        <div className="mt-8 flex items-center justify-between border-t border-ice pt-6">
          {step > 0 ? (
            <button type="button" onClick={() => go(step === 3 ? 0 : step - 1)} className="inline-flex items-center gap-2 text-sm font-semibold text-ink">
              <Arrow size={16} className="rotate-180" /> {step === 3 ? t.restart : t.back}
            </button>
          ) : (
            <span className="text-sm text-muted">{sel.length > 0 && `${sel.length} ✓`}</span>
          )}
          {step < 3 && (
            <button type="button" onClick={() => go(step + 1)} className="inline-flex items-center gap-2 rounded-full bg-blue px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-600">
              {step === 2 ? t.result : t.next} <Arrow size={16} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
