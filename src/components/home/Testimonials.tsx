import Link from 'next/link';
import type { Reference } from '@/lib/content';
import { href, type Locale } from '@/i18n/config';
import { ui } from '@/i18n/ui';
import { Arrow } from '../icons/Icon';
import { Switcher } from '../motion/Switcher';

/**
 * Karuzela rekomendacji: duży cytat szeryfowy (OFFICIAL), automatyczne przełączanie co 7 s, pauza po najechaniu.
 * Wszystkie cytaty renderuje serwer (widoczne dla Google), przeglądarka tylko przełącza aktywny.
 */
export function Testimonials({ items, locale }: { items: Pick<Reference, 'slug' | 'company' | 'person' | 'role' | 'quote' | 'facts'>[]; locale: Locale }) {
  const t = ui(locale).section;
  return (
    <Switcher count={items.length} interval={7000} className="mt-16 grid gap-10 lg:grid-cols-[1.6fr_1fr]">
      <div className="relative min-h-[320px] lg:min-h-0">
        <span aria-hidden className="absolute -left-2 -top-10 font-serif text-[9rem] leading-none text-blue/15">“</span>
        {items.map((r, k) => {
          const text = r.quote.join(' ');
          return (
            <figure key={r.slug} data-sw-panel={k} data-on={k === 0 ? '' : undefined} className="a-enter flex flex-col lg:absolute lg:inset-0" style={{ '--ad': '0.6s', '--ab': '8px' } as React.CSSProperties}>
              {/* fragment referencji: ostatnie linie zanikają, żeby było widać, że to wycinek pełnego tekstu */}
              <blockquote className="display relative max-h-[15rem] overflow-hidden text-[clamp(1.45rem,2.3vw,2.05rem)] leading-[1.25] text-ink [mask-image:linear-gradient(to_bottom,#000_calc(100%-6rem),transparent)] lg:max-h-none lg:min-h-0 lg:flex-1">
                {text}
              </blockquote>
              <figcaption className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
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
            </figure>
          );
        })}
      </div>
      <div className="flex flex-col gap-2">
        {items.map((it, k) => (
          <button
            key={it.slug}
            type="button"
            data-sw-tab={k}
            data-on={k === 0 ? '' : undefined}
            aria-current={k === 0}
            className="group relative overflow-hidden rounded-2xl bg-white hover:shadow-[0_24px_60px_-36px_rgb(26_60_88/0.45)] px-5 py-4 text-left text-ink transition-colors data-on:border-ink data-on:bg-ink data-on:text-white"
          >
            <span className="block text-sm font-semibold">{it.company}</span>
            <span className="block text-xs text-muted group-data-on:text-ice">{it.facts[0]?.value}</span>
            <span aria-hidden className="sw-progress absolute bottom-0 left-0 h-[2px] w-full origin-left bg-kicker" />
          </button>
        ))}
      </div>
    </Switcher>
  );
}
