import Link from 'next/link';
import { Fragment } from 'react';
import { PageHero } from '@/components/page/PageHero';
import { CtaBand } from '@/components/page/CtaBand';
import { Packages } from '@/components/home/Packages';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/motion/Reveal';
import { Icon, ArrowUpRight } from '@/components/icons/Icon';
import { PACKAGE_MATRIX } from '@/lib/packages';
import { PILLARS } from '@/lib/content';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Pakiety obsługi prawnej e-commerce – Start, Core, Pro',
  description: 'Stała obsługa prawna e-commerce w trzech pakietach: rejestracje EPR, monitoring prawny, compliance, konsultacje, dokumentacja sprzedażowa, windykacja i ochrona marki.',
  path: '/oferta/',
});

export default function OfferPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: 'Pakiety', path: '/oferta/' }]}
        kicker="Oferta współpracy"
        title="Pakiety dopasowane do *skali Twojej firmy.*"
        lead="Wybierz zakres obsługi odpowiadający przychodom i potrzebom Twojej organizacji. Cenę ustalamy indywidualnie po krótkiej rozmowie."
      />
      <section className="py-24" data-section="packages">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
          <Packages />
        </div>
      </section>

      <section className="bg-paper-gradient py-24" data-section="package_matrix">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
          <SectionHeading number="01" kicker="Porównanie" title="Zakres usług według pakietów" />
          <Reveal className="mt-12 overflow-x-auto rounded-[28px] border border-ice bg-white">
            <table className="w-full min-w-[760px] text-left">
              <thead>
                <tr className="border-b border-ice">
                  <th className="kicker w-[52%] px-7 py-5 text-muted">Usługa</th>
                  {['Start', 'Core', 'Pro'].map((p) => (
                    <th key={p} className={`kicker px-5 py-5 text-center ${p === 'Core' ? 'bg-ink text-kicker' : 'text-ink'}`}>
                      {p}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {PACKAGE_MATRIX.map((g) => (
                  <Fragment key={g.group}>
                    <tr>
                      <td colSpan={4} className="bg-paper px-7 py-3 font-serif text-lg text-ink">
                        {g.group}
                      </td>
                    </tr>
                    {g.rows.map((r) => (
                      <tr key={r.name} className="border-t border-ice align-top">
                        <td className="px-7 py-5">
                          <p className="font-semibold text-ink">{r.name}</p>
                          <p className="mt-1.5 text-sm leading-relaxed text-muted">{r.desc}</p>
                        </td>
                        {r.values.map((v, i) => (
                          <td key={i} className={`px-5 py-5 text-center text-sm font-semibold ${i === 1 ? 'bg-ink/[0.03]' : ''} ${v === '—' ? 'text-muted/50' : 'text-ink'}`}>
                            {v === 'W cenie' ? <Icon name="tak" size={22} className="mx-auto text-blue" /> : v}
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
          <SectionHeading number="02" kicker="Obszary" title="Usługi poza pakietami" lead="Każdą usługę możesz zamówić także jednorazowo." />
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {Object.values(PILLARS).map((p) => (
              <Link key={p.slug} href={`/oferta/${p.slug}/`} className="spotlight group flex flex-col rounded-[28px] border border-ice p-8 transition-all hover:-translate-y-1 hover:border-blue/40">
                <div className="flex items-center justify-between">
                  <span className="font-serif text-sm text-muted">{p.number}</span>
                  <ArrowUpRight size={20} className="text-blue transition-transform group-hover:rotate-45" />
                </div>
                <Icon name={p.icon} size={48} className="mt-8 text-ink" />
                <p className="mt-6 text-2xl font-bold text-ink">{p.name}</p>
                <p className="mt-3 text-muted">{p.lead}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
