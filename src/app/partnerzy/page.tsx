import { PageHero } from '@/components/page/PageHero';
import { CtaBand } from '@/components/page/CtaBand';
import { Stagger, StaggerItem } from '@/components/motion/Reveal';
import { ArrowUpRight } from '@/components/icons/Icon';
import { PARTNERS } from '@/lib/content';
import { asset } from '@/lib/site';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Partnerzy',
  description: 'Partnerzy Rulity Consulting: fulfillment, organizacje odzysku EPR, księgowość, software, fiskalizacja, marketplace i marketing.',
  path: '/partnerzy/',
  canonicalSource: 'https://rulity.pl/partnerstwa/',
});

export default function PartnersPage() {
  const cats = [...new Set(PARTNERS.map((p) => p.label))];
  return (
    <>
      <PageHero crumbs={[{ name: 'Partnerzy', path: '/partnerzy/' }]} kicker="Dla klientów Rulity" title="Sprawdzeni *partnerzy.*" lead={`${PARTNERS.length} firm, z którymi współpracujemy: od fulfillmentu i organizacji odzysku po księgowość i narzędzia do sprzedaży.`} />
      <section className="py-24" data-section="partners">
        <div className="mx-auto max-w-[1320px] space-y-16 px-6 lg:px-10">
          {cats.map((c) => (
            <div key={c}>
              <p className="kicker flex items-center gap-3 text-blue">
                <span className="size-[7px] rounded-[2px] bg-current" />
                {c}
              </p>
              <Stagger className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {PARTNERS.filter((p) => p.label === c).map((p) => {
                  const Inner = (
                    <>
                      <div className="grid h-16 place-items-start">
                        {p.logo ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={asset(p.logo)} alt={p.name} className="max-h-12 w-auto max-w-[180px] object-contain" loading="lazy" />
                        ) : (
                          <span className="text-2xl font-bold text-ink">{p.name}</span>
                        )}
                      </div>
                      <p className="mt-5 font-bold text-ink">{p.name}</p>
                      <p className="mt-2 text-sm leading-relaxed text-muted">{p.desc}</p>
                      {p.href && (
                        <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-blue">
                          Strona partnera <ArrowUpRight size={14} />
                        </span>
                      )}
                    </>
                  );
                  return (
                    <StaggerItem key={p.name} className="h-full">
                      {p.href ? (
                        <a href={p.href} target="_blank" rel="noopener" className="spotlight block h-full rounded-[24px] border border-ice bg-white p-7 transition-all hover:-translate-y-1 hover:border-blue/40">
                          {Inner}
                        </a>
                      ) : (
                        <div className="h-full rounded-[24px] border border-ice bg-white p-7">{Inner}</div>
                      )}
                    </StaggerItem>
                  );
                })}
              </Stagger>
            </div>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
