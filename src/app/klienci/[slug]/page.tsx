import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PageHero } from '@/components/page/PageHero';
import { CtaBand } from '@/components/page/CtaBand';
import { Reveal } from '@/components/motion/Reveal';
import { Icon, Arrow } from '@/components/icons/Icon';
import { REFERENCES } from '@/lib/content';
import { asset } from '@/lib/site';
import { pageMeta } from '@/lib/seo';

export const dynamicParams = false;
export function generateStaticParams() {
  return REFERENCES.map((r) => ({ slug: r.slug }));
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const r = REFERENCES.find((x) => x.slug === slug);
  if (!r) return {};
  return pageMeta({ title: `Referencje – ${r.company}`, description: r.description, path: `/klienci/${r.slug}/`, canonicalSource: r.source });
}

export default async function RefPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const r = REFERENCES.find((x) => x.slug === slug);
  if (!r) notFound();
  return (
    <>
      <PageHero crumbs={[{ name: 'Klienci', path: '/klienci/' }, { name: r.company, path: `/klienci/${r.slug}/` }]} kicker="Referencje i rekomendacja" title={r.company} lead={r.date} />
      <section className="py-24" data-section="reference">
        <div className="mx-auto grid max-w-[1320px] gap-12 px-6 lg:grid-cols-[320px_1fr] lg:px-10">
          <Reveal>
            <dl className="space-y-0 border-t-2 border-off-navy">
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
                  <span className="block font-semibold text-ink">Oryginał referencji (PDF)</span>
                  <span className="text-sm text-muted">Otwórz w nowym oknie</span>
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
                  <span className="text-sm text-muted">
                    {r.role}
                    {r.role ? ', ' : ''}
                    {r.company}
                  </span>
                </span>
              </figcaption>
            </figure>
            <Link href="/klienci/" className="mt-12 inline-flex items-center gap-2 font-semibold text-blue">
              <Arrow size={16} className="rotate-180" /> Wszystkie referencje
            </Link>
          </Reveal>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
