import Link from 'next/link';
import { PageHero } from '@/components/page/PageHero';
import { CtaBand } from '@/components/page/CtaBand';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Stagger, StaggerItem } from '@/components/motion/Reveal';
import { Icon, ArrowUpRight } from '@/components/icons/Icon';
import { EPR, PILLARS, REGULAMINY, servicesByPillar, type Pillar } from '@/lib/content';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Usługi prawne dla e-commerce',
  description: 'Wszystkie usługi Rulity Consulting: umowy i regulaminy, ochrona marki na marketplace, rejestracje EPR, dokumentacja produktowa, znaki towarowe, compliance i windykacja.',
  path: '/uslugi/',
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: 'Usługi', path: '/uslugi/' }]}
        kicker="Usługi"
        title="Wszystko, czego potrzebuje *firma e-commerce.*"
        lead="Prowadzimy sklepy internetowe, marki i sprzedawców marketplace w trzech obszarach: prawo e-commerce, sprzedaż zagraniczna i obsługa biznesu."
      />

      <section className="py-20 lg:py-24" data-section="services_special">
        <div className="mx-auto grid max-w-[1320px] gap-4 px-6 md:grid-cols-3 lg:px-10">
          {[
            { href: '/epr/', icon: 'recykling', title: 'Rejestracja EPR w Europie', text: `${EPR.length} przewodników krajowych: opakowania, elektronika, baterie.` },
            { href: '/regulamin-sklepu/', icon: 'przepisy', title: 'Regulaminy sklepów w Europie', text: `${REGULAMINY.length} rynków z lokalnymi wymogami prawa konsumenckiego.` },
            { href: '/nis2-cyberbezpieczenstwo/', icon: 'bezpieczenstwo', title: 'NIS2 i cyberbezpieczeństwo', text: 'Analiza luk, wdrożenia i stały nadzór bezpieczeństwa (SOC).' },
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

      {(Object.keys(PILLARS) as Pillar[]).map((key, idx) => {
        const p = PILLARS[key];
        return (
          <section key={key} className={`py-20 lg:py-24 ${idx % 2 === 0 ? 'bg-paper-gradient' : ''}`} data-section={`services_${key}`}>
            <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
              <SectionHeading
                number={p.number}
                kicker={p.short}
                title={p.name}
                lead={p.lead}
                aside={
                  <Link href={`/oferta/${p.slug}/`} className="inline-flex items-center gap-2 rounded-full border border-ink/15 px-5 py-3 font-semibold text-ink hover:border-ink/40">
                    O obszarze <ArrowUpRight size={16} />
                  </Link>
                }
              />
              <Stagger className="mt-12 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                {servicesByPillar(key).map((s) => (
                  <StaggerItem key={s.slug}>
                    <Link href={`/uslugi/${s.slug}/`} className="spotlight group flex h-full flex-col rounded-[22px] border border-ice bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue/40 hover:shadow-[0_24px_60px_-34px_rgb(26_60_88/0.5)]">
                      <div className="flex items-start justify-between">
                        <Icon name={s.icon} size={40} className="text-ink" />
                        <ArrowUpRight size={18} className="text-ink/30 transition-all duration-500 group-hover:rotate-45 group-hover:text-blue" />
                      </div>
                      <p className="mt-6 text-lg font-bold text-ink">{s.name}</p>
                      <p className="mt-2 text-sm leading-relaxed text-muted">{s.excerpt}</p>
                    </Link>
                  </StaggerItem>
                ))}
              </Stagger>
            </div>
          </section>
        );
      })}
      <CtaBand />
    </>
  );
}
