import { PageHero } from '@/components/page/PageHero';
import { CtaBand } from '@/components/page/CtaBand';
import { ClientLogos } from '@/components/home/Sections';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal, Stagger, StaggerItem } from '@/components/motion/Reveal';
import { CountUp } from '@/components/motion/CountUp';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/icons/Icon';
import { Rich, noPeriod } from '@/components/ui/Rich';
import { Sygnet } from '@/components/ui/Logo';
import { CLIENT_LOGOS, getAbout, getEpr, getPartners, getPillars, getReferences, getRegulaminy, getServices, getTeam } from '@/lib/content';
import Link from 'next/link';
import { asset, COMPANY } from '@/lib/site';
import { Flag } from '@/components/ui/Flag';
import { pageMeta } from '@/lib/seo';
import { href, type Locale } from '@/i18n/config';
import { ui } from '@/i18n/ui';

export function aboutMeta(locale: Locale) {
  const a = getAbout(locale);
  return pageMeta({ title: a.seoTitle, description: a.seoDescription, path: href(locale, 'about'), locale });
}

function ExampleBadge({ locale }: { locale: Locale }) {
  return <span className="inline-flex rounded-full bg-gold px-3 py-1 text-xs font-semibold text-white">{ui(locale).section.exampleBadge}</span>;
}

export function AboutView({ locale }: { locale: Locale }) {
  const a = getAbout(locale);
  const t = ui(locale);
  const pl = locale === 'pl';
  const facts = [
    { v: getEpr(locale).length, l: pl ? 'krajów UE z rejestracją EPR' : 'EU countries for EPR registration' },
    { v: getRegulaminy(locale).length, l: pl ? 'rynków z regulaminami sklepów' : 'markets with store terms' },
    { v: getServices(locale).length, l: pl ? 'usług w 3 obszarach praktyki' : 'services in 3 practice areas' },
    { v: getPartners(locale).length, l: pl ? 'marek partnerskich' : 'partner brands' },
    { v: getReferences(locale).length, l: pl ? 'pisemnych rekomendacji klientów' : 'written client references' },
  ];
  const team = getTeam(locale).filter((m) => !m.example);
  const lech = getReferences(locale)[0];
  const quote = lech ? { text: lech.quote.find((q) => q.length > 80 && q.length < 220) ?? lech.quote[0], person: lech.person, company: lech.company } : undefined;
  return (
    <>
      <PageHero locale={locale} crumbs={[{ name: a.kicker, path: href(locale, 'about') }]} kicker={a.kicker} title={a.title} lead={a.lead} size="lg" />

      {/* Kim jesteśmy */}
      <section className="py-24 lg:py-32" data-section="about_story">
        <div className="mx-auto grid max-w-[1320px] gap-14 px-6 lg:grid-cols-[1fr_1.2fr] lg:px-10">
          <SectionHeading kicker={a.storyKicker} title={a.storyTitle} />
          <Reveal className="space-y-6 text-lg leading-relaxed text-muted">
            {a.story.map((p, i) => (
              <p key={i} className={i === 0 ? 'text-xl text-ink' : ''}>
                {p}
              </p>
            ))}
            {a.storyExample && <ExampleBadge locale={locale} />}
          </Reveal>
        </div>
      </section>

      {/* Liczby – bento */}
      <section className="px-3 md:px-4" data-section="about_facts">
        <div className="bg-ink-gradient grain relative overflow-hidden rounded-[40px] py-20 text-white lg:py-24">
          <div className="grid-lines absolute inset-0 opacity-60" aria-hidden />
          <Sygnet variant="white" className="pointer-events-none absolute -bottom-24 -right-10 h-[420px] w-auto rotate-[14.88deg] opacity-[0.06]" />
          <div className="relative mx-auto max-w-[1320px] px-6 lg:px-10">
            <p className="kicker text-kicker">{a.factsTitle}</p>
            <Stagger className="mt-10 grid grid-cols-2 auto-rows-[minmax(150px,auto)] gap-3 md:grid-cols-4 md:gap-4">
              <StaggerItem className="col-span-2 flex flex-col justify-between rounded-[28px] border border-white/10 bg-white/5 p-7 md:row-span-2">
                <div>
                  <p className="display text-[clamp(4rem,8vw,7rem)] leading-none">
                    <CountUp to={facts[0].v} />
                  </p>
                  <p className="mt-3 max-w-xs text-ice">{facts[0].l}</p>
                </div>
                <div className="mt-8 flex flex-wrap gap-1.5">
                  {getEpr(locale).map((c) => (
                    <Link key={c.slug} href={href(locale, 'epr', c.slug)} title={c.country} className="transition-transform hover:-translate-y-0.5">
                      <Flag code={c.flag} size={26} />
                    </Link>
                  ))}
                </div>
              </StaggerItem>
              {facts.slice(1).map((f) => (
                <StaggerItem key={f.l} className="flex flex-col justify-end rounded-[24px] border border-white/10 bg-white/5 p-5 md:rounded-[28px] md:p-7">
                  <p className="display text-4xl md:text-5xl">
                    <CountUp to={f.v} />
                  </p>
                  <p className="mt-2 text-sm text-ice">{f.l}</p>
                </StaggerItem>
              ))}
              {quote && (
                <StaggerItem className="col-span-2 flex flex-col justify-between rounded-[28px] bg-white p-7 text-ink md:col-span-4 lg:col-span-2">
                  <p className="display text-xl leading-snug md:text-2xl">„{quote.text}”</p>
                  <p className="mt-6 text-sm text-muted">
                    {quote.person} · {quote.company}
                  </p>
                </StaggerItem>
              )}
              <StaggerItem className="col-span-2 flex flex-wrap items-center justify-center gap-6 rounded-[28px] border border-white/10 bg-white p-7 md:col-span-4 md:gap-8 lg:col-span-2">
                {CLIENT_LOGOS.slice(0, 4).map((l) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img key={l.file} src={asset(`/clients/${l.file}`)} alt={l.name} width={l.w} height={l.h} loading="lazy" className="mix-blend-multiply h-8 w-auto max-w-[110px] object-contain opacity-70 grayscale transition-all hover:opacity-100 hover:grayscale-0" />
                ))}
              </StaggerItem>
            </Stagger>
          </div>
        </div>
      </section>

      {/* Obszary */}
      <section className="py-24 lg:py-32" data-section="about_pillars">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
          <Stagger className="grid gap-5 md:grid-cols-3">
            {getPillars(locale).map((p) => (
              <StaggerItem key={p.key}>
                <Link href={href(locale, 'offer', p.slug)} className="spotlight group flex h-full flex-col rounded-[28px] bg-paper hover:bg-white hover:shadow-[0_24px_60px_-36px_rgb(26_60_88/0.45)] p-8 transition-all duration-300 hover:shadow-[0_20px_50px_-30px_rgb(26_60_88/0.45)]">
                  <div className="flex items-center justify-between">
                    <span className="grid size-14 place-items-center rounded-2xl bg-paper text-ink">
                      <Icon name={p.icon} size={30} />
                    </span>
                  </div>
                  <p className="mt-8 text-2xl font-bold text-ink">{p.name}</p>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{p.lead}</p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue">{pl ? 'Zobacz obszar' : 'See area'} →</span>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Wartości */}
      <section className="bg-paper py-24 lg:py-32" data-section="about_values">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
          <SectionHeading kicker={a.valuesKicker} title={a.valuesTitle} />
          <Stagger className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {a.values.map((v) => (
              <StaggerItem key={v.title} className="rounded-[28px] bg-white hover:shadow-[0_24px_60px_-36px_rgb(26_60_88/0.45)] p-7">
                <Icon name={v.icon} size={34} className="text-ink" fill="rgb(37 99 235 / 0.18)" />
                <p className="mt-6 text-lg font-bold text-ink">{v.title}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted">{v.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Historia */}
      <section className="py-24 lg:py-32" data-section="about_milestones">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
          <SectionHeading kicker={a.milestonesKicker} title={a.milestonesTitle} aside={a.milestonesExample ? <ExampleBadge locale={locale} /> : undefined} />
          <ol className="relative mt-14 grid gap-10 border-l border-ice pl-8 md:grid-cols-4 md:gap-6 md:border-l-0 md:border-t md:pl-0 md:pt-10">
            {a.milestones.map((m, i) => (
              <li key={i} className="relative">
                <span aria-hidden className="absolute -left-[37px] top-1.5 size-3 rounded-full border-2 border-white bg-blue ring-4 ring-blue/15 md:-top-[47px] md:left-0" />
                <Reveal delay={i * 0.08}>
                  <p className="display text-3xl text-blue">{m.year}</p>
                  <p className="mt-3 font-semibold text-ink">{m.title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{m.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Zespół + biuro */}
      <section className="pb-8" data-section="about_team">
        <div className="mx-auto grid max-w-[1320px] gap-5 px-6 lg:grid-cols-[1.4fr_1fr] lg:px-10">
          <Reveal className="rounded-[28px] bg-paper hover:bg-white hover:shadow-[0_24px_60px_-36px_rgb(26_60_88/0.45)] p-8 lg:p-10">
            <h2 className="display text-4xl text-ink">
              <Rich text={noPeriod(a.teamTitle)} accent="text-blue not-italic" />
            </h2>
            <p className="mt-3 text-muted">{a.teamLead}</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {team.map((m) => (
                <div key={m.slug} className="flex items-center gap-4 rounded-2xl bg-paper p-4">
                  <span className="grid size-14 shrink-0 place-items-center rounded-full bg-ink font-serif text-xl text-white">{m.initials}</span>
                  <span>
                    <span className="block font-semibold text-ink">{m.name}</span>
                    <span className="block text-sm text-muted">{m.role}</span>
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-8">
              <Button href={href(locale, 'team')} variant="ink" track="about_team">
                {pl ? 'Cały zespół' : 'Whole team'}
              </Button>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="bg-ink-gradient grain relative overflow-hidden rounded-[28px] p-8 text-white lg:p-10">
            <Icon name="firma" size={34} className="text-white" fill="rgb(147 185 245 / 0.45)" />
            <h2 className="display mt-6 text-3xl">{a.officeTitle}</h2>
            <p className="mt-4 text-ice">
              {COMPANY.legalName}
              <br />
              {COMPANY.street}, {COMPANY.postal} {COMPANY.city}
            </p>
            <p className="mt-4 text-xs leading-relaxed text-ice/80">
              KRS {COMPANY.krs} · NIP {COMPANY.nip} · REGON {COMPANY.regon}
            </p>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${COMPANY.street}, ${COMPANY.postal} ${COMPANY.city}`)}`}
              target="_blank"
              rel="noopener noreferrer"
              data-track="about_map"
              className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-3 text-sm font-semibold hover:border-white/60"
            >
              {pl ? 'Pokaż na mapie' : 'Show on map'} ↗
            </a>
          </Reveal>
        </div>
      </section>

      <ClientLogos locale={locale} />
      <CtaBand locale={locale} />
    </>
  );
}
