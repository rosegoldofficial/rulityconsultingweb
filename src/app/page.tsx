import { Hero } from '@/components/home/Hero';
import { ClientLogos, Ecosystem, FinalCta, KpiRow, Knowledge, MapSection, Problems, Process } from '@/components/home/Sections';
import { PillarsTabs } from '@/components/home/PillarsTabs';
import { Packages } from '@/components/home/Packages';
import { Testimonials } from '@/components/home/Testimonials';
import { Faq, type FaqItem } from '@/components/home/Faq';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';
import { PILLARS, REFERENCES, servicesByPillar, type Pillar } from '@/lib/content';
import { jsonLd, pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Rulity Consulting – kancelaria prawna dla e-commerce',
  description: 'Kancelaria prawna dla e-commerce. Rejestracje EPR w 27 krajach UE, regulaminy sklepów na 30 rynków, ochrona marki na Amazon i Allegro, umowy, znaki towarowe i windykacja B2B.',
  path: '/',
});

const HOME_FAQ: FaqItem[] = [
  {
    q: 'Czy pierwsza konsultacja jest płatna?',
    a: 'Nie. Pierwsza rozmowa jest bezpłatna. Poznajemy Twój model sprzedaży, rynki i kanały, a potem wskazujemy obowiązki, które dotyczą Twojej firmy, i proponujemy zakres współpracy z wyceną.',
  },
  {
    q: 'Sprzedaję tylko przez marketplace. Czy też potrzebuję rejestracji EPR?',
    a: 'Najczęściej tak. Obowiązek zależy od kraju i kategorii produktów (opakowania, elektronika, baterie, tekstylia). Platformy takie jak Amazon czy eBay coraz częściej same weryfikują numery rejestrowe i blokują oferty bez nich.',
  },
  {
    q: 'Jakie kroki są potrzebne przy ekspansji na rynki niemieckojęzyczne?',
    a: 'Pomagamy w rejestracji spółek i zakładaniu kont bankowych w Niemczech i Austrii, w rejestracjach w systemach recyklingowych oraz w rejestracjach i rozliczeniach VAT. Przygotowujemy też regulamin i dokumenty zgodne z lokalnym prawem konsumenckim.',
  },
  {
    q: 'Jak wspieracie import towarów spoza UE?',
    a: 'Weryfikujemy dostawców, przygotowujemy umowy, sprawdzamy etykiety, instrukcje i deklaracje zgodności, wspieramy certyfikację produktów pod normy UE oraz odprawy celne, także po negatywnej decyzji organów.',
  },
  {
    q: 'Czym różnią się pakiety Start, Core i Pro?',
    a: 'Zakresem rynków, czasem odpowiedzi i dodatkami. Start obejmuje do 5 rynków UE i odpowiedź do 72 godzin, Core – do 10 rynków, dedykowanego opiekuna i ochronę marki na marketplace, a Pro – całą UE, odpowiedź do 24 godzin i comiesięczne spotkania z zarządem.',
  },
  {
    q: 'Czy prowadzicie też księgowość?',
    a: 'Tak, przez Rulity Finance – biuro księgowe dla e-commerce w ekosystemie Rulity. Obsługuje rozliczenia VAT i VAT OSS, CIT estoński i integracje z marketplace.',
  },
];

export default function HomePage() {
  const pillars = (Object.keys(PILLARS) as Pillar[]).map((key) => ({
    key,
    ...PILLARS[key],
    items: servicesByPillar(key).map((s) => ({ slug: s.slug, name: s.name, excerpt: s.excerpt, icon: s.icon })),
  }));

  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: HOME_FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(faqLd)} />
      <Hero />
      <KpiRow />
      <ClientLogos />
      <Problems />

      <section data-section="services" className="py-24 lg:py-32">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
          <SectionHeading
            number="02"
            kicker="Usługi"
            title={
              <>
                Trzy obszary, <em className="text-blue">jeden partner</em> prawny.
              </>
            }
            lead="Prowadzimy firmy e-commerce od regulaminu pierwszego sklepu po ekspansję na kilkanaście rynków. Wybierz obszar, żeby zobaczyć konkretne usługi."
          />
          <PillarsTabs pillars={pillars} />
        </div>
      </section>

      <MapSection />
      <Process />

      <section data-section="packages" className="py-24 lg:py-32">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
          <SectionHeading
            number="05"
            kicker="Pakiety współpracy"
            title={
              <>
                Stała obsługa dopasowana do <em className="text-blue">skali firmy.</em>
              </>
            }
            lead="Wybierz zakres odpowiadający przychodom i liczbie rynków. Cenę ustalamy po krótkiej rozmowie o Twojej sprzedaży."
            aside={
              <Button href="/oferta/" variant="ghost" track="packages_compare">
                Porównaj pakiety
              </Button>
            }
          />
          <div className="mt-16">
            <Packages />
          </div>
        </div>
      </section>

      <section data-section="testimonials" className="bg-paper-gradient py-24 lg:py-32">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
          <SectionHeading
            number="06"
            kicker="Rekomendacje"
            title={
              <>
                Klienci o współpracy <em className="text-blue">na piśmie.</em>
              </>
            }
            aside={
              <Button href="/klienci/" variant="ghost" track="testimonials_all">
                Wszystkie referencje
              </Button>
            }
          />
          <Testimonials items={REFERENCES} />
        </div>
      </section>

      <Ecosystem />
      <Knowledge />

      <section data-section="faq" className="py-24 lg:py-32">
        <div className="mx-auto grid max-w-[1320px] gap-14 px-6 lg:grid-cols-[1fr_1.6fr] lg:px-10">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading number="09" kicker="FAQ" title="Najczęstsze pytania" lead="Nie ma tu Twojego pytania? Zadzwoń albo napisz – odpowiadamy rzeczowo i bez prawniczego żargonu." />
          </div>
          <Faq items={HOME_FAQ} />
        </div>
      </section>

      <FinalCta />
    </>
  );
}
