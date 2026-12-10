import { EprMatrix } from '@/components/page/EprMatrix';
import { EprCheckTeaser } from '@/components/tools/EprCheckTeaser';
import { notFound } from 'next/navigation';
import { CountryDetail, CountryHub } from '@/components/page/CountryPages';
import { getEpr, getIntro, getRegulaminy } from '@/lib/content';
import { pageMeta } from '@/lib/seo';
import { href, type Locale } from '@/i18n/config';
import { ui } from '@/i18n/ui';

type Kind = 'epr' | 'regulamin';
const list = (k: Kind, l: Locale) => (k === 'epr' ? getEpr(l) : getRegulaminy(l));
const other = (k: Kind, l: Locale) => (k === 'epr' ? getRegulaminy(l) : getEpr(l));
const route = (k: Kind): 'epr' | 'terms' => (k === 'epr' ? 'epr' : 'terms');
const SRC = { epr: 'https://rulity.pl/rozwiazania/rejestracja-epr-w-europie/', regulamin: 'https://rulity.pl/rozwiazania/regulamin-sklepu-internetowego-w-europie/' };

const texts = (k: Kind, l: Locale) => (k === 'epr' ? ui(l).pages.epr : ui(l).pages.terms);

export function countryHubMeta(kind: Kind, locale: Locale) {
  const p = texts(kind, locale);
  return pageMeta({ title: p.title, description: p.desc, path: href(locale, route(kind)), locale, canonicalSource: locale === 'pl' ? SRC[kind] : SRC[kind].replace('rulity.pl/', 'rulity.pl/en/') });
}

export function CountryHubView({ kind, locale }: { kind: Kind; locale: Locale }) {
  const p = texts(kind, locale);
  return (
    <>
      <CountryHub kind={kind} locale={locale} items={list(kind, locale)} hubMd={getIntro(locale, kind === 'epr' ? 'epr' : 'regulaminy')} intro={{ title: p.h1, lead: p.lead }} />
      {kind === 'epr' && <EprMatrix locale={locale} />}
      {kind === 'epr' && <EprCheckTeaser locale={locale} />}
    </>
  );
}

export const countryParams = (kind: Kind, locale: Locale) => list(kind, locale).map((c) => ({ kraj: c.slug }));

export function countryMeta(kind: Kind, locale: Locale, slug: string) {
  const c = list(kind, locale).find((x) => x.slug === slug);
  if (!c) return {};
  return pageMeta({ title: texts(kind, locale).metaTitle(c.country), description: c.description, path: href(locale, route(kind), c.slug), locale, canonicalSource: c.source });
}

export function CountryView({ kind, locale, slug }: { kind: Kind; locale: Locale; slug: string }) {
  const all = list(kind, locale);
  const c = all.find((x) => x.slug === slug);
  if (!c) notFound();
  return <CountryDetail kind={kind} locale={locale} item={c} all={all} otherExists={other(kind, locale).some((r) => r.slug === c.slug)} />;
}
