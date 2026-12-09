import type { Reference } from '@/lib/content';
import type { Locale } from '@/i18n/config';
import { ui } from '@/i18n/ui';

/** Case study w układzie problem → działanie → wynik (+ liczby), na podstawie pisemnej rekomendacji. */
export function CaseStudy({ r, locale, compact = false }: { r: Reference; locale: Locale; compact?: boolean }) {
  const c = r.case;
  if (!c) return null;
  const pl = locale === 'pl';
  const steps = [
    { k: pl ? 'Problem' : 'Problem', v: c.problem },
    { k: pl ? 'Działanie' : 'What we did', v: c.action },
    { k: pl ? 'Wynik' : 'Result', v: c.result },
  ];
  return (
    <div className={`bg-ink-gradient grain relative overflow-hidden rounded-[28px] text-white ${compact ? 'p-7' : 'p-8 lg:p-12'}`}>
      <div className="grid-lines absolute inset-0 opacity-50" aria-hidden />
      <div className="relative">
        <div className="flex flex-wrap items-center gap-3">
          <p className="kicker text-kicker">Case study</p>
          {c.example && <span className="rounded-full bg-gold/90 px-3 py-1 text-xs font-semibold text-white">{ui(locale).section.exampleBadge}</span>}
        </div>
        {compact && <p className="mt-3 text-2xl font-bold">{r.company}</p>}
        <ol className={`mt-8 grid gap-6 ${compact ? '' : 'md:grid-cols-3'}`}>
          {steps.map((s, i) => (
            <li key={s.k} className="border-t border-white/15 pt-5">
              <p className="flex items-center gap-3 text-sm font-semibold text-kicker">
                <span className="font-serif">{String(i + 1).padStart(2, '0')}</span> {s.k}
              </p>
              <p className={`mt-3 leading-relaxed text-ice ${compact ? 'text-sm' : ''}`}>{s.v}</p>
            </li>
          ))}
        </ol>
        {c.metrics?.length > 0 && (
          <div className="mt-8 flex flex-wrap gap-x-10 gap-y-4 border-t border-white/15 pt-6">
            {c.metrics.map((m) => (
              <div key={m.label}>
                <p className="display text-4xl">{m.value}</p>
                <p className="mt-1 text-xs text-ice/80">{m.label}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
