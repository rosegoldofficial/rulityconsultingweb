'use client';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { track } from '@/lib/tracking';

type Pkg = { id: string; name: string; audience: string; response: string };

const T = {
  pl: {
    kicker: 'Kalkulator pakietu', title: 'Który pakiet do Ciebie pasuje?', lead: 'Odpowiedz na kilka pytań – podpowiemy pakiet i powiemy dlaczego. Cenę ustalamy indywidualnie.',
    countries: 'Na ilu rynkach UE sprzedajesz?', revenue: 'Roczne przychody firmy', response: 'Jak szybko potrzebujesz odpowiedzi?', docs: 'Na ilu rynkach potrzebujesz regulaminów i dokumentów?',
    marketplace: 'Potrzebuję ochrony marki na marketplace', adviser: 'Chcę stałego, dedykowanego opiekuna',
    revenues: ['do 5 mln zł', '5–20 mln zł', 'powyżej 20 mln zł'], responses: ['72 h', '48 h', '24 h'], docsOpts: ['tylko Polska', 'do 5 rynków', 'więcej rynków'],
    rec: 'Rekomendujemy pakiet', why: 'Dlaczego:', cta: 'Zapytaj o pakiet',
    reasons: { countries: (n: number) => `${n} ${n === 1 ? 'rynek' : n < 5 ? 'rynki' : 'rynków'} z rejestracjami EPR`, revenue: 'skala przychodów', response: 'wymagany czas odpowiedzi', docs: 'dokumenty na wielu rynkach', marketplace: 'ochrona marki na marketplace', adviser: 'dedykowany opiekun', base: 'podstawowy zakres obsługi' },
  },
  en: {
    kicker: 'Package calculator', title: 'Which package fits you?', lead: 'Answer a few questions – we will suggest a package and explain why. Pricing is agreed individually.',
    countries: 'In how many EU markets do you sell?', revenue: 'Annual company revenue', response: 'How fast do you need answers?', docs: 'In how many markets do you need terms and documents?',
    marketplace: 'I need marketplace brand protection', adviser: 'I want a permanent, dedicated adviser',
    revenues: ['up to PLN 5m', 'PLN 5–20m', 'over PLN 20m'], responses: ['72 h', '48 h', '24 h'], docsOpts: ['Poland only', 'up to 5 markets', 'more markets'],
    rec: 'We recommend the', why: 'Why:', cta: 'Ask about the',
    reasons: { countries: (n: number) => `${n} ${n === 1 ? 'market' : 'markets'} with EPR registrations`, revenue: 'revenue scale', response: 'required response time', docs: 'documents in many markets', marketplace: 'marketplace brand protection', adviser: 'dedicated adviser', base: 'core scope of support' },
  },
} as const;

/** Kalkulator pakietu: proste reguły odpowiadające zakresom pakietów Start / Core / Pro. */
export function PackageCalculator({ packages, locale, contactHref }: { packages: Pkg[]; locale: 'pl' | 'en'; contactHref: string }) {
  const t = T[locale];
  const [countries, setCountries] = useState(3);
  const [revenue, setRevenue] = useState(0);
  const [response, setResponse] = useState(0);
  const [docs, setDocs] = useState(0);
  const [marketplace, setMarketplace] = useState(false);
  const [adviser, setAdviser] = useState(false);

  const { level, reasons } = useMemo(() => {
    const r: { lvl: number; text: string }[] = [
      { lvl: countries <= 5 ? 0 : countries <= 10 ? 1 : 2, text: t.reasons.countries(countries) },
      { lvl: revenue, text: t.reasons.revenue },
      { lvl: response, text: t.reasons.response },
      { lvl: docs, text: t.reasons.docs },
      { lvl: marketplace ? 1 : 0, text: t.reasons.marketplace },
      { lvl: adviser ? 1 : 0, text: t.reasons.adviser },
    ];
    const level = Math.max(...r.map((x) => x.lvl));
    const why = r.filter((x) => x.lvl === level && level > 0).map((x) => x.text);
    return { level, reasons: why.length ? why : [t.reasons.base] };
  }, [countries, revenue, response, docs, marketplace, adviser, t]);
  const pkg = packages[Math.min(level, packages.length - 1)];

  const seg = (opts: readonly string[], val: number, set: (n: number) => void, name: string) => (
    <div className="mt-3 grid grid-cols-3 gap-1 rounded-full border border-ice bg-paper p-1" role="radiogroup" aria-label={name}>
      {opts.map((o, i) => (
        <button key={o} type="button" role="radio" aria-checked={val === i} onClick={() => set(i)} className="rounded-full px-2 py-2 text-xs font-semibold text-ink/80 sm:px-3 sm:text-sm transition-colors aria-checked:bg-ink aria-checked:text-white">
          {o}
        </button>
      ))}
    </div>
  );
  const check = (on: boolean, set: (v: boolean) => void, label: string) => (
    <button type="button" role="switch" aria-checked={on} onClick={() => set(!on)} className="flex w-full items-center justify-between gap-4 rounded-2xl border border-ice px-4 py-3 text-left text-sm font-medium text-ink transition-colors hover:border-ink/25 aria-checked:border-blue aria-checked:bg-blue/5">
      {label}
      <span className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${on ? 'bg-blue' : 'bg-ice'}`}>
        <span className={`absolute left-0 top-0.5 size-5 rounded-full bg-white shadow transition-transform ${on ? 'translate-x-[22px]' : 'translate-x-0.5'}`} />
      </span>
    </button>
  );

  return (
    <div className="grid gap-8 rounded-[32px] border border-ice bg-white p-6 shadow-[0_40px_90px_-55px_rgb(26_60_88/0.55)] sm:p-8 lg:grid-cols-[1.3fr_1fr] lg:p-10" data-section="package_calculator">
      <div className="space-y-7">
        <div>
          <p className="kicker text-blue">{t.kicker}</p>
          <h2 className="display mt-3 text-3xl text-ink md:text-4xl">{t.title}</h2>
          <p className="mt-3 text-muted">{t.lead}</p>
        </div>
        <label className="block">
          <span className="flex items-center justify-between text-sm font-semibold text-ink">
            {t.countries} <span className="display text-2xl text-blue">{countries}</span>
          </span>
          <input type="range" min={1} max={27} value={countries} onChange={(e) => setCountries(Number(e.target.value))} className="mt-3 w-full accent-[var(--color-blue)]" />
        </label>
        <div>
          <p className="text-sm font-semibold text-ink">{t.revenue}</p>
          {seg(t.revenues, revenue, setRevenue, t.revenue)}
        </div>
        <div>
          <p className="text-sm font-semibold text-ink">{t.response}</p>
          {seg(t.responses, response, setResponse, t.response)}
        </div>
        <div>
          <p className="text-sm font-semibold text-ink">{t.docs}</p>
          {seg(t.docsOpts, docs, setDocs, t.docs)}
        </div>
        <div className="space-y-2">
          {check(marketplace, setMarketplace, t.marketplace)}
          {check(adviser, setAdviser, t.adviser)}
        </div>
      </div>
      <div className="bg-ink-gradient grain relative flex flex-col overflow-hidden rounded-[12px] p-7 sm:rounded-[16px] lg:rounded-[20px] text-white lg:sticky lg:top-28 lg:self-start">
        <div className="grid-lines absolute inset-0 opacity-50" aria-hidden />
        <div className="relative">
          <p className="kicker text-kicker">{t.rec}</p>
          <p key={pkg.id} className="a-enter display mt-2 text-6xl" style={{ '--ab': '6px' } as React.CSSProperties}>
            {pkg.name}
          </p>
          <p className="mt-2 text-sm text-ice">
            {pkg.audience} · {pkg.response}
          </p>
          <p className="mt-6 text-sm font-semibold">{t.why}</p>
          <ul className="mt-2 space-y-1.5 text-sm text-ice">
            {reasons.map((r) => (
              <li key={r} className="flex gap-2">
                <span className="text-kicker">✓</span> {r}
              </li>
            ))}
          </ul>
          <Link href={contactHref} onClick={() => track('package_calculator_cta', { package: pkg.id })} className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-ink hover:bg-paper">
            {t.cta} {pkg.name} →
          </Link>
        </div>
      </div>
    </div>
  );
}
