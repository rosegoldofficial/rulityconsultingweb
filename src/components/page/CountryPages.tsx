import { CountryCard } from './CountryCard';
import Link from 'next/link';
import { PageHero } from './PageHero';
import { ArticleBody } from './ArticleBody';
import { CtaBand } from './CtaBand';
import { LazyMap } from '../home/LazyMap';
import { mapCountries } from '../home/Sections';
import { Flag } from '../ui/Flag';
import { SectionHeading } from '../ui/SectionHeading';
import { Stagger, StaggerItem, Reveal } from '../motion/Reveal';
import { Icon, ArrowUpRight } from '../icons/Icon';
import type { CountryPage } from '@/lib/content';
import { renderMarkdown } from '@/lib/markdown';
import { href, type Locale, type RouteKey } from '@/i18n/config';
import { ui } from '@/i18n/ui';

type Kind = 'epr' | 'regulamin';
const ICON: Record<Kind, string> = { epr: 'recykling', regulamin: 'przepisy' };
const ROUTE: Record<Kind, RouteKey> = { epr: 'epr', regulamin: 'terms' };

function cfg(kind: Kind, locale: Locale) {
  const t = ui(locale);
  return kind === 'epr'
    ? { route: ROUTE.epr, hubName: t.pages.epr.crumb, label: t.section.eprRegistration, other: { route: ROUTE.regulamin, label: t.section.storeTerms } }
    : { route: ROUTE.regulamin, hubName: t.pages.terms.crumb, label: t.section.storeTerms, other: { route: ROUTE.epr, label: t.section.eprRegistration } };
}

export function CountryHub({ kind, items, intro, hubMd, locale }: { kind: Kind; items: CountryPage[]; intro: { title: string; lead: string }; hubMd?: string; locale: Locale }) {
  const c = cfg(kind, locale);
  const t = ui(locale);
  return (
    <>
      <PageHero
        locale={locale}
        crumbs={[{ name: c.hubName, path: href(locale, c.route) }]}
        kicker={
          <>
            <Icon name={ICON[kind]} size={20} className="text-white" fill="rgb(147 185 245 / 0.5)" /> {items.length} {t.section.markets}
          </>
        }
        title={intro.title}
        lead={intro.lead}
        size="lg"
        aside={<LazyMap countries={mapCountries(locale)} variant="dark" autoplay className="hidden aspect-[10/9] w-full lg:block" />}
      />
      <section className="py-24" data-section="country_grid">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
          <SectionHeading kicker={t.pages.countryGrid.kicker} title={t.pages.countryGrid.title} lead={t.pages.countryGrid.lead} />
          <Stagger className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">
            {items.map((it) => (
              <StaggerItem key={it.slug}>
                <Link href={href(locale, c.route, it.slug)} className="spotlight group flex h-full flex-col rounded-[20px] bg-paper hover:bg-white hover:shadow-[0_24px_60px_-36px_rgb(26_60_88/0.45)] p-5 transition-all hover:-translate-y-1 hover:shadow-[0_24px_60px_-34px_rgb(26_60_88/0.5)]">
                  <div className="flex items-center justify-between">
                    <Flag code={it.flag} size={40} alt={it.country} />
                    <ArrowUpRight size={16} className="text-ink/25 transition-all group-hover:rotate-45 group-hover:text-blue" />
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
              <div className="prose-rulity" dangerouslySetInnerHTML={{ __html: renderMarkdown(hubMd, locale) }} />
            </Reveal>
          </div>
        </section>
      )}
      <CtaBand locale={locale} />
    </>
  );
}

export function CountryDetail({ kind, item, all, otherExists, locale }: { kind: Kind; item: CountryPage; all: CountryPage[]; otherExists: boolean; locale: Locale }) {
  const c = cfg(kind, locale);
  const t = ui(locale).section;
  const idx = all.findIndex((x) => x.slug === item.slug);
  const neighbours = [all[(idx - 1 + all.length) % all.length], all[(idx + 1) % all.length]];
  return (
    <>
      <PageHero
        locale={locale}
        crumbs={[
          { name: c.hubName, path: href(locale, c.route) },
          { name: item.country, path: href(locale, c.route, item.slug) },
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
            <LazyMap countries={mapCountries(locale)} variant="dark" focus={item.mapIdx} interactive={false} className="aspect-[10/9] w-full" />
          </div>
        }
      >
        {otherExists && (
          <Link href={href(locale, c.other.route, item.slug)} className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-3 text-sm font-semibold text-white hover:border-white/60">
            {c.other.label}: {item.country} <ArrowUpRight size={16} />
          </Link>
        )}
      </PageHero>
      {kind === 'epr' && <CountryCard item={item} locale={locale} />}
      <ArticleBody
        locale={locale}
        md={item.body}
        topic={`${c.label} – ${item.country}`}
        after={
          <div className="mt-20 grid gap-3 border-t border-ice pt-10 sm:grid-cols-2" data-section="country_nav">
            {neighbours.map((n, i) => (
              <Link key={n.slug} href={href(locale, c.route, n.slug)} className={`bg-paper hover:bg-white hover:shadow-[0_24px_60px_-36px_rgb(26_60_88/0.45)] group flex items-center gap-4 rounded-2xl p-5 ${i === 1 ? 'sm:flex-row-reverse sm:text-right' : ''}`}>
                <Flag code={n.flag} size={36} />
                <span>
                  <span className="block text-xs text-muted">{i === 0 ? t.prevCountry : t.nextCountry}</span>
                  <span className="font-semibold text-ink">{n.country}</span>
                </span>
              </Link>
            ))}
          </div>
        }
      />
      <CtaBand locale={locale} />
    </>
  );
}
