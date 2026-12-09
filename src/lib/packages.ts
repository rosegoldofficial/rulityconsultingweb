// Pakiety współpracy – treść 1:1 z rulity.pl/oferta/kompleksowa-obsluga-prawna-e-commerce/
export type Package = {
  id: 'start' | 'core' | 'pro';
  name: string;
  audience: string;
  response: string;
  featured?: boolean;
  features: string[];
};

export const PACKAGES: Package[] = [
  {
    id: 'start',
    name: 'Start',
    audience: 'dla firm o przychodach 1–5 mln zł',
    response: 'do 72 godzin',
    features: ['Rejestracje EPR – do 5 rynków UE', 'Monitoring prawny e-commerce – do 5 rynków UE', 'Compliance i obsługa prawna – 5 rynków UE', 'Konsultacje prawne (fair use)', 'Dokumentacja sprzedażowa – Polska', 'Windykacja należności'],
  },
  {
    id: 'core',
    name: 'Core',
    audience: 'dla firm o przychodach 5–20 mln zł',
    response: 'do 48 godzin',
    featured: true,
    features: ['Dedykowany opiekun klienta', 'Rejestracje EPR – do 10 rynków UE', 'Monitoring prawny e-commerce – cała UE', 'Compliance i obsługa prawna – 10 rynków UE', 'Konsultacje prawne (fair use)', 'Dokumentacja sprzedażowa – do 5 rynków UE', 'Windykacja należności', 'Ochrona marki na marketplace'],
  },
  {
    id: 'pro',
    name: 'Pro',
    audience: 'dla firm o przychodach powyżej 20 mln zł',
    response: 'do 24 godzin',
    features: ['Dedykowany opiekun klienta', 'Rejestracje EPR – cała UE', 'Monitoring prawny e-commerce – cała UE', 'Compliance i obsługa prawna – cała UE', 'Konsultacje prawne – bez limitu', 'Dokumentacja sprzedażowa – wszystkie kanały', 'Windykacja należności', 'Ochrona marki na marketplace', 'Comiesięczne spotkanie z zarządem: planowane ekspansje, ryzyka prawne i nadchodzące zmiany przepisów'],
  },
];

export const PACKAGE_MATRIX: { group: string; rows: { name: string; desc: string; values: [string, string, string] }[] }[] = [
  {
    group: 'Wspólny fundament – we wszystkich pakietach',
    rows: [
      { name: 'Rejestracje EPR (rozszerzona odpowiedzialność producenta)', desc: 'Rejestrujemy numery EPR na rynkach, na których sprzedajesz, a następnie prowadzimy bieżące raportowanie i aktualizacje. Tam, gdzie przepisy tego wymagają, organizujemy upoważnionego przedstawiciela. Weryfikujemy oznakowanie opakowań i monitorujemy zmiany przepisów. Koszty upoważnionych przedstawicieli oraz opłaty zależne od ilości opakowań rozliczane są odrębnie.', values: ['5 rynków UE', '10 rynków UE', 'Cała UE'] },
      { name: 'Monitoring prawny e-commerce', desc: 'Na bieżąco śledzimy zmiany przepisów na rynkach, na których sprzedajesz (np. wymogi dotyczące zwrotów). Informujemy Cię o zmianach i wdrażamy je w Twoim sklepie i dokumentach.', values: ['5 rynków UE', 'Cała UE', 'Cała UE'] },
      { name: 'Compliance i obsługa prawna', desc: 'Bieżąca opieka prawna: weryfikacja etykiet i instrukcji produktów, audyt zgodności opakowań z PPWR, weryfikacja umów B2B i umów zlecenia pod kątem wymogów PIP.', values: ['5 rynków UE', '10 rynków UE', 'Cała UE'] },
      { name: 'Konsultacje prawne', desc: 'Stały dostęp do konsultacji telefonicznych i mailowych w każdym temacie.', values: ['Fair use', 'Fair use', 'Bez limitu'] },
      { name: 'Dokumentacja sprzedażowa', desc: 'Przygotowujemy i aktualizujemy dokumenty niezbędne do legalnej sprzedaży: regulaminy sklepu, polityki prywatności i regulaminy marketplace.', values: ['Polska', 'Do 5 rynków UE', 'Wszystkie kanały'] },
    ],
  },
  {
    group: 'Rozszerzenie w Core i Pro',
    rows: [
      { name: 'Dedykowany opiekun klienta', desc: 'Stały opiekun z naszej kancelarii, który zna Twoją firmę i prowadzi wszystkie jej sprawy. Kontaktujesz się z jedną osobą, bez tłumaczenia kontekstu od nowa.', values: ['—', 'W cenie', 'W cenie'] },
      { name: 'Ochrona marki na marketplace (brand protection)', desc: 'Chronimy Twoją markę na platformach sprzedażowych: usuwamy podpięte pod Twoje produkty oferty konkurencji (buybox), monitorujemy naruszenia i zgłaszamy znaki towarowe do rejestracji.', values: ['—', 'W cenie', 'W cenie'] },
    ],
  },
  {
    group: 'Wyłącznie w Pro',
    rows: [{ name: 'Miesięczne spotkania strategiczne z zarządem', desc: 'Miesięczne konsultacje podsumowujące i planujące ryzyka przy nowych ekspansjach.', values: ['—', '—', 'W cenie'] }],
  },
];
