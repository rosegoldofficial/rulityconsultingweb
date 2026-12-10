import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PageHero } from '@/components/page/PageHero';
import { ArticleBody } from '@/components/page/ArticleBody';
import { CtaBand } from '@/components/page/CtaBand';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Stagger, StaggerItem } from '@/components/motion/Reveal';
import { Icon, ArrowUpRight } from '@/components/icons/Icon';
import { getEpr, getPillars, getRegulaminy, getServices, servicesByPillar } from '@/lib/content';
import { asset, SITE_URL, COMPANY } from '@/lib/site';
import { jsonLd, pageMeta } from '@/lib/seo';
import { href, type Locale } from '@/i18n/config';
import { ui } from '@/i18n/ui';

export function hubMeta(locale: Locale) {
  const p = ui(locale).pages.services;
  return pageMeta({ title: p.title, description: p.desc, path: href(locale, 'services'), locale });
}

export function ServicesHub({ locale }: { locale: Locale }) {
  const t = ui(locale);
  const p = t.pages.services;
  return (
    <>
      <PageHero locale={locale} crumbs={[{ name: t.nav.services, path: href(locale, 'services') }]} kicker={p.kicker} title={p.h1} lead={p.lead} />
      <section className="py-20 lg:py-24" data-section="services_special">
        <div className="mx-auto grid max-w-[1320px] gap-4 px-6 md:grid-cols-3 lg:px-10">
          {[
            { href: href(locale, 'epr'), icon: 'recykling', title: t.nav.mega.eprTitle, text: p.eprText(getEpr(locale).length) },
            { href: href(locale, 'terms'), icon: 'przepisy', title: t.nav.mega.termsTitle, text: p.termsText(getRegulaminy(locale).length) },
            { href: href(locale, 'nis2'), icon: 'bezpieczenstwo', title: t.nav.mega.nis2Title, text: p.nis2Text },
          ].map((c) => (
            <Link key={c.href} href={c.href} className="bg-ink-gradient spotlight spotlight-dark group relative overflow-hidden rounded-[28px] p-8 text-white">
              <div className="grid-lines absolute inset-0 opacity-60" aria-hidden />
              <div className="relative flex items-start justify-between">
                <Icon name={c.icon} size={44} className="text-white" fill="rgb(147 185 245 / 0.5)" />
                <ArrowUpRight size={22} className="text-kicker transition-transform duration-500 group-hover:rotate-45" />
              </div>
              <p className="relative mt-10 text-2xl font-bold">{c.title}</p>
              <p className="relative mt-2 text-ice">{c.text}</p>
            </Link>
          ))}
        </div>
      </section>
      {getPillars(locale).map((pl, idx) => (
        <section key={pl.key} className={`py-20 lg:py-24 ${idx % 2 === 0 ? 'bg-paper-gradient' : ''}`} data-section={`services_${pl.key}`}>
          <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
            <SectionHeading
              kicker={pl.short}
              title={pl.name}
              lead={pl.lead}
              aside={
                <Link href={href(locale, 'offer', pl.slug)} className="inline-flex items-center gap-2 rounded-full border border-ink/15 px-5 py-3 font-semibold text-ink hover:border-ink/40">
                  {p.aboutArea} <ArrowUpRight size={16} />
                </Link>
              }
            />
            <Stagger className="mt-12 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
              {servicesByPillar(locale, pl.key).map((s) => (
                <StaggerItem key={s.slug}>
                  <Link href={href(locale, 'services', s.slug)} className="spotlight group flex h-full flex-col rounded-[22px] bg-paper hover:bg-white hover:shadow-[0_24px_60px_-36px_rgb(26_60_88/0.45)] p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_-34px_rgb(26_60_88/0.5)]">
                    <div className="flex items-start justify-between">
                      <Icon name={s.icon} size={40} className="text-ink" />
                      <ArrowUpRight size={18} className="text-ink/25 transition-all duration-500 group-hover:rotate-45 group-hover:text-blue" />
                    </div>
                    <p className="mt-6 text-lg font-bold text-ink">{s.name}</p>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{s.excerpt}</p>
                  </Link>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </section>
      ))}
      <CtaBand locale={locale} />
    </>
  );
}

export const serviceParams = (locale: Locale) => getServices(locale).map((s) => ({ slug: s.slug }));

export function serviceMeta(locale: Locale, slug: string) {
  const s = getServices(locale).find((x) => x.slug === slug);
  if (!s) return {};
  return pageMeta({ title: s.name, description: s.description, path: href(locale, 'services', s.slug), locale, canonicalSource: s.source });
}

export function ServiceDetail({ locale, slug }: { locale: Locale; slug: string }) {
  const s = getServices(locale).find((x) => x.slug === slug);
  if (!s) notFound();
  const t = ui(locale);
  const pillar = getPillars(locale).find((p) => p.key === s.pillar)!;
  const related = servicesByPillar(locale, s.pillar).filter((x) => x.slug !== s.slug).slice(0, 3);
  const ld = { '@context': 'https://schema.org', '@type': 'Service', name: s.name, description: s.description, inLanguage: locale, provider: { '@id': `${SITE_URL}/#organization`, name: COMPANY.legalName }, areaServed: 'EU', url: `${SITE_URL}${href(locale, 'services', s.slug)}` };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(ld)} />
      <PageHero
        locale={locale}
        crumbs={[
          { name: t.nav.services, path: href(locale, 'services') },
          { name: pillar.short, path: href(locale, 'offer', pillar.slug) },
          { name: s.name, path: href(locale, 'services', s.slug) },
        ]}
        kicker={
          <>
            <Icon name={s.icon} size={20} className="text-white" fill="rgb(147 185 245 / 0.5)" /> {pillar.name}
          </>
        }
        title={s.title}
        lead={s.excerpt}
        aside={
          s.image ? (
            <div className="relative hidden aspect-[4/3] overflow-hidden rounded-[28px] border border-white/10 lg:block">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={asset(s.image)} alt="" className="size-full object-cover opacity-90" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent" />
            </div>
          ) : undefined
        }
      />
      <ArticleBody
        locale={locale}
        md={s.body}
        topic={s.name}
        after={
          related.length > 0 && (
            <div className="mt-20 border-t border-ice pt-10" data-section="related_services">
              <p className="kicker text-blue">{t.section.related}</p>
              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {related.map((r) => (
                  <Link key={r.slug} href={href(locale, 'services', r.slug)} className="bg-paper hover:bg-white hover:shadow-[0_24px_60px_-36px_rgb(26_60_88/0.45)] spotlight group rounded-2xl p-5 transition-colors">
                    <Icon name={r.icon} size={30} className="text-ink" />
                    <p className="mt-4 font-semibold text-ink">{r.name}</p>
                    <ArrowUpRight size={16} className="mt-3 text-blue transition-transform group-hover:rotate-45" />
                  </Link>
                ))}
              </div>
            </div>
          )
        }
      />
      <CtaBand locale={locale} />
    </>
  );
}
