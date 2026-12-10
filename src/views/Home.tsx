import { calendarLink } from '@/views/Calendar';
import { NextDeadline } from '@/components/tools/DaysLeft';
import { Compare } from '@/components/home/Compare';
import { EprCheckTeaser } from '@/components/tools/EprCheckTeaser';
import { Hero } from '@/components/home/Hero';
import { ClientLogos, Ecosystem, FinalCta, KpiRow, Knowledge, MapSection, Problems, Process, mapCountries } from '@/components/home/Sections';
import { PillarsTabs } from '@/components/home/PillarsTabs';
import { Packages } from '@/components/home/Packages';
import { Testimonials } from '@/components/home/Testimonials';
import { Faq } from '@/components/home/Faq';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';
import { formatDate, getCalendar, getHome, getPackages, getPillars, getReferences, servicesByPillar } from '@/lib/content';
import { asset } from '@/lib/site';
import { faqLd, jsonLd, pageMeta } from '@/lib/seo';
import { href, type Locale } from '@/i18n/config';
import { ui } from '@/i18n/ui';

export function meta(locale: Locale) {
  const h = getHome(locale);
  return pageMeta({ title: h.seoTitle, description: h.seoDescription, path: href(locale, 'home'), locale });
}

/** Fragment referencji na stronę główną: krótki cytat i ciąg dalszy (ucinany zanikaniem w komponencie). */
function excerptQuote(q: string[]): string[] {
  const i = Math.max(0, q.findIndex((x) => x.length > 80 && x.length < 260));
  const from = q.slice(i).join(' ').length >= 900 ? i : 0; // krótka referencja: bierzemy całość od początku
  return [q.slice(from).join(' ').slice(0, 1200)];
}

export default function HomeView({ locale }: { locale: Locale }) {
  const h = getHome(locale);
  const t = ui(locale);
  const pillars = getPillars(locale).map((p) => ({
    key: p.key,
    slug: p.slug,
    name: p.name,
    lead: p.lead,
    icon: p.icon,
    number: p.number,
    items: servicesByPillar(locale, p.key).map((s) => ({ slug: s.slug, name: s.name, excerpt: s.excerpt, icon: s.icon })),
  }));
  const cal = getCalendar(locale).items;
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(faqLd(h.faq.items))} />
      <Hero data={h.hero} countries={mapCountries(locale)} locale={locale} />
      <KpiRow locale={locale} />
      <ClientLogos locale={locale} />
      <div className="cv-auto">
      <Problems locale={locale} />
      </div>
      <div className="cv-auto">
      <Compare locale={locale} />
      </div>
      <div className="cv-auto">
      <section data-section="services" className="py-24 lg:py-32">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
          <SectionHeading kicker={h.services.kicker} title={h.services.title} lead={h.services.lead} />
          <PillarsTabs pillars={pillars} locale={locale} />
        </div>
      </section>
      </div>
      <div className="cv-auto">
      <MapSection locale={locale} />
      <EprCheckTeaser locale={locale} />
      </div>
      <div className="cv-auto">
      <Process locale={locale} />
      </div>
      <div className="cv-auto">
      <section data-section="packages" className="py-24 lg:py-32">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
          <SectionHeading kicker={h.packages.kicker} title={h.packages.title} lead={h.packages.lead} aside={<Button href={href(locale, 'offer')} variant="ghost" track="packages_compare">{t.pages.offer.comparePackages}</Button>} />
          <div className="mt-16">
            <Packages items={getPackages(locale)} locale={locale} />
          </div>
        </div>
      </section>
      </div>
      <div>
      <section data-section="testimonials" className="bg-paper-gradient py-24 lg:py-32">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
          <SectionHeading kicker={h.testimonials.kicker} title={h.testimonials.title} aside={<Button href={href(locale, 'clients')} variant="ghost" track="testimonials_all">{t.section.allReferences}</Button>} />
          <Testimonials items={getReferences(locale).map((r) => ({ slug: r.slug, company: r.company, person: r.person, role: r.role, quote: excerptQuote(r.quote), facts: r.facts.slice(0, 1) }))} locale={locale} />
        </div>
      </section>
      </div>
      <div className="cv-auto">
      <Ecosystem locale={locale} />
      </div>
      <div className="cv-auto">
      <section data-section="next_deadline" className="px-3 pt-16 md:px-4">
        <div className="mx-auto max-w-[1400px]">
          <NextDeadline
            locale={locale}
            href={asset(href(locale, 'calendar'))}
            initial={cal.findIndex((i) => i.date >= new Date().toISOString().slice(0, 10))}
            items={cal.map((i) => ({ date: i.date, title: i.title, text: i.text, tag: i.tag, who: i.who, dateLabel: formatDate(i.date, locale), link: calendarLink(locale, i.link) ? asset(calendarLink(locale, i.link)!) : undefined }))}
          />
        </div>
      </section>
      <Knowledge locale={locale} />
      </div>
      <div className="cv-auto">
      <section data-section="faq" className="py-24 lg:py-32">
        <div className="mx-auto grid max-w-[1320px] gap-14 px-6 lg:grid-cols-[1fr_1.6fr] lg:px-10">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading kicker={h.faq.kicker} title={h.faq.title} lead={h.faq.lead} />
          </div>
          <Faq items={h.faq.items} />
        </div>
      </section>
      </div>
      <div className="cv-auto">
      <FinalCta locale={locale} />
      </div>
    </>
  );
}
