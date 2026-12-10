import { getHome } from '@/lib/content';
import type { Locale } from '@/i18n/config';
import { SectionHeading } from '../ui/SectionHeading';
import { Stagger, StaggerItem } from '../motion/Reveal';
import { Switcher } from '../motion/Switcher';
import { Sygnet } from '../ui/Logo';

const X = () => (
  <svg viewBox="0 0 24 24" className="mt-0.5 size-5 shrink-0 text-white/35" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden>
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);
const V = () => (
  <svg viewBox="0 0 24 24" className="mt-0.5 size-5 shrink-0 text-kicker" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="m4.5 12.5 5 5 10-11" />
  </svg>
);

/** „Zwykle / Z Rulity”: porównanie typowej współpracy z naszym podejściem (na telefonie przełącznik). */
export function Compare({ locale }: { locale: Locale }) {
  const c = getHome(locale).compare;
  return (
    <section data-section="compare" className="px-3 py-10 md:px-4">
      <div className="bg-ink-gradient grain relative mx-auto max-w-[1400px] overflow-hidden rounded-[40px] px-6 py-16 text-white md:rounded-[56px] lg:px-16 lg:py-24">
        <div className="grid-lines absolute inset-0 opacity-50" aria-hidden />
        <Sygnet variant="white" className="pointer-events-none absolute -bottom-24 -left-16 h-[420px] w-auto rotate-[14.88deg] opacity-[0.05]" />
        <div className="relative">
          <SectionHeading dark kicker={c.kicker} title={c.title} lead={c.lead} />

          {/* komputer: dwie kolumny */}
          <div className="mt-14 hidden lg:block">
            <div className="grid grid-cols-2 gap-6 border-b border-white/15 pb-4 text-sm font-semibold uppercase tracking-[0.14em]">
              <span className="text-white/45">{c.beforeLabel}</span>
              <span className="text-kicker">{c.afterLabel}</span>
            </div>
            <Stagger>
              {c.items.map((it) => (
                <StaggerItem key={it.after} className="group grid grid-cols-2 gap-6 border-b border-white/10 py-6 transition-colors hover:bg-white/[0.03]">
                  <p className="flex gap-3 text-lg text-white/50 line-through decoration-white/25 decoration-1 transition-colors group-hover:text-white/35">
                    <X /> {it.before}
                  </p>
                  <p className="flex gap-3 text-lg font-semibold text-white transition-transform duration-500 group-hover:translate-x-1">
                    <V /> {it.after}
                  </p>
                </StaggerItem>
              ))}
            </Stagger>
          </div>

          {/* telefon: przełącznik */}
          <Switcher count={2} className="mt-10 lg:hidden">
            <div role="tablist" className="inline-flex rounded-full border border-white/15 bg-white/5 p-1">
              {[c.beforeLabel, c.afterLabel].map((l, i) => (
                <button key={l} type="button" role="tab" aria-selected={i === 0} data-sw-tab={i} data-on={i === 0 ? '' : undefined} className="rounded-full px-5 py-2 text-sm font-semibold text-white/60 transition-colors data-on:bg-white data-on:text-ink">
                  {l}
                </button>
              ))}
            </div>
            {[0, 1].map((k) => (
              <ul key={k} data-sw-panel={k} data-on={k === 0 ? '' : undefined} className="a-enter mt-6 space-y-4" style={{ '--ab': '0px', '--ay': '12px' } as React.CSSProperties}>
                {c.items.map((it) => (
                  <li key={it.after} className={`flex gap-3 rounded-2xl border p-4 ${k === 0 ? 'border-white/10 text-white/55' : 'border-kicker/30 bg-white/5 font-semibold text-white'}`}>
                    {k === 0 ? <X /> : <V />} {k === 0 ? it.before : it.after}
                  </li>
                ))}
              </ul>
            ))}
          </Switcher>
        </div>
      </div>
    </section>
  );
}
