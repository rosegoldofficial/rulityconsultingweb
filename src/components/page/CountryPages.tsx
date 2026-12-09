import Link from 'next/link';
import { PageHero } from './PageHero';
import { ArticleBody } from './ArticleBody';
import { CtaBand } from './CtaBand';
import { EuropeMap } from '../home/EuropeMap';
import { Flag } from '../ui/Flag';
import { SectionHeading } from '../ui/SectionHeading';
import { Stagger, StaggerItem, Reveal } from '../motion/Reveal';
import { Icon, ArrowUpRight } from '../icons/Icon';
import type { CountryPage } from '@/lib/content';
import { renderMarkdown } from '@/lib/markdown';

type Kind = 'epr' | 'regulamin';
const CFG: Record<Kind, { base: string; hubName: string; label: string; icon: string; other: { base: string; label: string } }> = {
  epr: { base: '/epr/', hubName: 'Rejestracja EPR', label: 'Rejestracja EPR', icon: 'recykling', other: { base: '/regulamin-sklepu/', label: 'Regulamin sklepu' } },
  regulamin: { base: '/regulamin-sklepu/', hubName: 'Regulaminy sklepów', label: 'Regulamin sklepu', icon: 'przepisy', other: { base: '/epr/', label: 'Rejestracja EPR' } },
};

export function CountryHub({ kind, items, intro, hubMd }: { kind: Kind; items: CountryPage[]; intro: { title: string; lead: string }; hubMd?: string }) {
  const c = CFG[kind];
  return (
    <>
      <PageHero
        crumbs={[{ name: c.hubName, path: c.base }]}
        kicker={
          <>
            <Icon name={c.icon} size={20} className="text-white" fill="rgb(147 185 245 / 0.5)" /> {items.length} rynków
          </>
        }
        title={intro.title}
        lead={intro.lead}
        size="lg"
        aside={<EuropeMap variant="dark" autoplay className="hidden aspect-[10/9] w-full lg:block" />}
      />
      <section className="py-24" data-section="country_grid">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
          <SectionHeading number="01" kicker="Wybierz kraj" title="Przewodniki krajowe" lead="Każdy przewodnik opisuje lokalne przepisy, instytucje, obowiązki i to, jak możemy pomóc." />
          <Stagger className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">
            {items.map((it) => (
              <StaggerItem key={it.slug}>
                <Link href={`${c.base}${it.slug}/`} className="spotlight group flex h-full flex-col rounded-[20px] border border-ice bg-white p-5 transition-all hover:-translate-y-1 hover:border-blue/40 hover:shadow-[0_24px_60px_-34px_rgb(26_60_88/0.5)]">
                  <div className="flex items-center justify-between">
                    <Flag code={it.flag} size={40} alt={it.country} />
                    <ArrowUpRight size={16} className="text-ink/30 transition-all group-hover:rotate-45 group-hover:text-blue" />
                  </div>
                  <p className="mt-5 font-bold text-ink">{it.country}</p>
                  <p className="mt-1 text-xs text-muted">{c.label}</p>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
      {hubMd && (
        <section className="bg-paper-gradient py-24" data-section="country_hub_text">
          <div className="mx-auto max-w-[860px] px-6">
            <Reveal>
              <div className="prose-rulity" dangerouslySetInnerHTML={{ __html: renderMarkdown(hubMd) }} />
            </Reveal>
          </div>
        </section>
      )}
      <CtaBand />
    </>
  );
}

export function CountryDetail({ kind, item, all, otherExists }: { kind: Kind; item: CountryPage; all: CountryPage[]; otherExists: boolean }) {
  const c = CFG[kind];
  const idx = all.findIndex((x) => x.slug === item.slug);
  const neighbours = [all[(idx - 1 + all.length) % all.length], all[(idx + 1) % all.length]];
  return (
    <>
      <PageHero
        crumbs={[
          { name: c.hubName, path: c.base },
          { name: item.country, path: `${c.base}${item.slug}/` },
        ]}
        kicker={
          <>
            <Flag code={item.flag} size={22} /> {item.country} · {c.label}
          </>
        }
        title={item.title}
        lead={item.description}
        aside={
          <div className="relative hidden lg:block">
            <EuropeMap variant="dark" focus={item.mapIdx} interactive={false} className="aspect-[10/9] w-full" />
          </div>
        }
      >
        {otherExists && (
          <Link href={`${c.other.base}${item.slug}/`} className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-3 text-sm font-semibold text-white hover:border-white/60">
            {c.other.label}: {item.country} <ArrowUpRight size={16} />
          </Link>
        )}
      </PageHero>
      <ArticleBody
        md={item.body}
        topic={`${c.label} – ${item.country}`}
        after={
          <div className="mt-20 grid gap-3 border-t border-ice pt-10 sm:grid-cols-2" data-section="country_nav">
            {neighbours.map((n, i) => (
              <Link key={n.slug} href={`${c.base}${n.slug}/`} className={`group flex items-center gap-4 rounded-2xl border border-ice p-5 hover:border-blue/40 ${i === 1 ? 'sm:flex-row-reverse sm:text-right' : ''}`}>
                <Flag code={n.flag} size={36} />
                <span>
                  <span className="block text-xs text-muted">{i === 0 ? 'Poprzedni kraj' : 'Następny kraj'}</span>
                  <span className="font-semibold text-ink">{n.country}</span>
                </span>
              </Link>
            ))}
          </div>
        }
      />
      <CtaBand />
    </>
  );
}
