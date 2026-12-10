import Link from 'next/link';
import { getEpr } from '@/lib/content';
import { streamsBySlug, STREAM_ICON, STREAM_LABEL, type Stream } from '@/lib/epr-card';
import { href, type Locale } from '@/i18n/config';
import { Icon } from '../icons/Icon';
import { Flag } from '../ui/Flag';
import { SectionHeading } from '../ui/SectionHeading';
import { Reveal } from '../motion/Reveal';

const COLS: Stream[] = ['packaging', 'weee', 'batteries', 'textiles', 'furniture'];

/** Matryca „kraje × strumienie EPR”: jedno spojrzenie na zakres obowiązków i naszego wsparcia. */
export function EprMatrix({ locale }: { locale: Locale }) {
  const pl = locale === 'pl';
  const items = getEpr(locale);
  const map = streamsBySlug(getEpr('pl'), getEpr('en'));
  return (
    <section className="cv-auto py-24" data-section="epr_matrix">
      <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
        <SectionHeading
          kicker={pl ? 'Matryca pokrycia' : 'Coverage matrix'}
          title={pl ? '27 krajów, *jeden zespół.*' : '27 countries, *one team.*'}
          lead={pl ? 'Strumienie EPR, które obsługujemy w każdym kraju UE. Kliknij kraj, żeby otworzyć przewodnik.' : 'EPR streams we handle in every EU country. Click a country to open its guide.'}
          aside={<span className="rounded-full bg-gold px-3 py-1 text-xs font-semibold text-white">{pl ? 'Dane do weryfikacji' : 'Data under review'}</span>}
        />
        <Reveal className="mask-x mt-12 overflow-x-auto rounded-[24px] border border-ice bg-white">
          <table className="w-full min-w-[720px] border-collapse text-sm">
            <thead>
              <tr className="bg-paper text-left">
                <th scope="col" className="sticky left-0 z-10 bg-paper px-5 py-4 font-semibold text-ink">{pl ? 'Kraj' : 'Country'}</th>
                {COLS.map((c) => (
                  <th key={c} scope="col" className="px-4 py-4 text-center font-semibold text-ink">
                    <span className="inline-flex flex-col items-center gap-1.5">
                      <Icon name={STREAM_ICON[c]} size={22} />
                      {STREAM_LABEL[c][locale]}
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {items.map((c) => {
                const s = map[c.slug] ?? [];
                return (
                  <tr key={c.slug} className="group border-t border-ice transition-colors hover:bg-paper/60">
                    <th scope="row" className="sticky left-0 z-10 bg-white px-5 py-3 text-left font-medium group-hover:bg-paper/60">
                      <Link href={href(locale, 'epr', c.slug)} className="inline-flex items-center gap-2.5 text-ink hover:text-blue" data-track="epr_matrix_country">
                        <Flag code={c.flag} size={20} /> {c.country}
                      </Link>
                    </th>
                    {COLS.map((col) => (
                      <td key={col} className="px-4 py-3 text-center">
                        {s.includes(col) ? (
                          <span className="inline-grid size-7 place-items-center rounded-full bg-blue text-white" title={`${STREAM_LABEL[col][locale]} – ${c.country}`}>
                            <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                              <path d="m5 12.5 4.5 4.5L19 7.5" />
                            </svg>
                            <span className="sr-only">{pl ? 'tak' : 'yes'}</span>
                          </span>
                        ) : (
                          <span className="text-ink/25" aria-label={pl ? 'brak osobnego systemu' : 'no separate scheme'}>–</span>
                        )}
                      </td>
                    ))}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </Reveal>
        <p className="mt-4 text-xs leading-relaxed text-muted">
          {pl
            ? 'Opakowania, elektronika i baterie objęte są EPR w całej UE. Tekstylia i meble – tylko w krajach z osobnym systemem; lista się rozszerza wraz z wdrażaniem dyrektywy odpadowej. Zestawienie orientacyjne, potwierdzimy je dla Twojego asortymentu.'
            : 'Packaging, electronics and batteries are covered by EPR across the EU. Textiles and furniture only in countries with a separate scheme; the list is growing as the Waste Framework Directive is implemented. Indicative overview – we will confirm it for your product range.'}
        </p>
      </div>
    </section>
  );
}
