import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PageHero } from '@/components/page/PageHero';
import { CtaBand } from '@/components/page/CtaBand';
import { CaseStudy } from '@/components/page/CaseStudy';
import { Faq } from '@/components/home/Faq';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Stagger, StaggerItem } from '@/components/motion/Reveal';
import { Icon, Arrow, ArrowUpRight } from '@/components/icons/Icon';
import { getIndustries, getReferences, getServices } from '@/lib/content';
import { faqLd, jsonLd, pageMeta } from '@/lib/seo';
import { href, localizeContentHref, type Locale } from '@/i18n/config';
import { ui } from '@/i18n/ui';

const contentLink = (locale: Locale, link?: string) => (link ? (locale === 'pl' ? `/${link}/` : localizeContentHref(`/en/${link}/`, 'en')) : undefined);

export function industriesMeta(locale: Locale) {
  const pl = locale === 'pl';
  return pageMeta({
    title: pl ? 'Branże – obsługa prawna i EPR według branży' : 'Industries – legal services and EPR by sector',
    description: pl ? 'Moda, elektronika, kosmetyki, zabawki, meble i marki sportowe: obowiązki prawne i EPR dla Twojej branży w e-commerce.' : 'Fashion, electronics, cosmetics, toys, furniture and sports brands: legal and EPR obligations for your sector in e-commerce.',
    path: href(locale, 'industries'),
    locale,
  });
}

export function IndustriesView({ locale }: { locale: Locale }) {
  const pl = locale === 'pl';
  return (
    <>
      <PageHero
        locale={locale}
        crumbs={[{ name: pl ? 'Branże' : 'Industries', path: href(locale, 'industries') }]}
        kicker={pl ? 'Branże' : 'Industries'}
        title={pl ? 'Prawo dopasowane *do Twojej branży.*' : 'Law tailored *to your industry.*'}
        lead={pl ? 'Każda kategoria produktów ma inne obowiązki: od EPR dla tekstyliów i elektroniki, przez osobę odpowiedzialną za kosmetyki, po ochronę marki sportowej.' : 'Every product category has different obligations: from textile and electronics EPR, through the responsible person for cosmetics, to sports brand protection.'}
      />
      <section className="py-24" data-section="industries">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
          <Stagger className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {getIndustries(locale).map((it) => (
              <StaggerItem key={it.slug}>
                <Link href={href(locale, 'industries', it.slug)} className="spotlight group flex h-full flex-col rounded-[28px] border border-ice bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:border-blue/40 hover:shadow-[0_24px_60px_-34px_rgb(26_60_88/0.5)]" data-track="industry_card">
                  <div className="flex items-center justify-between">
                    <span className="grid size-14 place-items-center rounded-2xl bg-paper text-ink">
                      <Icon name={it.icon} size={30} />
                    </span>
                    <ArrowUpRight size={20} className="text-ink/30 transition-all group-hover:rotate-45 group-hover:text-blue" />
                  </div>
                  <p className="mt-8 text-2xl font-bold tracking-[-0.02em] text-ink">{it.name}</p>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{it.lead}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {it.obligations.slice(0, 3).map((o) => (
                      <span key={o.title} className="rounded-full bg-paper px-3 py-1 text-xs font-medium text-ink">{o.title}</span>
                    ))}
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
      <CtaBand locale={locale} />
    </>
  );
}

export const industryParams = (locale: Locale) => getIndustries(locale).map((i) => ({ slug: i.slug }));

export function industryMeta(locale: Locale, slug: string) {
  const it = getIndustries(locale).find((x) => x.slug === slug);
  if (!it) return {};
  return pageMeta({ title: it.seoTitle, description: it.seoDescription, path: href(locale, 'industries', slug), locale });
}

export function IndustryView({ locale, slug }: { locale: Locale; slug: string }) {
  const it = getIndustries(locale).find((x) => x.slug === slug);
  if (!it) notFound();
  const pl = locale === 'pl';
  const services = it.services.map((s) => getServices(locale).find((x) => x.slug === s)).filter(Boolean) as ReturnType<typeof getServices>;
  const ref = it.case ? getReferences(locale).find((r) => r.slug === it.case) : undefined;
  const others = getIndustries(locale).filter((x) => x.slug !== slug);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(faqLd(it.faq))} />
      <PageHero
        locale={locale}
        crumbs={[{ name: pl ? 'Branże' : 'Industries', path: href(locale, 'industries') }, { name: it.name, path: href(locale, 'industries', slug) }]}
        kicker={
          <>
            <Icon name={it.icon} size={20} className="text-white" fill="rgb(147 185 245 / 0.5)" /> {it.name}
          </>
        }
        title={it.title}
        lead={it.lead}
      />

      <section className="py-24" data-section="industry_problems">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
          <SectionHeading kicker={pl ? 'Typowe problemy' : 'Typical problems'} title={pl ? 'Z czym przychodzą *do nas klienci*' : 'What clients *come to us with*'} />
          <Stagger className="mt-12 grid gap-5 md:grid-cols-3">
            {it.problems.map((p, i) => (
              <StaggerItem key={p.title} className="rounded-[24px] border border-ice bg-white p-7">
                <span className="font-serif text-sm text-blue">{String(i + 1).padStart(2, '0')}</span>
                <p className="mt-4 text-lg font-bold text-ink">{p.title}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted">{p.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="bg-paper py-24" data-section="industry_obligations">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
          <SectionHeading kicker={pl ? 'Obowiązki' : 'Obligations'} title={pl ? 'Co musisz *mieć w porządku*' : 'What you *need in order*'} />
          <Stagger className="mt-12 grid gap-4 md:grid-cols-2">
            {it.obligations.map((o) => {
              const link = contentLink(locale, o.link);
              const body = (
                <>
                  <Icon name="checklista" size={28} className="shrink-0 text-blue" />
                  <span className="flex-1">
                    <span className="block font-semibold text-ink">{o.title}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-muted">{o.text}</span>
                  </span>
                  {link && <Arrow size={16} className="mt-1 shrink-0 text-blue transition-transform group-hover:translate-x-1" />}
                </>
              );
              return (
                <StaggerItem key={o.title}>
                  {link ? (
                    <Link href={link} className="group flex h-full gap-4 rounded-[20px] border border-ice bg-white p-6 transition-colors hover:border-blue/40" data-track="industry_obligation">
                      {body}
                    </Link>
                  ) : (
                    <div className="flex h-full gap-4 rounded-[20px] border border-ice bg-white p-6">{body}</div>
                  )}
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>

      {services.length > 0 && (
        <section className="py-24" data-section="industry_services">
          <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
            <SectionHeading kicker={pl ? 'Usługi' : 'Services'} title={pl ? 'Jak *pomagamy*' : 'How we *help*'} />
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {services.map((s) => (
                <Link key={s.slug} href={href(locale, 'services', s.slug)} className="spotlight group flex h-full flex-col rounded-[20px] border border-ice bg-white p-6 transition-all hover:border-blue/40 hover:shadow-[0_20px_50px_-30px_rgb(26_60_88/0.45)]">
                  <Icon name={s.icon} size={32} className="text-ink" />
                  <span className="mt-5 font-semibold text-ink">{s.name}</span>
                  <span className="mt-2 flex-1 text-sm leading-relaxed text-muted">{s.excerpt}</span>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-blue">
                    {ui(locale).cta.read} <Arrow size={14} />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {ref?.case && (
        <section className="pb-24" data-section="industry_case">
          <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
            <Link href={href(locale, 'clients', ref.slug)} className="block transition-transform duration-500 hover:-translate-y-1">
              <CaseStudy r={ref} locale={locale} />
            </Link>
          </div>
        </section>
      )}

      <section className="py-24" data-section="industry_faq">
        <div className="mx-auto grid max-w-[1320px] gap-14 px-6 lg:grid-cols-[1fr_1.6fr] lg:px-10">
          <SectionHeading kicker="FAQ" title={pl ? 'Najczęstsze *pytania*' : 'Frequently asked *questions*'} />
          <Faq items={it.faq} />
        </div>
      </section>

      <section className="pb-16" data-section="industry_others">
        <div className="mx-auto flex max-w-[1320px] flex-wrap gap-2 px-6 lg:px-10">
          <span className="mr-2 self-center text-sm text-muted">{pl ? 'Inne branże:' : 'Other industries:'}</span>
          {others.map((o) => (
            <Link key={o.slug} href={href(locale, 'industries', o.slug)} className="inline-flex items-center gap-2 rounded-full border border-ice px-4 py-2 text-sm font-semibold text-ink hover:border-ink/30">
              <Icon name={o.icon} size={16} /> {o.name}
            </Link>
          ))}
        </div>
      </section>
      <CtaBand locale={locale} />
    </>
  );
}
