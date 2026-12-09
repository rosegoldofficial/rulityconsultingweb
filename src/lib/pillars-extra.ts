// Zakres pomocy i FAQ filarów – treść z podstron „Oferta” na rulity.pl (stan 09.12.2026).
import type { Pillar } from './content';
import type { FaqItem } from '@/components/home/Faq';

export const PILLAR_HELP: Record<Pillar, { title: string; items: string[] }[]> = {
  ecommerce: [
    {
      title: 'Marketplace i sprzedaż online',
      items: [
        'Doradztwo prawne dotyczące działalności na platformach marketplace (Amazon, Allegro, eBay itd.)',
        'Tworzenie i analiza regulaminów oraz dokumentów prawnych dedykowanych sprzedaży na marketplace',
        'Obsługa prawna sporów wynikających z działalności na marketplace (usuwanie ofert, blokady kont, negatywne opinie)',
        'Doświadczenie w postępowaniach przed UOKiK w sprawach praktyk rynkowych, cenowych, promocji i polityk sprzedażowych',
      ],
    },
    {
      title: 'Spory i nieuczciwa konkurencja',
      items: [
        'Reprezentacja w sporach sądowych oraz mediacjach związanych z nieuczciwą konkurencją w e-commerce',
        'Reprezentacja w sporach sądowych o naruszenie praw do znaku towarowego i innych praw własności przemysłowej',
        'Wsparcie w egzekwowaniu praw IP także na rynkach zagranicznych',
      ],
    },
    {
      title: 'Marka i własność intelektualna',
      items: [
        'Doradztwo i prowadzenie spraw z zakresu ochrony marki i znaków towarowych',
        'Badanie zdolności rejestrowej znaków towarowych i wzorów przemysłowych',
        'Rejestracja znaków towarowych i wzorów przemysłowych (w tym EUIPO, wnioski o dofinansowanie)',
        'Audyt i zabezpieczenie własności intelektualnej (IP)',
      ],
    },
  ],
  crossborder: [
    {
      title: 'Wsparcie w rozwoju biznesu',
      items: ['Rejestracja i deklaracje w systemach recyklingowych (PL i UE)', 'Rejestracja spółek zagranicznych i wsparcie formalne', 'Zakładanie zagranicznych kont bankowych', 'Doradztwo prawne przy ekspansji zagranicznej'],
    },
    {
      title: 'Wsparcie w zakresie importu',
      items: [
        'Weryfikacja dostawców z Chin i innych krajów',
        'Wsparcie kontraktowe z dostawcami zagranicznymi',
        'Wsparcie w przygotowaniu produkcji towarów (opakowania, etykiety, instrukcje)',
        'Weryfikacja kwestii związanych ze spedycją i dokumentacją transportową',
        'Przygotowanie i weryfikacja dokumentacji produktowej (instrukcje, etykiety)',
        'Certyfikacja produktów i weryfikacja wymagań normowych UE',
        'Tworzenie deklaracji zgodności',
        'Optymalizacja kodów celnych, wsparcie odpraw celnych',
        'Obsługa odpraw towarów po otrzymaniu negatywnej decyzji',
        'Budowa struktury podatkowej dla importu towarów',
      ],
    },
    {
      title: 'Pozostałe usługi',
      items: ['Usuwanie negatywnych ocen (marketplace, strony)', 'Tłumaczenia zwykłe i przysięgłe (czeski, niemiecki, francuski)', 'Rejestracja i rozliczenia VAT (DE, CZ, FR, ES, IT, UK)'],
    },
  ],
  biznes: [
    {
      title: 'Umowy i regulaminy',
      items: [
        'Tworzenie i dostosowywanie umów (handlowych, e-commerce, IP, NDA, zakaz konkurencji, dystrybucji)',
        'Przygotowanie dokumentów prawnych na strony internetowe i platformy sprzedażowe (regulaminy, polityki prywatności, polityki zwrotów)',
        'Audyty regulaminów pod kątem zgodności z przepisami prawa konsumenckiego i handlowego',
        'Obsługa dokumentacji prawnej również w kontekście działalności transgranicznej w UE – z uwzględnieniem lokalnych przepisów i języka',
      ],
    },
    {
      title: 'Prawo spółek handlowych',
      items: [
        'Doradztwo w zakresie formy prawnej biznesu i organizacji przedsiębiorstw',
        'Rejestracja spółek i bieżąca obsługa korporacyjna',
        'Przekształcenia, podziały, łączenie (M&A) i likwidacja spółek',
        'Opracowywanie umów i obsługa transakcji handlowych',
        'Przeprowadzanie badań due diligence i audytów spółek',
        'Bieżąca obsługa prawna przedsiębiorstw, w tym przygotowywanie opinii prawnych',
        'Windykacja wierzytelności',
        'Reprezentacja w sporach sądowych gospodarczych (w tym sprawy o zapłatę, odszkodowanie, nieuczciwą konkurencję)',
      ],
    },
    {
      title: 'Doradztwo podatkowe',
      items: ['Optymalizacja podatkowa firm e-commerce', 'Planowanie podatkowe przy transakcjach międzynarodowych', 'VAT (w tym transakcje unijne, import)'],
    },
  ],
};

export const PILLAR_FAQ: Record<Pillar, FaqItem[]> = {
  ecommerce: [
    { q: 'Jakie dokumenty są niezbędne, aby sklep internetowy działał w pełni legalnie?', a: 'Podstawą każdego sklepu internetowego jest dedykowany regulamin, polityka prywatności oraz polityka plików cookies. Dokumenty te muszą być w pełni dostosowane do specyfiki sprzedawanych produktów, aktualnych przepisów prawa konsumenckiego (m.in. dyrektywy Omnibus) oraz wymogów RODO.' },
    { q: 'W jaki sposób pomagacie w walce z nieuczciwą konkurencją i podróbkami na marketplace?', a: 'Wykorzystujemy oficjalne procedury (takie jak Amazon Brand Registry czy Allegro Protect) oraz narzędzia prawne do usuwania nielegalnych aukcji, podróbek i nieautoryzowanych sprzedawców. Dodatkowo wspieramy w zwalczaniu nieuczciwego kopiowania listingów, zdjęć oraz usuwaniu fałszywych, zniesławiających opinii.' },
    { q: 'Na czym polega stały monitoring prawny e-commerce?', a: 'Polega na ciągłym śledzeniu zmian w prawie polskim i unijnym oraz bezpośrednim wdrażaniu ich w Twoim sklepie, zanim wejdą w życie nowe obowiązki prawne.' },
  ],
  crossborder: [
    { q: 'Jakie kroki są niezbędne przy ekspansji na rynki niemieckojęzyczne (DACH)?', a: 'Skuteczne wejście na rynki zagraniczne wymaga pełnego wsparcia formalnego i prawnego. Pomagamy w rejestracji spółek oraz zakładaniu zagranicznych kont bankowych, ze szczególnym uwzględnieniem Niemiec i Austrii. Dbamy też o obowiązkowe rejestracje w systemach recyklingowych oraz deklaracje VAT (DE, CZ, FR i inne).' },
    { q: 'Na czym polega wsparcie przy imporcie i weryfikacji dostawców z Chin?', a: 'Bezpieczny import opiera się na rzetelnej weryfikacji kontrahentów oraz poprawnej dokumentacji produktowej. Wspieramy proces certyfikacji produktów pod kątem norm UE, przygotowujemy deklaracje zgodności, weryfikujemy etykiety, instrukcje i kwestie spedycyjne. Dzięki temu towary przechodzą przez odprawy celne bez zbędnych opóźnień.' },
    { q: 'Jakie usługi dodatkowe wspierają sprzedaż zagraniczną?', a: 'Oferujemy tłumaczenia zwykłe i przysięgłe, usuwanie negatywnych ocen na marketplace i stronach zewnętrznych oraz wsparcie w budowie optymalnej struktury podatkowej dla importu towarów.' },
  ],
  biznes: [
    { q: 'Jakie dokumenty prawne są niezbędne do bezpiecznego prowadzenia e-commerce?', a: 'Podstawą jest profesjonalny regulamin oraz polityka prywatności dostosowana do specyfiki biznesu. Tworzymy dokumentację uwzględniającą prawo konsumenckie i wymogi platform sprzedażowych, a istniejące dokumenty audytujemy pod kątem klauzul niedozwolonych.' },
    { q: 'W jaki sposób wspieracie firmy w zakresie prawa spółek i obsługi korporacyjnej?', a: 'Doradzamy przy wyborze formy prawnej, pomagamy w rejestracji, przekształceniach oraz bieżącej obsłudze korporacyjnej spółek. Przeprowadzamy badania due diligence i audyty, kluczowe przy planowaniu transakcji.' },
    { q: 'Na czym polega optymalizacja podatkowa w handlu międzynarodowym?', a: 'Obsługujemy rozliczenia VAT w transakcjach unijnych i procedury importowe oraz budujemy bezpieczne struktury podatkowe dla firm działających na wielu rynkach jednocześnie, przy pełnej zgodności z przepisami.' },
  ],
};
