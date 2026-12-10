import type { Locale } from '@/i18n/config';

/**
 * Pakiet Individual: lista usług z oferty „Stała obsługa prawna dla e-commerce” (PDF, 2026).
 * Klient zaznacza, czego potrzebuje; wybór trafia na stronę kontaktu.
 */
type Item = { id: string; pl: string; en: string };

export const INDIVIDUAL_GROUPS: { id: string; pl: string; en: string; items: Item[] }[] = [
  {
    id: 'pakiet',
    pl: 'Usługi z pakietów',
    en: 'Package services',
    items: [
      { id: 'epr', pl: 'Rejestracje EPR', en: 'EPR registrations' },
      { id: 'monitoring', pl: 'Monitoring prawny e-commerce', en: 'E-commerce legal monitoring' },
      { id: 'compliance', pl: 'Compliance i obsługa prawna', en: 'Compliance and legal support' },
      { id: 'konsultacje', pl: 'Konsultacje prawne', en: 'Legal consultations' },
      { id: 'dokumentacja', pl: 'Dokumentacja sprzedażowa', en: 'Sales documentation' },
      { id: 'windykacja', pl: 'Windykacja należności', en: 'Debt collection' },
      { id: 'opiekun', pl: 'Dedykowany opiekun klienta', en: 'Dedicated account manager' },
      { id: 'marka', pl: 'Ochrona marki na marketplace', en: 'Brand protection on marketplaces' },
      { id: 'spotkania', pl: 'Spotkania strategiczne z zarządem', en: 'Strategy meetings with the board' },
    ],
  },
  {
    id: 'dodatkowe',
    pl: 'Usługi dodatkowe',
    en: 'Additional services',
    items: [
      { id: 'oplaty-epr', pl: 'Opłaty EPR i upoważnieni przedstawiciele', en: 'EPR fees and authorised representatives' },
      { id: 'spolka', pl: 'Rejestracja spółki w UE', en: 'Company registration in the EU' },
      { id: 'vat', pl: 'Rejestracje VAT, VAT OSS, IOSS', en: 'VAT, VAT OSS and IOSS registrations' },
      { id: 'certyfikacja', pl: 'Certyfikacja produktów', en: 'Product certification' },
      { id: 'spory', pl: 'Postępowania sporne i reprezentacja', en: 'Disputes and representation' },
      { id: 'znaki', pl: 'Zgłoszenia znaków, wzorów i patentów', en: 'Trademark, design and patent filings' },
    ],
  },
];

const ALL = INDIVIDUAL_GROUPS.flatMap((g) => g.items);

export const individualLabels = (ids: string[], locale: Locale) =>
  ids.map((id) => ALL.find((x) => x.id === id)).filter(Boolean).map((x) => x![locale]);

export const PACKAGE_NAMES: Record<string, string> = { start: 'Start', core: 'Core', pro: 'Pro', individual: 'Individual' };

/** Treść wiadomości do formularza na podstawie wyboru z adresu (?pakiet=…&uslugi=…). */
export function selectionMessage(pkg: string, ids: string[], locale: Locale): string {
  const name = PACKAGE_NAMES[pkg] ?? pkg;
  const labels = individualLabels(ids, locale);
  if (locale === 'pl') return `Dzień dobry, interesuje mnie pakiet ${name}.` + (labels.length ? ` Wybrane usługi: ${labels.join(', ')}.` : '');
  return `Hello, I am interested in the ${name} package.` + (labels.length ? ` Selected services: ${labels.join(', ')}.` : '');
}
