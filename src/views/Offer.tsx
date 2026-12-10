import { PackageCalculator } from '@/components/tools/PackageCalculator';
import Link from 'next/link';
import { Fragment } from 'react';
import { notFound } from 'next/navigation';
import { PageHero } from '@/components/page/PageHero';
import { CtaBand } from '@/components/page/CtaBand';
import { Packages } from '@/components/home/Packages';
import { Faq } from '@/components/home/Faq';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';
import { Reveal, Stagger, StaggerItem } from '@/components/motion/Reveal';
import { Icon, ArrowUpRight } from '@/components/icons/Icon';
import { getMatrix, getPackages, getPillars, servicesByPillar } from '@/lib/content';
import { faqLd, jsonLd, pageMeta } from '@/lib/seo';
import { href, type Locale } from '@/i18n/config';
import { ui } from '@/i18n/ui';

export function offerMeta(locale: Locale) {
  const p = ui(locale).pages.offer;
  return pageMeta({ title: p.title, description: p.desc, path: href(locale, 'offer'), locale });
}

export function OfferView({ locale }: { locale: Locale }) {
  const p = ui(locale).pages.offer;
  const matrix = getMatrix(locale);
  const pk = getPackages(locale);
  const INCLUDED = ['W cenie', 'Included'];
  return (
    <>
      <PageHero locale={locale} crumbs={[{ name: p.crumb, path: href(locale, 'offer') }]} kicker={p.kicker} title={p.h1} lead={p.lead} />
      <section className="py-24" data-section="packages">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
          <Packages items={pk} locale={locale} />
        </div>
      </section>
      <section className="pb-24" data-section="calculator">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
          <PackageCalculator locale={locale} contactHref={href(locale, 'contact')} packages={pk.map((x) => ({ id: x.id, name: x.name, audience: x.audience, response: x.response }))} />
        </div>
      </section>
      <section className="bg-paper-gradient py-24" data-section="package_matrix">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
          <SectionHeading kicker={p.compare} title={matrix.title} />
          <p className="mt-10 text-sm text-muted md:hidden">{locale === 'pl' ? 'Przesuń tabelę w bok, żeby zobaczyć pakiety →' : 'Swipe the table sideways to see the packages →'}</p>
          <Reveal className="mt-4 overflow-x-auto rounded-[28px] border border-ice bg-white md:mt-12">
            <table className="w-full min-w-[640px] text-left md:min-w-[760px]">
              <thead>
                <tr className="border-b border-ice">
                  <th className="kicker w-[52%] px-7 py-5 text-muted">{p.service}</th>
                  {pk.map((x) => (
                    <th key={x.id} className={`kicker px-5 py-5 text-center ${x.featured ? 'bg-ink text-kicker' : 'text-ink'}`}>
                      {x.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {matrix.groups.map((g) => (
                  <Fragment key={g.group}>
                    <tr>
                      <td colSpan={4} className="bg-paper px-7 py-3 font-serif text-lg text-ink">
                        <span className="sticky left-7">{g.group}</span>
                      </td>
                    </tr>
                    {g.rows.map((r) => (
                      <tr key={r.name} className="border-t border-ice align-top">
                        <td className="px-7 py-5">
                          <p className="font-semibold text-ink">{r.name}</p>
                          <p className="mt-1.5 text-sm leading-relaxed text-muted">{r.desc}</p>
                        </td>
                        {r.values.map((v, i) => (
                          <td key={i} className={`px-5 py-5 text-center text-sm font-semibold ${i === 1 ? 'bg-ink/5' : ''} ${v === '—' ? 'text-muted/50' : 'text-ink'}`}>
                            {INCLUDED.includes(v) ? <Icon name="tak" size={22} className="mx-auto text-blue" title={v} /> : v}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </Fragment>
                ))}
              </tbody>
            </table>
          </Reveal>
        </div>
      </section>
      <section className="py-24" data-section="pillars">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
          <SectionHeading kicker={p.areas} title={p.areasTitle} lead={p.areasLead} />
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {getPillars(locale).map((pl) => (
              <Link key={pl.slug} href={href(locale, 'offer', pl.slug)} className="bg-paper hover:bg-white hover:shadow-[0_24px_60px_-36px_rgb(26_60_88/0.45)] spotlight group flex flex-col rounded-[28px] p-8 transition-all hover:-translate-y-1">
                <div className="flex items-center justify-end">
                  <ArrowUpRight size={20} className="text-blue transition-transform group-hover:rotate-45" />
                </div>
                <Icon name={pl.icon} size={48} className="mt-8 text-ink" />
                <p className="mt-6 text-2xl font-bold text-ink">{pl.name}</p>
                <p className="mt-3 text-muted">{pl.lead}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CtaBand locale={locale} />
    </>
  );
}

export const pillarParams = (locale: Locale) => getPillars(locale).map((p) => ({ pillar: p.slug }));

export function pillarMeta(locale: Locale, slug: string) {
  const p = getPillars(locale).find((x) => x.slug === slug);
  if (!p) return {};
  return pageMeta({ title: locale === 'pl' ? `${p.name} – obszar praktyki i usługi` : `${p.name} – practice area and services`, description: p.lead, path: href(locale, 'offer', slug), locale });
}

export function PillarView({ locale, slug }: { locale: Locale; slug: string }) {
  const p = getPillars(locale).find((x) => x.slug === slug);
  if (!p) notFound();
  const t = ui(locale);
  const lp = t.pages.pillar;
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(faqLd(p.faq))} />
      <PageHero
        locale={locale}
        crumbs={[
          { name: t.nav.services, path: href(locale, 'services') },
          { name: p.name, path: href(locale, 'offer', p.slug) },
        ]}
        kicker={
          <>
            {p.short}
          </>
        }
        title={p.name}
        lead={p.lead}
      >
        <div className="flex flex-wrap gap-3">
          <Button href={href(locale, 'contact')} track={`pillar_${p.key}_cta`}>{t.cta.bookConsultation}</Button>
          <Button href={href(locale, 'offer')} variant="ghost-light" track={`pillar_${p.key}_packages`}>{lp.seePackages}</Button>
        </div>
      </PageHero>
      <section className="py-24" data-section="pillar_services">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
          <SectionHeading kicker={lp.services} title={lp.servicesTitle} />
          <Stagger className="mt-12 grid gap-4 md:grid-cols-2">
            {servicesByPillar(locale, p.key).map((s) => (
              <StaggerItem key={s.slug}>
                <Link href={href(locale, 'services', s.slug)} className="spotlight group flex h-full gap-6 rounded-[24px] bg-paper hover:bg-white hover:shadow-[0_24px_60px_-36px_rgb(26_60_88/0.45)] p-7 transition-all hover:-translate-y-1 hover:shadow-[0_24px_60px_-34px_rgb(26_60_88/0.5)]">
                  <Icon name={s.icon} size={48} className="shrink-0 text-ink" />
                  <div className="flex-1">
                    <p className="text-xl font-bold text-ink">{s.name}</p>
                    <p className="mt-2 leading-relaxed text-muted">{s.excerpt}</p>
                    <p className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-blue">
                      {t.cta.readMore} <ArrowUpRight size={14} className="transition-transform group-hover:rotate-45" />
                    </p>
                  </div>
                </Link>
              </StaggerItem>
            ))}
            {p.key === 'crossborder' &&
              [
                { h: href(locale, 'epr'), icon: 'recykling', title: t.nav.mega.eprTitle, text: lp.eprCard },
                { h: href(locale, 'terms'), icon: 'przepisy', title: t.nav.mega.termsTitle, text: lp.termsCard },
              ].map((c) => (
                <StaggerItem key={c.h}>
                  <Link href={c.h} className="bg-ink-gradient group flex h-full gap-6 rounded-[24px] p-7 text-white">
                    <Icon name={c.icon} size={48} className="shrink-0 text-white" fill="rgb(147 185 245 / 0.5)" />
                    <div>
                      <p className="text-xl font-bold">{c.title}</p>
                      <p className="mt-2 text-ice">{c.text}</p>
                    </div>
                  </Link>
                </StaggerItem>
              ))}
          </Stagger>
        </div>
      </section>
      <section className="bg-ink-gradient grain relative overflow-hidden rounded-[40px] py-24 text-white md:mx-4 md:rounded-[56px]" data-section="pillar_help">
        <div className="grid-lines absolute inset-0" aria-hidden />
        <div className="relative mx-auto max-w-[1320px] px-6 lg:px-10">
          <SectionHeading dark kicker={lp.help} title={lp.helpTitle} />
          <div className="mt-14 grid gap-10 lg:grid-cols-3">
            {p.help.map((b, i) => (
              <Reveal key={b.title} delay={i * 0.08}>
                <div className="border-t-2 border-kicker pt-6">
                  <p className="text-xl font-bold">{b.title}</p>
                  <ul className="mt-5 space-y-3">
                    {b.items.map((it) => (
                      <li key={it} className="flex gap-3 text-ice">
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-kicker" />
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="py-24" data-section="pillar_faq">
        <div className="mx-auto grid max-w-[1320px] gap-14 px-6 lg:grid-cols-[1fr_1.6fr] lg:px-10">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading kicker={lp.faq} title={lp.faqTitle} />
          </div>
          <Faq items={p.faq} />
        </div>
      </section>
      <CtaBand locale={locale} />
    </>
  );
}
