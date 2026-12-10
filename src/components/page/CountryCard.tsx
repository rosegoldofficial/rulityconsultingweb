import { countryCard, streamsBySlug, STREAM_ICON, STREAM_LABEL } from '@/lib/epr-card';
import { getEpr, type CountryPage } from '@/lib/content';
import type { Locale } from '@/i18n/config';
import { Icon } from '../icons/Icon';
import { Flag } from '../ui/Flag';
import { PrintButton } from './PrintButton';

const ICONS: Record<string, string> = { news: 'informacja', authority: 'urzad', ar: 'przedstawiciel', thresholds: 'kalkulator', labelling: 'znak-towarowy', penalties: 'kara' };

/** Karta kraju: najważniejsze informacje z przewodnika w jednym miejscu (do druku / PDF). */
export function CountryCard({ item, locale }: { item: CountryPage; locale: Locale }) {
  const pl = locale === 'pl';
  const fields = countryCard(item, locale);
  const streams = streamsBySlug(getEpr('pl'), getEpr('en'))[item.slug] ?? [];
  return (
    <section className="pt-16" data-section="country_card">
      <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
        <div className="country-card overflow-hidden rounded-[28px] border border-ice bg-white shadow-[0_30px_70px_-45px_rgb(26_60_88/0.5)]">
          <div className="bg-ink-gradient flex flex-wrap items-center justify-between gap-4 px-6 py-5 text-white sm:px-8">
            <div className="flex items-center gap-3">
              <Flag code={item.flag} size={34} />
              <div>
                <p className="kicker text-kicker">{pl ? 'Karta kraju · EPR' : 'Country card · EPR'}</p>
                <p className="display text-2xl">{item.country}</p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-gold px-3 py-1 text-xs font-semibold text-white">{pl ? 'Dane do weryfikacji' : 'Data under review'}</span>
              <PrintButton label={pl ? 'Pobierz kartę (PDF)' : 'Download card (PDF)'} />
            </div>
          </div>
          <div className="border-b border-ice px-6 py-5 sm:px-8">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">{pl ? 'Strumienie EPR' : 'EPR streams'}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {streams.map((s) => (
                <span key={s} className="inline-flex items-center gap-2 rounded-full bg-paper px-3.5 py-1.5 text-sm font-medium text-ink">
                  <Icon name={STREAM_ICON[s]} size={18} /> {STREAM_LABEL[s][locale]}
                </span>
              ))}
            </div>
          </div>
          <dl className="grid gap-px bg-ice sm:grid-cols-2">
            {fields.map((f) => (
              <div key={f.key} className="bg-white p-6 sm:px-8">
                <dt className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                  <Icon name={ICONS[f.key] ?? 'informacja'} size={24} className="shrink-0 text-ink" />
                  {f.label}
                </dt>
                <dd className="mt-2 pl-9 text-[0.95rem] leading-relaxed text-ink">{f.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
