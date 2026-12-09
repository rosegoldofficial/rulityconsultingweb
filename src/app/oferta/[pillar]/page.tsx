import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PageHero } from '@/components/page/PageHero';
import { CtaBand } from '@/components/page/CtaBand';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Stagger, StaggerItem, Reveal } from '@/components/motion/Reveal';
import { Faq } from '@/components/home/Faq';
import { Button } from '@/components/ui/Button';
import { Icon, ArrowUpRight } from '@/components/icons/Icon';
import { PILLARS, servicesByPillar, type Pillar } from '@/lib/content';
import { PILLAR_FAQ, PILLAR_HELP } from '@/lib/pillars-extra';
import { jsonLd, pageMeta } from '@/lib/seo';

const SOURCES: Record<Pillar, string> = {
  ecommerce: 'https://rulity.pl/oferta/kompleksowa-obsluga-prawna-e-commerce/',
  crossborder: 'https://rulity.pl/oferta/doradztwo-cross-border/',
  biznes: 'https://rulity.pl/oferta/obsluga-biznesu/',
};

const keyOf = (slug: string) => (Object.keys(PILLARS) as Pillar[]).find((k) => PILLARS[k].slug === slug);

export const dynamicParams = false;
export function generateStaticParams() {
  return Object.values(PILLARS).map((p) => ({ pillar: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ pillar: string }> }) {
  const { pillar } = await params;
  const k = keyOf(pillar);
  if (!k) return {};
  return pageMeta({ title: PILLARS[k].name, description: PILLARS[k].lead, path: `/oferta/${pillar}/` });
}

export default async function PillarPage({ params }: { params: Promise<{ pillar: string }> }) {
  const { pillar } = await params;
  const k = keyOf(pillar);
  if (!k) notFound();
  const p = PILLARS[k];
  const services = servicesByPillar(k);
  const faq = PILLAR_FAQ[k];
  const faqLd = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) };
  void SOURCES;
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(faqLd)} />
      <PageHero
        crumbs={[
          { name: 'Usługi', path: '/uslugi/' },
          { name: p.name, path: `/oferta/${p.slug}/` },
        ]}
        kicker={
          <>
            <span className="font-serif normal-case tracking-normal">{p.number}</span> {p.short}
          </>
        }
        title={p.name}
        lead={p.lead}
      >
        <div className="flex flex-wrap gap-3">
          <Button href="/kontakt/" track={`pillar_${k}_cta`}>
            Umów bezpłatną konsultację
          </Button>
          <Button href="/oferta/" variant="ghost-light" track={`pillar_${k}_packages`}>
            Zobacz pakiety
          </Button>
        </div>
      </PageHero>

      <section className="py-24" data-section="pillar_services">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
          <SectionHeading number="01" kicker="Usługi" title="Co dla Ciebie zrobimy" />
          <Stagger className="mt-12 grid gap-4 md:grid-cols-2">
            {services.map((s) => (
              <StaggerItem key={s.slug}>
                <Link href={`/uslugi/${s.slug}/`} className="spotlight group flex h-full gap-6 rounded-[24px] border border-ice bg-white p-7 transition-all hover:-translate-y-1 hover:border-blue/40 hover:shadow-[0_24px_60px_-34px_rgb(26_60_88/0.5)]">
                  <Icon name={s.icon} size={48} className="shrink-0 text-ink" />
                  <div className="flex-1">
                    <p className="text-xl font-bold text-ink">{s.name}</p>
                    <p className="mt-2 leading-relaxed text-muted">{s.excerpt}</p>
                    <p className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-blue">
                      Dowiedz się więcej <ArrowUpRight size={14} className="transition-transform group-hover:rotate-45" />
                    </p>
                  </div>
                </Link>
              </StaggerItem>
            ))}
            {k === 'crossborder' && (
              <>
                <StaggerItem>
                  <Link href="/epr/" className="bg-ink-gradient group flex h-full gap-6 rounded-[24px] p-7 text-white">
                    <Icon name="recykling" size={48} className="shrink-0 text-white" fill="rgb(147 185 245 / 0.5)" />
                    <div>
                      <p className="text-xl font-bold">Rejestracja EPR w Europie</p>
                      <p className="mt-2 text-ice">Rejestracja, compliance i raportowanie w 27 krajach UE.</p>
                    </div>
                  </Link>
                </StaggerItem>
                <StaggerItem>
                  <Link href="/regulamin-sklepu/" className="bg-ink-gradient group flex h-full gap-6 rounded-[24px] p-7 text-white">
                    <Icon name="przepisy" size={48} className="shrink-0 text-white" fill="rgb(147 185 245 / 0.5)" />
                    <div>
                      <p className="text-xl font-bold">Regulamin sklepu w Europie</p>
                      <p className="mt-2 text-ice">Dedykowane regulaminy dla 30 krajów Europy, zgodne z lokalnym prawem i RODO.</p>
                    </div>
                  </Link>
                </StaggerItem>
              </>
            )}
          </Stagger>
        </div>
      </section>

      <section className="bg-ink-gradient grain relative overflow-hidden rounded-[40px] py-24 text-white md:mx-4 md:rounded-[56px]" data-section="pillar_help">
        <div className="grid-lines absolute inset-0" aria-hidden />
        <div className="relative mx-auto max-w-[1320px] px-6 lg:px-10">
          <SectionHeading dark number="02" kicker="W czym pomagamy" title="Pełny zakres pracy" />
          <div className="mt-14 grid gap-10 lg:grid-cols-3">
            {PILLAR_HELP[k].map((b, i) => (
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
            <SectionHeading number="03" kicker="FAQ" title="Często zadawane pytania" />
          </div>
          <Faq items={faq} />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
