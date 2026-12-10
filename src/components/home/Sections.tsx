import Link from 'next/link';
import { CLIENT_LOGOS, getArticles, getEpr, getHome, getMapCountries, getPartners, getRegulaminy, formatDate } from '@/lib/content';
import { asset, CONTACT_PERSON, COMPANY, tel, mediaSrcSet } from '@/lib/site';
import { href, type Locale } from '@/i18n/config';
import { ui } from '@/i18n/ui';
import { Reveal, Stagger, StaggerItem } from '../motion/Reveal';
import { CountUp } from '../motion/CountUp';
import { Marquee } from '../motion/Marquee';
import { SectionHeading } from '../ui/SectionHeading';
import { Icon, ArrowUpRight, Arrow } from '../icons/Icon';
import { Flag } from '../ui/Flag';
import { Button, Kicker } from '../ui/Button';
import { Sygnet } from '../ui/Logo';
import { Rich } from '../ui/Rich';
import { LazyMap } from './LazyMap';

type L = { locale: Locale };

export function mapCountries(locale: Locale) {
  return getMapCountries(locale, (s) => href(locale, 'epr', s), (s) => href(locale, 'terms', s));
}

/* -------------------------------------------------- KPI */
export function KpiRow({ locale }: L) {
  const kpis = getHome(locale).kpis;
  return (
    <section data-section="kpi" className="relative z-10 mx-auto -mt-24 max-w-[1320px] px-6 lg:-mt-28 lg:px-10">
      <Stagger className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
        {kpis.map((k, i) => {
          const accent = i === 0;
          return (
            <StaggerItem
              key={k.label}
              className={`spotlight group relative overflow-hidden rounded-[24px] border p-6 transition-transform duration-500 hover:-translate-y-1 lg:p-7 ${
                accent ? 'border-blue bg-blue text-white shadow-[0_30px_60px_-25px_rgb(37_99_235/0.8)]' : 'border-ice bg-white text-ink shadow-[0_30px_60px_-30px_rgb(26_60_88/0.35)]'
              }`}
            >
              <div className="flex items-start justify-between">
                <p className={`kicker ${accent ? 'text-white/80' : 'text-muted'}`}>{k.label}</p>
                <Icon name={k.icon} size={26} className={accent ? 'text-white' : 'text-ink'} fill={accent ? 'rgb(255 255 255 / 0.35)' : undefined} />
              </div>
              <p className="mt-6 font-sans text-[clamp(2.6rem,5vw,4rem)] font-bold leading-none tracking-[-0.03em]">
                <CountUp to={k.value} suffix={k.suffix} />
              </p>
              <p className={`mt-3 text-sm ${accent ? 'text-white/85' : 'text-muted'}`}>{k.desc}</p>
            </StaggerItem>
          );
        })}
      </Stagger>
    </section>
  );
}

/* -------------------------------------------------- logotypy */
export function ClientLogos({ locale }: L) {
  return (
    <section data-section="logos" className="py-20 lg:py-24">
      <Reveal>
        <p className="kicker text-center text-muted">{getHome(locale).logosTitle}</p>
      </Reveal>
      <Marquee className="mt-10" speed={50}>
        {CLIENT_LOGOS.map((l) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={l.file} src={asset(`/clients/${l.file}`)} alt={l.name} width={l.w} height={l.h} className="h-9 w-auto max-w-[170px] object-contain opacity-60 grayscale transition-all duration-500 hover:opacity-100 hover:grayscale-0 md:h-11" loading="lazy" />
        ))}
      </Marquee>
    </section>
  );
}

/* -------------------------------------------------- pasek rynków (flagi) */
export function MarketsStrip({ locale }: L) {
  const items = getEpr(locale);
  return (
    <section data-section="markets_strip" aria-label={locale === 'pl' ? 'Rynki, na których działamy' : 'Markets we cover'} className="border-y border-ice bg-paper/60 py-5">
      <Marquee speed={60} reverse>
        {items.map((c) => (
          <Link key={c.slug} href={href(locale, 'epr', c.slug)} className="group inline-flex items-center gap-2.5 whitespace-nowrap text-sm font-semibold text-ink/70 transition-colors hover:text-ink" data-track="markets_strip">
            <Flag code={c.flag} size={22} />
            {c.country}
            <span className="text-xs font-medium text-muted transition-colors group-hover:text-blue">EPR</span>
          </Link>
        ))}
      </Marquee>
    </section>
  );
}

/* -------------------------------------------------- problemy */
export function Problems({ locale }: L) {
  const p = getHome(locale).problems;
  return (
    <section data-section="problems" className="bg-paper-gradient relative overflow-hidden py-24 lg:py-32">
      <div className="grid-lines-light absolute inset-0" aria-hidden />
      <div className="relative mx-auto max-w-[1320px] px-6 lg:px-10">
        <SectionHeading number="01" kicker={p.kicker} title={p.title} lead={p.lead} />
        <Stagger className="-mx-6 mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-4 [scrollbar-width:none] md:mx-0 md:mt-16 md:grid md:snap-none md:grid-cols-2 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-3">
          {p.items.map((it, i) => (
            <StaggerItem key={it.title} className="spotlight group relative flex w-[82%] shrink-0 snap-start flex-col rounded-[24px] border border-ice bg-white p-7 md:w-auto transition-all duration-500 hover:-translate-y-1 hover:border-blue/30 hover:shadow-[0_30px_60px_-30px_rgb(26_60_88/0.35)]">
              <div className="flex items-center justify-between">
                <Icon name={it.icon} size={44} className="text-ink" />
                <span className="font-serif text-sm text-muted/70">0{i + 1}</span>
              </div>
              <h3 className="mt-8 text-xl font-bold leading-snug tracking-[-0.01em] text-ink">{it.title}</h3>
              <p className="mt-3 text-[0.97rem] leading-relaxed text-muted">{it.text}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

/* -------------------------------------------------- mapa */
export function MapSection({ locale }: L) {
  const m = getHome(locale).map;
  const t = ui(locale).section;
  const epr = getEpr(locale);
  const regs = getRegulaminy(locale);
  return (
    <section id="mapa" data-section="map" className="relative overflow-hidden py-24 lg:py-32">
      <div className="mx-auto grid max-w-[1320px] items-center gap-14 px-6 lg:grid-cols-[1fr_1.15fr] lg:px-10">
        <div>
          <SectionHeading number="03" kicker={m.kicker} title={m.title} lead={m.lead} />
          <Reveal delay={0.15}>
            <div className="mt-10 grid grid-cols-2 gap-3">
              {[
                { n: epr.length, label: t.eprGuides, link: href(locale, 'epr'), cta: t.seeCountries },
                { n: regs.length, label: t.termsMarkets, link: href(locale, 'terms'), cta: t.seeMarkets },
              ].map((c) => (
                <Link key={c.link} href={c.link} className="spotlight group rounded-2xl border border-ice bg-white p-5 transition-colors hover:border-blue/40">
                  <p className="text-4xl font-bold tracking-tight text-ink">
                    <CountUp to={c.n} />
                  </p>
                  <p className="mt-1 text-sm text-muted">{c.label}</p>
                  <p className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-blue">
                    {c.cta} <ArrowUpRight size={14} className="transition-transform group-hover:rotate-45" />
                  </p>
                </Link>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-8 flex flex-wrap gap-2">
              {epr.slice(0, 14).map((c) => (
                <Link key={c.slug} href={href(locale, 'epr', c.slug)} className="inline-flex items-center gap-2 rounded-full border border-ice bg-white py-1 pl-1 pr-3 text-sm font-medium text-ink transition-colors hover:border-blue/40 hover:text-blue">
                  <Flag code={c.flag} size={22} />
                  {c.country}
                </Link>
              ))}
              <Link href={href(locale, 'epr')} className="inline-flex items-center rounded-full bg-ink px-3.5 py-1 text-sm font-semibold text-white">
                +{epr.length - 14}
              </Link>
            </div>
          </Reveal>
        </div>
        <Reveal delay={0.1} className="relative">
          <div className="bg-paper-gradient relative overflow-hidden rounded-[40px] border border-ice p-4 sm:p-8">
            <LazyMap countries={mapCountries(locale)} variant="light" className="aspect-[10/9] w-full" />
            <div className="absolute bottom-5 left-6 flex items-center gap-4 text-xs text-muted">
              <span className="flex items-center gap-2">
                <span className="size-3 rounded-[3px] bg-[#a9c7e6]" />
                {t.countries}
              </span>
              <span className="flex items-center gap-2">
                <span className="size-3 rounded-[3px] bg-blue" />
                {t.selected}
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* -------------------------------------------------- proces */
export function Process({ locale }: L) {
  const p = getHome(locale).process;
  return (
    <section data-section="process" className="bg-ink-gradient grain relative overflow-hidden rounded-[40px] py-24 text-white md:mx-4 md:rounded-[56px] lg:py-32">
      <div className="grid-lines absolute inset-0" aria-hidden />
      <div className="relative mx-auto max-w-[1320px] px-6 lg:px-10">
        <SectionHeading dark number="04" kicker={p.kicker} title={p.title} aside={<Button href={href(locale, 'contact')} variant="light" track="process_cta">{p.cta}</Button>} />
        <Stagger className="relative mt-20 grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          <div aria-hidden className="absolute left-0 right-0 top-[27px] hidden h-px bg-gradient-to-r from-kicker/60 via-white/20 to-transparent lg:block" />
          {p.steps.map((s, i) => (
            <StaggerItem key={s.title} className="relative">
              <div className="flex items-center gap-4">
                <span className="relative z-10 grid size-14 place-items-center rounded-full border border-white/20 bg-ink font-serif text-lg text-white">0{i + 1}</span>
                <Icon name={s.icon} size={30} className="text-white" fill="rgb(147 185 245 / 0.45)" />
              </div>
              <h3 className="mt-7 text-xl font-bold">{s.title}</h3>
              <p className="mt-3 leading-relaxed text-ice/90">{s.text}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

/* -------------------------------------------------- ekosystem */
export function Ecosystem({ locale }: L) {
  const e = getHome(locale).ecosystem;
  const t = ui(locale).section;
  return (
    <section data-section="ecosystem" className="py-24 lg:py-32">
      <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
        <SectionHeading number="07" kicker={e.kicker} title={e.title} lead={e.lead} />
        <div className="mt-16 grid gap-4 lg:grid-cols-[1.1fr_1fr]">
          <Reveal className="bg-ink-gradient grain relative overflow-hidden rounded-[32px] p-8 text-white lg:p-12">
            <Sygnet variant="white" className="absolute -bottom-20 -right-16 h-80 w-auto rotate-[14.88deg] opacity-10" />
            <Kicker tone="light">Rulity Finance</Kicker>
            <h3 className="display mt-5 max-w-md text-4xl">{e.financeTitle}</h3>
            <p className="mt-5 max-w-md text-ice">{e.financeText}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={href(locale, 'services', 'ksiegowosc-dla-e-commerce-rulity-finance')} variant="light" track="finance_cta">
                {e.financeCta}
              </Button>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="rounded-[32px] border border-ice bg-paper p-8 lg:p-10">
            <div className="flex items-center justify-between">
              <Kicker>{t.partners}</Kicker>
              <Link href={href(locale, 'partners')} className="inline-flex items-center gap-1 text-sm font-semibold text-blue">
                {t.partnersAll} <ArrowUpRight size={14} />
              </Link>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {getPartners(locale).filter((p) => p.logo).slice(0, 9).map((p) => (
                <div key={p.slug} className="grid h-20 place-items-center rounded-2xl border border-ice bg-white px-4" title={p.name}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={asset(p.logo!)} alt={p.name} className="max-h-9 w-auto max-w-full object-contain" loading="lazy" />
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------- wiedza */
export function Knowledge({ locale }: L) {
  const k = getHome(locale).knowledge;
  const t = ui(locale);
  return (
    <section data-section="knowledge" className="bg-paper-gradient py-24 lg:py-32">
      <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
        <SectionHeading number="08" kicker={k.kicker} title={k.title} aside={<Button href={href(locale, 'insights')} variant="ghost" track="knowledge_all">{t.cta.seeAll}</Button>} />
        <Stagger className="mt-14 grid gap-5 md:grid-cols-3">
          {getArticles(locale).slice(0, 3).map((a) => (
            <StaggerItem key={a.slug} as="article">
              <Link href={href(locale, 'insights', a.slug)} className="group block h-full overflow-hidden rounded-[24px] border border-ice bg-white transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgb(26_60_88/0.4)]">
                <div className="aspect-[16/10] overflow-hidden bg-ice">
                  {a.image && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={asset(a.image)} srcSet={mediaSrcSet(a.image)} sizes="(max-width: 768px) 100vw, 420px" alt="" className="size-full object-cover transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-105" loading="lazy" />
                  )}
                </div>
                <div className="p-6">
                  <p className="text-xs font-medium text-muted">{formatDate(a.date, locale)}</p>
                  <h3 className="mt-3 text-lg font-bold leading-snug text-ink">{a.title}</h3>
                  <p className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-blue">
                    {t.cta.read} <Arrow size={14} className="transition-transform group-hover:translate-x-1" />
                  </p>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

/* -------------------------------------------------- CTA końcowe */
export function FinalCta({ locale }: L) {
  const c = getHome(locale).finalCta;
  return (
    <section data-section="final_cta" className="px-3 py-20 md:px-4 lg:py-28">
      <div className="bg-ink-gradient grain relative mx-auto max-w-[1400px] overflow-hidden rounded-[40px] px-6 py-16 text-white md:rounded-[56px] lg:px-16 lg:py-24">
        <div className="grid-lines absolute inset-0" aria-hidden />
        <div aria-hidden className="absolute -right-24 -top-24 size-[420px] rounded-full bg-[radial-gradient(closest-side,rgb(37_99_235/0.48),transparent)] scale-150" />
        <Sygnet variant="white" className="pointer-events-none absolute -right-10 top-1/2 hidden h-[520px] w-auto -translate-y-1/2 rotate-[14.88deg] opacity-[0.08] lg:block" />
        <div className="relative grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:items-end">
          <div>
            <Kicker tone="light">{c.kicker}</Kicker>
            <h2 className="display mt-6 text-[clamp(2.4rem,5.5vw,4.8rem)]">
              <Rich text={c.title} accent="text-kicker" />
            </h2>
            <p className="mt-6 max-w-xl text-lg text-ice">{c.text}</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button href={href(locale, 'contact')} track="final_cta_consultation">{c.cta}</Button>
              <Button href={tel(COMPANY.mainPhone)} variant="ghost-light" arrow={false} track="final_cta_phone">
                {COMPANY.mainPhone}
              </Button>
            </div>
          </div>
          <div className="rounded-[28px] border border-white/15 bg-white/[0.06] p-7 backdrop-blur">
            <div className="flex items-center gap-4">
              <span className="grid size-16 place-items-center rounded-full bg-white/10 font-serif text-2xl">MF</span>
              <div>
                <p className="text-lg font-semibold">{CONTACT_PERSON.name}</p>
                <p className="text-sm text-ice">{CONTACT_PERSON.role[locale]}</p>
              </div>
            </div>
            <div className="mt-6 space-y-2 text-sm">
              {CONTACT_PERSON.phones.map((p) => (
                <a key={p} href={tel(p)} className="flex items-center gap-3 text-white hover:text-kicker">
                  <Icon name="telefon" size={18} fill="rgb(147 185 245 / 0.45)" /> {p}
                </a>
              ))}
              <a href={`mailto:${CONTACT_PERSON.email}`} className="flex items-center gap-3 text-white hover:text-kicker">
                <Icon name="email" size={18} fill="rgb(147 185 245 / 0.45)" /> {CONTACT_PERSON.email}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
