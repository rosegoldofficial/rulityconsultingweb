import { PageHero } from '@/components/page/PageHero';
import { CtaBand } from '@/components/page/CtaBand';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Stagger, StaggerItem, Reveal } from '@/components/motion/Reveal';
import { CountUp } from '@/components/motion/CountUp';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/icons/Icon';
import { pageMeta } from '@/lib/seo';
import { href, type Locale } from '@/i18n/config';
import { ui } from '@/i18n/ui';

// Treść: rulity.pl/cyberbezpieczenstwo/ i rulity.pl/en/cyberbezpieczenstwo/ (stan 09.12.2026)
const T = {
  pl: {
    title: 'NIS2 i cyberbezpieczeństwo – czy spełniasz wymogi?',
    desc: 'Dyrektywa NIS2 i nowelizacja UKSC od 3 kwietnia 2026 r.: kogo obejmuje, jakie są obowiązki i kary. Analiza luk, wdrożenia i stały nadzór (SOC).',
    h1: 'NIS2: czy spełniasz *wymogi cyberbezpieczeństwa?*',
    lead: 'Dyrektywa NIS2 obowiązuje na podstawie polskiej ustawy o krajowym systemie cyberbezpieczeństwa (UKSC) od 3 kwietnia 2026 r. Jej celem jest wyższy poziom bezpieczeństwa podmiotów kluczowych i ważnych dla gospodarki.',
    cta: 'Skontaktuj się z ekspertem',
    who: 'Kogo obejmuje', whoTitle: 'Podmioty kluczowe i ważne', whoLead: 'Regulacje NIS2 obejmują również firmy współpracujące z podmiotami kluczowymi.',
    stat1: 'organizacji uważa się za przygotowane na nowe regulacje (KPMG)', stat2: 'firm odnotowało incydent bezpieczeństwa w 2023 r.',
    key: 'Podmioty kluczowe', keyA: 'ponad 250 pracowników', keyB: 'przychody powyżej 50 mln EUR',
    imp: 'Podmioty ważne', impA: 'co najmniej 50 pracowników', impB: 'przychody powyżej 10 mln EUR',
    sectors: 'Sektory', sectorsTitle: 'Sektory podlegające dyrektywie',
    sectorList: ['Energia', 'Poczta i kurierzy', 'Transport', 'Produkcja', 'Opieka medyczna', 'Infrastruktura cyfrowa', 'Administracja', 'Kosmos', 'Bankowość', 'Usługi cyfrowe', 'Żywność', 'Sieci publiczne', 'Woda', 'Data Centers', 'Ścieki i odpady'],
    req: 'Nowe wymogi', reqTitle: 'Kluczowe zmiany i obowiązki',
    reqs: [
      { icon: 'rynki-ue', t: 'Rozszerzenie zakresu', d: 'Wszystkie średnie i duże przedsiębiorstwa w sektorach kluczowych i ważnych podlegają nowym ramom regulacyjnym.' },
      { icon: 'deadline', t: 'Zgłaszanie incydentów', d: 'Raportowanie w reżimie 24 h (wczesne ostrzeżenie), 72 h (pełne zgłoszenie) oraz raport końcowy po miesiącu.' },
      { icon: 'bezpieczenstwo', t: 'Cyberodporność', d: 'Nowoczesne technologie bezpieczeństwa IT i ciągłe monitorowanie systemów w celu budowania trwałej cyberodporności.' },
      { icon: 'kara', t: 'Odpowiedzialność osobista', d: 'Kierownictwo odpowiada bezpośrednio za brak wdrożenia wymogów. Kara może wynieść nawet do 300% wynagrodzenia.' },
      { icon: 'oplaty', t: 'Kary administracyjne', d: 'Do 10 mln EUR lub 2% rocznych przychodów (podmioty kluczowe) i do 7 mln EUR lub 1,4% (podmioty ważne).' },
      { icon: 'wspolpraca', t: 'Wymiana informacji', d: 'Obowiązkowa współpraca na poziomie unijnym i wymiana danych o nowych zagrożeniach między krajami członkowskimi.' },
    ],
    fines: 'Sankcje', finesTitle: 'Konsekwencje finansowe braku zgodności', finesLead: 'Organy nadzorcze zawsze stosują wartość wyższą – próg kwotowy albo procentowy.',
    fineRows: [{ t: 'Sektor kluczowy', a: 10, b: '2%' }, { t: 'Sektor ważny', a: 7, b: '1,4%' }], or: 'lub', unit: ' mln €',
    fineNote: 'maksymalna kara pieniężna lub procent rocznych przychodów z roku poprzedniego',
    steps: 'Zgodność z NIS2 razem z Rulity', stepsTitle: 'Od analizy luk do stałego nadzoru',
    stepList: [
      { t: 'Analiza luk i audyt zgodności', d: 'Oceniamy stan zabezpieczeń i wskazujemy obszary wymagające działania.' },
      { t: 'Wdrożenia i ochrona infrastruktury', d: 'Implementujemy rozwiązania techniczne dopasowane do skali Twojego biznesu.' },
      { t: 'Ciągły nadzór (SOC)', d: 'Zespół czuwa przez całą dobę i wykrywa zagrożenia, zanim staną się incydentem.' },
    ],
  },
  en: {
    title: 'NIS2 and cybersecurity – are you compliant?',
    desc: 'The NIS2 Directive and the amended Polish Cybersecurity Act (UKSC) from 3 April 2026: who it covers, obligations and fines. Gap analysis, implementation and 24/7 monitoring (SOC).',
    h1: 'NIS2: do you meet *the cybersecurity requirements?*',
    lead: 'The NIS2 Directive applies in Poland through the National Cybersecurity System Act (UKSC) from 3 April 2026. Its goal is a higher level of security for entities that are essential and important to the economy.',
    cta: 'Contact an expert',
    who: 'Who it covers', whoTitle: 'Essential and important entities', whoLead: 'NIS2 also covers companies working with essential entities.',
    stat1: 'of organisations consider themselves prepared for the new rules (KPMG)', stat2: 'of companies recorded a security incident in 2023',
    key: 'Essential entities', keyA: 'more than 250 employees', keyB: 'revenue above EUR 50 million',
    imp: 'Important entities', impA: 'at least 50 employees', impB: 'revenue above EUR 10 million',
    sectors: 'Sectors', sectorsTitle: 'Sectors covered by the directive',
    sectorList: ['Energy', 'Postal and courier', 'Transport', 'Manufacturing', 'Healthcare', 'Digital infrastructure', 'Public administration', 'Space', 'Banking', 'Digital services', 'Food', 'Public networks', 'Water', 'Data centres', 'Wastewater and waste'],
    req: 'New requirements', reqTitle: 'Key changes and obligations',
    reqs: [
      { icon: 'rynki-ue', t: 'Wider scope', d: 'All medium and large companies in essential and important sectors fall under the new regulatory framework.' },
      { icon: 'deadline', t: 'Incident reporting', d: 'Reporting within 24 h (early warning), 72 h (full notification) and a final report after one month.' },
      { icon: 'bezpieczenstwo', t: 'Cyber resilience', d: 'Modern IT security technologies and continuous monitoring to build lasting cyber resilience.' },
      { icon: 'kara', t: 'Personal liability', d: 'Management is directly liable for failing to implement the requirements. Penalties can reach up to 300% of remuneration.' },
      { icon: 'oplaty', t: 'Administrative fines', d: 'Up to EUR 10 million or 2% of annual revenue (essential entities) and up to EUR 7 million or 1.4% (important entities).' },
      { icon: 'wspolpraca', t: 'Information sharing', d: 'Mandatory EU-level cooperation and exchange of information on new threats between member states.' },
    ],
    fines: 'Sanctions', finesTitle: 'Financial consequences of non-compliance', finesLead: 'Supervisory authorities always apply the higher value – the fixed amount or the percentage.',
    fineRows: [{ t: 'Essential sector', a: 10, b: '2%' }, { t: 'Important sector', a: 7, b: '1.4%' }], or: 'or', unit: ' m €',
    fineNote: 'maximum fine or percentage of annual revenue from the previous year',
    steps: 'NIS2 compliance with Rulity', stepsTitle: 'From gap analysis to ongoing monitoring',
    stepList: [
      { t: 'Gap analysis and compliance audit', d: 'We assess your security and point out the areas that need action.' },
      { t: 'Implementation and infrastructure protection', d: 'We implement technical solutions matched to the scale of your business.' },
      { t: 'Continuous monitoring (SOC)', d: 'Our team watches around the clock and detects threats before they become incidents.' },
    ],
  },
};

export function nis2Meta(locale: Locale) {
  const t = T[locale];
  return pageMeta({ title: t.title, description: t.desc, path: href(locale, 'nis2'), locale, canonicalSource: locale === 'pl' ? 'https://rulity.pl/cyberbezpieczenstwo/' : 'https://rulity.pl/en/cyberbezpieczenstwo/' });
}

export function Nis2View({ locale }: { locale: Locale }) {
  const t = T[locale];
  const u = ui(locale);
  return (
    <>
      <PageHero
        locale={locale}
        crumbs={[{ name: u.nav.services, path: href(locale, 'services') }, { name: 'NIS2', path: href(locale, 'nis2') }]}
        kicker={
          <>
            <Icon name="bezpieczenstwo" size={20} className="text-white" fill="rgb(147 185 245 / 0.5)" /> NIS2 · UKSC
          </>
        }
        title={t.h1}
        lead={t.lead}
      >
        <Button href={href(locale, 'contact')} track="nis2_hero">{t.cta}</Button>
      </PageHero>
      <section className="py-24" data-section="nis2_who">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
          <SectionHeading number="01" kicker={t.who} title={t.whoTitle} lead={t.whoLead} />
          <div className="mt-12 grid gap-4 lg:grid-cols-4">
            <Reveal className="rounded-[28px] bg-blue p-8 text-white">
              <p className="text-6xl font-bold tracking-tight"><CountUp to={45} suffix="%" /></p>
              <p className="mt-3 text-white/85">{t.stat1}</p>
            </Reveal>
            <Reveal delay={0.05} className="rounded-[28px] border border-ice p-8">
              <p className="text-6xl font-bold tracking-tight text-red"><CountUp to={66} suffix="%" /></p>
              <p className="mt-3 text-muted">{t.stat2}</p>
            </Reveal>
            <Reveal delay={0.1} className="bg-ink-gradient rounded-[28px] p-8 text-white">
              <p className="kicker text-kicker">{t.key}</p>
              <p className="mt-5 text-2xl font-bold">{t.keyA}</p>
              <p className="mt-1 text-ice">{t.keyB}</p>
            </Reveal>
            <Reveal delay={0.15} className="rounded-[28px] border-2 border-ink p-8">
              <p className="kicker text-blue">{t.imp}</p>
              <p className="mt-5 text-2xl font-bold text-ink">{t.impA}</p>
              <p className="mt-1 text-muted">{t.impB}</p>
            </Reveal>
          </div>
        </div>
      </section>
      <section className="bg-paper-gradient py-24" data-section="nis2_sectors">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
          <SectionHeading number="02" kicker={t.sectors} title={t.sectorsTitle} />
          <Stagger className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-[28px] border border-ice bg-ice sm:grid-cols-3 lg:grid-cols-5">
            {t.sectorList.map((s, i) => (
              <StaggerItem key={s} className="bg-white p-6">
                <span className="font-serif text-sm text-blue">{String(i + 1).padStart(2, '0')}</span>
                <p className="mt-3 font-semibold text-ink">{s}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
      <section className="py-24" data-section="nis2_requirements">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
          <SectionHeading number="03" kicker={t.req} title={t.reqTitle} />
          <Stagger className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {t.reqs.map((r) => (
              <StaggerItem key={r.t} className="spotlight rounded-[24px] border border-ice p-7">
                <Icon name={r.icon} size={44} className="text-ink" />
                <p className="mt-6 text-lg font-bold text-ink">{r.t}</p>
                <p className="mt-2 leading-relaxed text-muted">{r.d}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
      <section className="bg-ink-gradient grain relative overflow-hidden rounded-[40px] py-24 text-white md:mx-4 md:rounded-[56px]" data-section="nis2_fines">
        <div className="grid-lines absolute inset-0" aria-hidden />
        <div className="relative mx-auto max-w-[1320px] px-6 lg:px-10">
          <SectionHeading dark number="04" kicker={t.fines} title={t.finesTitle} lead={t.finesLead} />
          <div className="mt-14 grid gap-4 md:grid-cols-2">
            {t.fineRows.map((x) => (
              <Reveal key={x.t} className="rounded-[28px] border border-white/15 bg-white/[0.05] p-8">
                <p className="kicker text-kicker">{x.t}</p>
                <div className="mt-6 flex flex-wrap items-end gap-6">
                  <p className="text-6xl font-bold tracking-tight"><CountUp to={x.a} suffix={t.unit} /></p>
                  <span className="pb-3 text-ice">{t.or}</span>
                  <p className="text-6xl font-bold tracking-tight text-kicker">{x.b}</p>
                </div>
                <p className="mt-3 text-sm text-ice">{t.fineNote}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="py-24" data-section="nis2_steps">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
          <SectionHeading number="05" kicker={t.steps} title={t.stepsTitle} />
          <Stagger className="mt-12 grid gap-4 md:grid-cols-3">
            {t.stepList.map((s, i) => (
              <StaggerItem key={s.t} className="border-t-2 border-off-navy pt-6">
                <span className="font-serif text-3xl text-blue">0{i + 1}</span>
                <p className="mt-4 text-xl font-bold text-ink">{s.t}</p>
                <p className="mt-2 text-muted">{s.d}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
      <CtaBand locale={locale} />
    </>
  );
}
