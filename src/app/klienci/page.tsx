import Link from 'next/link';
import { PageHero } from '@/components/page/PageHero';
import { CtaBand } from '@/components/page/CtaBand';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Stagger, StaggerItem } from '@/components/motion/Reveal';
import { ArrowUpRight } from '@/components/icons/Icon';
import { CLIENT_LOGOS, REFERENCES } from '@/lib/content';
import { asset } from '@/lib/site';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Klienci i referencje',
  description: 'Firmy, które zaufały Rulity Consulting: KKS Lech Poznań, SodaStream, Wojas i sklepy e-commerce. Przeczytaj pisemne rekomendacje klientów.',
  path: '/klienci/',
});

export default function ClientsPage() {
  return (
    <>
      <PageHero crumbs={[{ name: 'Klienci', path: '/klienci/' }]} kicker="Klienci" title="Firmy, które *nam zaufały.*" lead="Pracujemy dla sklepów internetowych, producentów i marek sportowych. Poniżej rekomendacje, które klienci wystawili nam na piśmie." />
      <section className="py-24" data-section="client_logos">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
          <Stagger className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {CLIENT_LOGOS.map((l) => (
              <StaggerItem key={l.file} className="group grid h-28 place-items-center rounded-[20px] border border-ice bg-white px-6 transition-colors hover:border-blue/30">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={asset(`/clients/${l.file}`)} alt={l.name} className="max-h-12 w-auto max-w-full object-contain opacity-70 grayscale transition-all duration-500 group-hover:opacity-100 group-hover:grayscale-0" loading="lazy" />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
      <section className="bg-paper-gradient py-24" data-section="references">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
          <SectionHeading number="01" kicker="Referencje" title="Rekomendacje na piśmie" lead="Każda rekomendacja ma oryginał w PDF do pobrania." />
          <Stagger className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {REFERENCES.map((r) => (
              <StaggerItem key={r.slug}>
                <Link href={`/klienci/${r.slug}/`} className="spotlight group flex h-full flex-col rounded-[24px] border border-ice bg-white p-7 transition-all hover:-translate-y-1 hover:shadow-[0_24px_60px_-34px_rgb(26_60_88/0.5)]">
                  <div className="flex items-center justify-between">
                    <span className="grid size-12 place-items-center rounded-full bg-ink font-serif text-lg text-white">{r.company.slice(0, 1)}</span>
                    <ArrowUpRight size={18} className="text-ink/30 transition-all group-hover:rotate-45 group-hover:text-blue" />
                  </div>
                  <p className="mt-6 text-lg font-bold text-ink">{r.company}</p>
                  {r.date && <p className="text-xs text-muted">{r.date}</p>}
                  <p className="mt-4 line-clamp-4 font-serif text-[1.05rem] leading-snug text-ink/80">„{r.quote.find((q) => q.length > 60) ?? r.quote[0]}”</p>
                  <div className="mt-auto flex flex-wrap gap-2 pt-6">
                    {r.facts.slice(0, 2).map((f) => (
                      <span key={f.label} className="rounded-full bg-paper px-3 py-1 text-xs font-medium text-ink">
                        {f.value}
                      </span>
                    ))}
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
