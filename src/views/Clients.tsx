import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PageHero } from '@/components/page/PageHero';
import { CtaBand } from '@/components/page/CtaBand';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal, Stagger, StaggerItem } from '@/components/motion/Reveal';
import { Icon, Arrow, ArrowUpRight } from '@/components/icons/Icon';
import { CLIENT_LOGOS, getReferences } from '@/lib/content';
import { CaseStudy } from '@/components/page/CaseStudy';
import { asset } from '@/lib/site';
import { pageMeta } from '@/lib/seo';
import { href, type Locale } from '@/i18n/config';
import { ui } from '@/i18n/ui';

export function clientsMeta(locale: Locale) {
  const p = ui(locale).pages.clients;
  return pageMeta({ title: p.title, description: p.desc, path: href(locale, 'clients'), locale });
}

export function ClientsView({ locale }: { locale: Locale }) {
  const p = ui(locale).pages.clients;
  const refs = getReferences(locale);
  return (
    <>
      <PageHero locale={locale} crumbs={[{ name: p.crumb, path: href(locale, 'clients') }]} kicker={p.kicker} title={p.h1} lead={p.lead} />
      <section className="py-24" data-section="client_logos">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
          <Stagger className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {CLIENT_LOGOS.map((l) => {
              const ref = l.ref ? refs.find((r) => r.slug === l.ref) : undefined;
              const inner = (
                <>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={asset(`/clients/${l.file}`)} alt={l.name} width={l.w} height={l.h} className="mix-blend-multiply max-h-12 w-auto max-w-full object-contain opacity-70 grayscale transition-all duration-500 group-hover:-translate-y-2 group-hover:scale-[1.04] group-hover:opacity-100 group-hover:grayscale-0" loading="lazy" />
                  <span className="pointer-events-none absolute inset-x-3 bottom-2.5 translate-y-2 text-center text-[0.7rem] font-semibold leading-tight text-ink opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    {l.name}
                    {ref && <span className="block font-medium text-blue">{ref.facts[0]?.value ?? ''} →</span>}
                  </span>
                </>
              );
              return (
                <StaggerItem key={l.file} className="group relative grid h-28 place-items-center overflow-hidden rounded-[20px] bg-paper hover:bg-white hover:shadow-[0_24px_60px_-36px_rgb(26_60_88/0.45)] px-6 transition-colors hover:shadow-[0_20px_50px_-30px_rgb(26_60_88/0.45)]">
                  {ref ? (
                    <Link href={href(locale, 'clients', ref.slug)} className="grid size-full place-items-center" data-track="client_logo_reference">
                      {inner}
                    </Link>
                  ) : (
                    inner
                  )}
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>
      <section className="pb-24" data-section="case_studies">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
          <SectionHeading kicker={locale === 'pl' ? 'Wybrane realizacje' : 'Selected cases'} title={locale === 'pl' ? 'Jak *pracujemy w praktyce*' : 'How we *work in practice*'} />
          <Stagger className="mt-12 grid gap-5 lg:grid-cols-3">
            {getReferences(locale)
              .filter((r) => r.case)
              .map((r) => (
                <StaggerItem key={r.slug}>
                  <Link href={href(locale, 'clients', r.slug)} className="block h-full transition-transform duration-500 hover:-translate-y-1" data-track="case_study">
                    <CaseStudy r={r} locale={locale} compact />
                  </Link>
                </StaggerItem>
              ))}
          </Stagger>
        </div>
      </section>
      <section className="bg-paper-gradient py-24" data-section="references">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
          <SectionHeading kicker={p.refsKicker} title={p.refsTitle} lead={p.refsLead} />
          <Stagger className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {getReferences(locale).map((r) => (
              <StaggerItem key={r.slug}>
                <Link href={href(locale, 'clients', r.slug)} className="spotlight group flex h-full flex-col rounded-[24px] bg-white hover:shadow-[0_24px_60px_-36px_rgb(26_60_88/0.45)] p-7 transition-all hover:-translate-y-1 hover:shadow-[0_24px_60px_-34px_rgb(26_60_88/0.5)]">
                  <div className="flex items-center justify-between">
                    <span className="grid size-12 place-items-center rounded-full bg-ink font-serif text-lg text-white">{r.company.slice(0, 1)}</span>
                    <ArrowUpRight size={18} className="text-ink/25 transition-all group-hover:rotate-45 group-hover:text-blue" />
                  </div>
                  <p className="mt-6 text-lg font-bold text-ink">{r.company}</p>
                  {r.date && <p className="text-xs text-muted">{r.date}</p>}
                  <p className="mt-4 line-clamp-4 font-serif text-[1.05rem] leading-snug text-ink/80">„{r.quote.find((q) => q.length > 60) ?? r.quote[0]}”</p>
                  <div className="mt-auto flex flex-wrap gap-2 pt-6">
                    {r.facts.slice(0, 2).map((f) => (
                      <span key={f.label} className="rounded-full bg-paper px-3 py-1 text-xs font-medium text-ink">{f.value}</span>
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

export const referenceParams = (locale: Locale) => getReferences(locale).map((r) => ({ slug: r.slug }));

export function referenceMeta(locale: Locale, slug: string) {
  const r = getReferences(locale).find((x) => x.slug === slug);
  if (!r) return {};
  return pageMeta({ title: ui(locale).pages.clients.refMeta(r.company), description: r.description, path: href(locale, 'clients', slug), locale, canonicalSource: r.source });
}

export function ReferenceView({ locale, slug }: { locale: Locale; slug: string }) {
  const r = getReferences(locale).find((x) => x.slug === slug);
  if (!r) notFound();
  const t = ui(locale);
  return (
    <>
      <PageHero locale={locale} crumbs={[{ name: t.pages.clients.crumb, path: href(locale, 'clients') }, { name: r.company, path: href(locale, 'clients', r.slug) }]} kicker={t.pages.clients.refKicker} title={r.company} lead={r.date} />
      {r.case && (
        <section className="pt-24" data-section="case_study">
          <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
            <CaseStudy r={r} locale={locale} />
          </div>
        </section>
      )}
      <section className="py-24" data-section="reference">
        <div className="mx-auto grid max-w-[1320px] gap-12 px-6 lg:grid-cols-[320px_1fr] lg:px-10">
          <Reveal>
            <dl className="border-t-2 border-off-navy">
              {r.facts.map((f) => (
                <div key={f.label} className="border-b border-rule py-5">
                  <dt className="kicker text-muted">{f.label}</dt>
                  <dd className="mt-2 font-serif text-xl text-ink">{f.value}</dd>
                </div>
              ))}
            </dl>
            {r.pdf && (
              <a href={asset(r.pdf)} target="_blank" rel="noopener" className="mt-8 flex items-center gap-4 rounded-2xl border border-ice p-5 hover:border-blue/40" data-track="reference_pdf">
                <Icon name="pobierz" size={32} className="text-ink" />
                <span>
                  <span className="block font-semibold text-ink">{t.section.pdfTitle}</span>
                  <span className="text-sm text-muted">{t.section.pdfText}</span>
                </span>
              </a>
            )}
          </Reveal>
          <Reveal delay={0.1}>
            <figure className="relative">
              <span aria-hidden className="absolute -left-4 -top-16 font-serif text-[10rem] leading-none text-blue/15">“</span>
              <blockquote className="relative space-y-6 font-serif text-[clamp(1.3rem,2.2vw,1.75rem)] leading-[1.45] text-ink">
                {r.quote.map((q) => (
                  <p key={q}>{q}</p>
                ))}
              </blockquote>
              <figcaption className="mt-10 flex items-center gap-4 border-t border-ice pt-8">
                <span className="grid size-14 place-items-center rounded-full bg-ink font-serif text-xl text-white">{(r.person || r.company).slice(0, 1)}</span>
                <span>
                  <span className="block font-semibold text-ink">{r.person}</span>
                  <span className="text-sm text-muted">{[r.role, r.company].filter(Boolean).join(', ')}</span>
                </span>
              </figcaption>
            </figure>
            <Link href={href(locale, 'clients')} className="mt-12 inline-flex items-center gap-2 font-semibold text-blue">
              <Arrow size={16} className="rotate-180" /> {t.section.allReferences}
            </Link>
          </Reveal>
        </div>
      </section>
      <CtaBand locale={locale} />
    </>
  );
}
