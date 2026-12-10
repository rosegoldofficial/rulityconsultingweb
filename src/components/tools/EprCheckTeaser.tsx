import Link from 'next/link';
import { href, EPR_CHECK_SLUG, type Locale } from '@/i18n/config';
import { Icon, Arrow } from '../icons/Icon';
import { Sygnet } from '../ui/Logo';

/** Zaproszenie do narzędzia „Sprawdź obowiązki EPR” (strona główna, hub EPR). */
export function EprCheckTeaser({ locale }: { locale: Locale }) {
  const pl = locale === 'pl';
  return (
    <section className="px-3 pb-20 pt-10 md:px-4" data-section="epr_check_teaser">
      <Link
        href={href(locale, 'epr', EPR_CHECK_SLUG[locale])}
        data-track="epr_check_teaser"
        className="bg-ink-gradient grain group relative mx-auto flex max-w-[1320px] flex-col gap-8 overflow-hidden rounded-[36px] px-8 py-10 text-white md:flex-row md:items-center md:justify-between lg:px-14 lg:py-14"
      >
        <div className="grid-lines absolute inset-0 opacity-50" aria-hidden />
        <Sygnet variant="white" className="pointer-events-none absolute -right-10 -top-16 h-80 w-auto rotate-[14.88deg] opacity-[0.06] transition-transform duration-700 group-hover:rotate-[22deg]" />
        <div className="relative flex items-start gap-6">
          <span className="hidden size-16 shrink-0 place-items-center rounded-2xl bg-white/10 sm:grid">
            <Icon name="checklista" size={34} className="text-white" fill="rgb(147 185 245 / 0.5)" />
          </span>
          <div>
            <p className="kicker text-kicker">{pl ? 'Bezpłatne narzędzie · 1 minuta' : 'Free tool · 1 minute'}</p>
            <p className="display mt-3 text-3xl md:text-4xl">{pl ? 'Sprawdź, jakie obowiązki EPR Cię dotyczą' : 'Check which EPR obligations apply to you'}</p>
            <p className="mt-3 max-w-xl text-ice">{pl ? '3 pytania: kraje, produkty, kanał sprzedaży. Wynik z listą rejestracji dla każdego kraju.' : '3 questions: countries, products, sales channel. A result listing registrations for every country.'}</p>
          </div>
        </div>
        <span className="relative inline-flex shrink-0 items-center gap-3 self-start rounded-full bg-white py-2 pl-6 pr-2 font-semibold text-ink md:self-auto">
          {pl ? 'Sprawdź teraz' : 'Check now'}
          <span className="grid size-10 place-items-center rounded-full bg-blue text-white transition-transform duration-500 group-hover:rotate-[-45deg]">
            <Arrow size={18} />
          </span>
        </span>
      </Link>
    </section>
  );
}
