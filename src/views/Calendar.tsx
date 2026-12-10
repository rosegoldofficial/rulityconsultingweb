import Link from 'next/link';
import { PageHero } from '@/components/page/PageHero';
import { CtaBand } from '@/components/page/CtaBand';
import { DaysLeft } from '@/components/tools/DaysLeft';
import { Reveal } from '@/components/motion/Reveal';
import { formatDate, getCalendar } from '@/lib/content';
import { pageMeta } from '@/lib/seo';
import { href, localizeContentHref, type Locale } from '@/i18n/config';
import { ui } from '@/i18n/ui';

export const calendarLink = (locale: Locale, link?: string) => (link ? (locale === 'pl' ? `/${link}/` : localizeContentHref(`/en/${link}/`, 'en')) : undefined);

export function calendarMeta(locale: Locale) {
  const c = getCalendar(locale);
  return pageMeta({ title: c.seoTitle, description: c.seoDescription, path: href(locale, 'calendar'), locale });
}

/** Kalendarz zmian w przepisach: oś czasu z terminami, odliczaniem i linkami do usług/publikacji. */
export function CalendarView({ locale }: { locale: Locale }) {
  const c = getCalendar(locale);
  const pl = locale === 'pl';
  return (
    <>
      <PageHero locale={locale} crumbs={[{ name: ui(locale).nav.insights, path: href(locale, 'insights') }, { name: c.title, path: href(locale, 'calendar') }]} kicker={pl ? 'Alerty prawne' : 'Legal alerts'} title={c.title} lead={c.lead} />
      <section className="py-20 lg:py-24" data-section="calendar">
        <div className="mx-auto max-w-[1100px] px-6 lg:px-10">
          {!c.verified && (
            <p className="mb-10 inline-flex rounded-full bg-gold px-4 py-1.5 text-xs font-semibold text-white">{pl ? 'Daty do weryfikacji przez prawników' : 'Dates under legal review'}</p>
          )}
          <ol className="relative border-l-2 border-ice pl-8 sm:pl-12">
            {c.items.map((it, i) => {
              const link = calendarLink(locale, it.link);
              return (
                <li key={`${it.date}-${i}`} className="relative pb-10 last:pb-0">
                  <span aria-hidden className="absolute -left-[41px] top-2 size-4 rounded-full border-4 border-white bg-blue ring-2 ring-blue/15 sm:-left-[57px]" />
                  <Reveal>
                    <div className="rounded-[24px] bg-paper hover:bg-white hover:shadow-[0_24px_60px_-36px_rgb(26_60_88/0.45)] p-6 transition-shadow hover:shadow-[0_24px_60px_-36px_rgb(26_60_88/0.5)] sm:p-7">
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                        <span className="display text-2xl text-ink">{formatDate(it.date, locale)}</span>
                        <span className="rounded-full bg-paper px-3 py-1 text-xs font-semibold tracking-[0.01em] text-ink">{it.tag}</span>
                        <DaysLeft date={it.date} locale={locale} className="ml-auto text-sm font-semibold text-blue" />
                      </div>
                      <h2 className="mt-4 text-xl font-bold text-ink">{it.title}</h2>
                      <p className="mt-2 leading-relaxed text-muted">{it.text}</p>
                      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm">
                        <span className="text-muted">
                          {pl ? 'Kogo dotyczy:' : 'Who it affects:'} <span className="font-medium text-ink">{it.who}</span>
                        </span>
                        {link && (
                          <Link href={link} className="font-semibold text-blue" data-track="calendar_link">
                            {pl ? 'Jak się przygotować' : 'How to prepare'} →
                          </Link>
                        )}
                      </div>
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ol>
          <div className="mt-14 rounded-[24px] bg-paper p-6 text-sm leading-relaxed text-muted sm:p-8">
            {pl
              ? 'Chcesz dostawać przypomnienia o terminach, które dotyczą Twojej firmy? Napisz do nas – dopiszemy Cię do listy alertów prawnych.'
              : 'Want reminders about deadlines that affect your business? Write to us and we will add you to our legal alerts list.'}{' '}
            <Link href={`${href(locale, 'contact')}`} className="font-semibold text-blue">
              {pl ? 'Zapisz się na alerty' : 'Sign up for alerts'} →
            </Link>
          </div>
        </div>
      </section>
      <CtaBand locale={locale} />
    </>
  );
}
