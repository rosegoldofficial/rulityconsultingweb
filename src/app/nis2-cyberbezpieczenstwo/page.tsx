import { PageHero } from '@/components/page/PageHero';
import { CtaBand } from '@/components/page/CtaBand';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Stagger, StaggerItem, Reveal } from '@/components/motion/Reveal';
import { CountUp } from '@/components/motion/CountUp';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/icons/Icon';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'NIS2 i cyberbezpieczeństwo – czy spełniasz wymogi?',
  description: 'Dyrektywa NIS2 i nowelizacja UKSC od 3 kwietnia 2026 r.: kogo obejmuje, jakie są obowiązki i kary. Analiza luk, wdrożenia i stały nadzór (SOC).',
  path: '/nis2-cyberbezpieczenstwo/',
  canonicalSource: 'https://rulity.pl/cyberbezpieczenstwo/',
});

// Treść: rulity.pl/cyberbezpieczenstwo/ (stan 09.12.2026)
const SECTORS = ['Energia', 'Poczta i kurierzy', 'Transport', 'Produkcja', 'Opieka medyczna', 'Infrastruktura cyfrowa', 'Administracja', 'Kosmos', 'Bankowość', 'Usługi cyfrowe', 'Żywność', 'Sieci publiczne', 'Woda', 'Data Centers', 'Ścieki i odpady'];
const REQS = [
  { icon: 'rynki-ue', t: 'Rozszerzenie zakresu', d: 'Wszystkie średnie i duże przedsiębiorstwa w sektorach kluczowych i ważnych podlegają nowym ramom regulacyjnym.' },
  { icon: 'deadline', t: 'Zgłaszanie incydentów', d: 'Raportowanie w reżimie 24 h (wczesne ostrzeżenie), 72 h (pełne zgłoszenie) oraz raport końcowy po miesiącu.' },
  { icon: 'bezpieczenstwo', t: 'Cyberodporność', d: 'Nowoczesne technologie bezpieczeństwa IT i ciągłe monitorowanie systemów w celu budowania trwałej cyberodporności.' },
  { icon: 'kara', t: 'Odpowiedzialność osobista', d: 'Kierownictwo odpowiada bezpośrednio za brak wdrożenia wymogów. Kara może wynieść nawet do 300% wynagrodzenia.' },
  { icon: 'oplaty', t: 'Kary administracyjne', d: 'Do 10 mln EUR lub 2% rocznych przychodów (podmioty kluczowe) i do 7 mln EUR lub 1,4% (podmioty ważne).' },
  { icon: 'wspolpraca', t: 'Wymiana informacji', d: 'Obowiązkowa współpraca na poziomie unijnym i wymiana danych o nowych zagrożeniach między krajami członkowskimi.' },
];

export default function Nis2Page() {
  return (
    <>
      <PageHero
        crumbs={[{ name: 'Usługi', path: '/uslugi/' }, { name: 'NIS2', path: '/nis2-cyberbezpieczenstwo/' }]}
        kicker={
          <>
            <Icon name="bezpieczenstwo" size={20} className="text-white" fill="rgb(147 185 245 / 0.5)" /> Dyrektywa NIS2 · UKSC
          </>
        }
        title="NIS2: czy spełniasz *wymogi cyberbezpieczeństwa?*"
        lead="Dyrektywa NIS2 obowiązuje na podstawie polskiej ustawy o krajowym systemie cyberbezpieczeństwa (UKSC) od 3 kwietnia 2026 r. Jej celem jest wyższy poziom bezpieczeństwa podmiotów kluczowych i ważnych dla gospodarki."
      >
        <Button href="/kontakt/" track="nis2_hero">Skontaktuj się z ekspertem</Button>
      </PageHero>

      <section className="py-24" data-section="nis2_who">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
          <SectionHeading number="01" kicker="Kogo obejmuje" title="Podmioty kluczowe i ważne" lead="Regulacje NIS2 obejmują również firmy współpracujące z podmiotami kluczowymi." />
          <div className="mt-12 grid gap-4 lg:grid-cols-4">
            <Reveal className="rounded-[28px] bg-blue p-8 text-white">
              <p className="text-6xl font-bold tracking-tight">
                <CountUp to={45} suffix="%" />
              </p>
              <p className="mt-3 text-white/85">organizacji uważa się za przygotowane na nowe regulacje (KPMG)</p>
            </Reveal>
            <Reveal delay={0.05} className="rounded-[28px] border border-ice p-8">
              <p className="text-6xl font-bold tracking-tight text-red">
                <CountUp to={66} suffix="%" />
              </p>
              <p className="mt-3 text-muted">firm odnotowało incydent bezpieczeństwa w 2023 r.</p>
            </Reveal>
            <Reveal delay={0.1} className="bg-ink-gradient rounded-[28px] p-8 text-white">
              <p className="kicker text-kicker">Podmioty kluczowe</p>
              <p className="mt-5 text-2xl font-bold">ponad 250 pracowników</p>
              <p className="mt-1 text-ice">przychody powyżej 50 mln EUR</p>
            </Reveal>
            <Reveal delay={0.15} className="rounded-[28px] border-2 border-ink p-8">
              <p className="kicker text-blue">Podmioty ważne</p>
              <p className="mt-5 text-2xl font-bold text-ink">co najmniej 50 pracowników</p>
              <p className="mt-1 text-muted">przychody powyżej 10 mln EUR</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-paper-gradient py-24" data-section="nis2_sectors">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
          <SectionHeading number="02" kicker="Sektory" title="Sektory podlegające dyrektywie" />
          <Stagger className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-[28px] border border-ice bg-ice sm:grid-cols-3 lg:grid-cols-5">
            {SECTORS.map((s, i) => (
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
          <SectionHeading number="03" kicker="Nowe wymogi" title="Kluczowe zmiany i obowiązki" />
          <Stagger className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {REQS.map((r) => (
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
          <SectionHeading dark number="04" kicker="Sankcje" title="Konsekwencje finansowe braku zgodności" lead="Organy nadzorcze zawsze stosują wartość wyższą – próg kwotowy albo procentowy." />
          <div className="mt-14 grid gap-4 md:grid-cols-2">
            {[
              { t: 'Sektor kluczowy', a: 10, b: '2%' },
              { t: 'Sektor ważny', a: 7, b: '1,4%' },
            ].map((x) => (
              <Reveal key={x.t} className="rounded-[28px] border border-white/15 bg-white/[0.05] p-8">
                <p className="kicker text-kicker">{x.t}</p>
                <div className="mt-6 flex items-end gap-6">
                  <p className="text-6xl font-bold tracking-tight">
                    <CountUp to={x.a} suffix=" mln €" />
                  </p>
                  <span className="pb-3 text-ice">lub</span>
                  <p className="text-6xl font-bold tracking-tight text-kicker">{x.b}</p>
                </div>
                <p className="mt-3 text-sm text-ice">maksymalna kara pieniężna lub procent rocznych przychodów z roku poprzedniego</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24" data-section="nis2_steps">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
          <SectionHeading number="05" kicker="Zgodność z NIS2 razem z Rulity" title="Od analizy luk do stałego nadzoru" />
          <Stagger className="mt-12 grid gap-4 md:grid-cols-3">
            {[
              { t: 'Analiza luk i audyt zgodności', d: 'Oceniamy stan zabezpieczeń i wskazujemy obszary wymagające działania.' },
              { t: 'Wdrożenia i ochrona infrastruktury', d: 'Implementujemy rozwiązania techniczne dopasowane do skali Twojego biznesu.' },
              { t: 'Ciągły nadzór (SOC)', d: 'Zespół czuwa przez całą dobę i wykrywa zagrożenia, zanim staną się incydentem.' },
            ].map((s, i) => (
              <StaggerItem key={s.t} className="border-t-2 border-off-navy pt-6">
                <span className="font-serif text-3xl text-blue">0{i + 1}</span>
                <p className="mt-4 text-xl font-bold text-ink">{s.t}</p>
                <p className="mt-2 text-muted">{s.d}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
