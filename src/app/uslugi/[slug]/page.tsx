import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PageHero } from '@/components/page/PageHero';
import { ArticleBody } from '@/components/page/ArticleBody';
import { CtaBand } from '@/components/page/CtaBand';
import { Icon, ArrowUpRight } from '@/components/icons/Icon';
import { PILLARS, SERVICES } from '@/lib/content';
import { asset, SITE_URL, COMPANY } from '@/lib/site';
import { jsonLd, pageMeta } from '@/lib/seo';

export const dynamicParams = false;
export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = SERVICES.find((x) => x.slug === slug);
  if (!s) return {};
  return pageMeta({ title: s.name, description: s.description, path: `/uslugi/${s.slug}/`, canonicalSource: s.source });
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = SERVICES.find((x) => x.slug === slug);
  if (!s) notFound();
  const pillar = PILLARS[s.pillar];
  const related = SERVICES.filter((x) => x.pillar === s.pillar && x.slug !== s.slug).slice(0, 3);
  const ld = { '@context': 'https://schema.org', '@type': 'Service', name: s.name, description: s.description, provider: { '@id': `${SITE_URL}/#organization`, name: COMPANY.legalName }, areaServed: 'EU', url: `${SITE_URL}/uslugi/${s.slug}/` };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(ld)} />
      <PageHero
        crumbs={[
          { name: 'Usługi', path: '/uslugi/' },
          { name: pillar.short, path: `/oferta/${pillar.slug}/` },
          { name: s.name, path: `/uslugi/${s.slug}/` },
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
        md={s.body}
        topic={s.name}
        after={
          related.length > 0 && (
            <div className="mt-20 border-t border-ice pt-10" data-section="related_services">
              <p className="kicker text-blue">Powiązane usługi</p>
              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {related.map((r) => (
                  <Link key={r.slug} href={`/uslugi/${r.slug}/`} className="spotlight group rounded-2xl border border-ice p-5 transition-colors hover:border-blue/40">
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
      <CtaBand />
    </>
  );
}
