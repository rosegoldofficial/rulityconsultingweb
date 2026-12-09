import { PageHero } from '@/components/page/PageHero';
import { CookieSettingsLink } from '@/components/consent/CookieSettingsLink';
import { CATEGORY_INFO, CONSENT_MAX_AGE_DAYS, type ConsentCategory } from '@/lib/consent';
import { COOKIE_REGISTRY } from '@/lib/cookies-registry';
import { COMPANY } from '@/lib/site';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Polityka cookies',
  description: 'Jakie pliki cookies i podobne technologie stosuje serwis Rulity Consulting, w jakim celu, jak długo i jak zmienić zgodę.',
  path: '/polityka-cookies/',
});

const UPDATED = '9 grudnia 2026';
const ORDER: ConsentCategory[] = ['necessary', 'preferences', 'analytics', 'marketing'];

export default function CookiesPolicy() {
  return (
    <>
      <PageHero crumbs={[{ name: 'Polityka cookies', path: '/polityka-cookies/' }]} kicker={`Aktualizacja: ${UPDATED}`} title="Polityka *cookies*" lead="Wyjaśniamy, jakich plików cookies i podobnych technologii używamy, po co, jak długo je przechowujemy i jak możesz zmienić swoją decyzję." />
      <section className="py-20" data-section="cookie_policy">
        <div className="mx-auto max-w-[960px] px-6">
          <div className="mb-10 flex flex-wrap items-center justify-between gap-4 rounded-[24px] border border-ice bg-paper p-6">
            <p className="text-ink">Swoją zgodę możesz zmienić lub wycofać w każdej chwili.</p>
            <CookieSettingsLink className="rounded-full bg-blue px-5 py-3 text-sm font-semibold text-white hover:bg-blue-600">Otwórz ustawienia cookies</CookieSettingsLink>
          </div>
          <div className="prose-rulity">
            <h2>1. Administrator</h2>
            <p>
              Administratorem danych zbieranych przez pliki cookies jest {COMPANY.legalName}, {COMPANY.street}, {COMPANY.postal} {COMPANY.city}, KRS {COMPANY.krs}, NIP {COMPANY.nip}. Kontakt: <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>.
            </p>
            <h2>2. Czym są pliki cookies</h2>
            <p>Pliki cookies to małe pliki tekstowe zapisywane w przeglądarce. Podobnie działa pamięć lokalna przeglądarki (localStorage) i piksele pomiarowe. W tej polityce wszystkie te technologie nazywamy „cookies”.</p>
            <h2>3. Podstawa prawna i zgoda</h2>
            <p>
              Cookies niezbędne stosujemy na podstawie art. 399 ust. 2 ustawy Prawo komunikacji elektronicznej i naszego prawnie uzasadnionego interesu (art. 6 ust. 1 lit. f RODO) – bez nich strona nie działa poprawnie. Pozostałe kategorie uruchamiamy wyłącznie za Twoją zgodą (art. 6 ust. 1 lit. a RODO). Przed wyrażeniem zgody skrypty analityczne i marketingowe nie są ładowane, a do Google przekazujemy wyłącznie sygnał „brak zgody” (Google Consent Mode v2).
            </p>
            <p>Twoja decyzja jest zapamiętywana przez {Math.round(CONSENT_MAX_AGE_DAYS / 30)} miesięcy. Po tym czasie zapytamy ponownie. Zapisujemy też anonimowy identyfikator i datę zgody, żeby móc wykazać, że została udzielona.</p>
            <h2>4. Kategorie cookies</h2>
          </div>
          <div className="mt-8 space-y-10">
            {ORDER.map((cat) => (
              <div key={cat}>
                <div className="flex items-baseline justify-between gap-4 border-t-2 border-off-navy pt-5">
                  <h3 className="font-serif text-2xl text-ink">{CATEGORY_INFO[cat].title}</h3>
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">{CATEGORY_INFO[cat].required ? 'zawsze aktywne' : 'wymaga zgody'}</span>
                </div>
                <p className="mt-3 text-muted">{CATEGORY_INFO[cat].desc}</p>
                <div className="mt-5 overflow-x-auto">
                  <table className="w-full min-w-[640px] text-left text-sm">
                    <thead>
                      <tr className="border-b border-ice text-xs uppercase tracking-[0.12em] text-muted">
                        <th className="py-3 pr-4 font-semibold">Nazwa</th>
                        <th className="py-3 pr-4 font-semibold">Dostawca</th>
                        <th className="py-3 pr-4 font-semibold">Cel</th>
                        <th className="py-3 pr-4 font-semibold">Okres</th>
                        <th className="py-3 font-semibold">Transfer poza EOG</th>
                      </tr>
                    </thead>
                    <tbody>
                      {COOKIE_REGISTRY.filter((c) => c.category === cat).map((c) => (
                        <tr key={c.name + c.provider + c.type} className="border-b border-ice align-top">
                          <td className="py-3 pr-4 font-mono text-xs text-ink">
                            {c.name}
                            <span className="mt-1 block font-sans text-[0.7rem] text-muted">{c.type}</span>
                          </td>
                          <td className="py-3 pr-4 text-ink">{c.provider}</td>
                          <td className="py-3 pr-4 text-muted">{c.purpose}</td>
                          <td className="py-3 pr-4 text-muted">{c.duration}</td>
                          <td className="py-3 text-muted">{c.transfer ?? '—'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </div>
          <div className="prose-rulity mt-14">
            <h2>5. Przekazywanie danych poza EOG</h2>
            <p>Część dostawców (Google, Meta, Microsoft, LinkedIn) może przetwarzać dane w USA. Przekazanie odbywa się na podstawie decyzji Komisji Europejskiej w sprawie ram ochrony danych UE–USA (Data Privacy Framework) lub standardowych klauzul umownych.</p>
            <h2>6. Jak zarządzać cookies</h2>
            <ul>
              <li>W ustawieniach cookies na tej stronie (link w stopce) – w dowolnym momencie zmienisz lub wycofasz zgodę. Po wycofaniu zgody usuwamy pliki analityczne i marketingowe zapisane w naszej domenie.</li>
              <li>W ustawieniach przeglądarki – możesz zablokować lub usunąć cookies. Zablokowanie cookies niezbędnych może utrudnić korzystanie ze strony.</li>
              <li>W ustawieniach reklam Google, Meta i LinkedIn – możesz ograniczyć personalizację reklam na swoim koncie.</li>
            </ul>
            <h2>7. Twoje prawa</h2>
            <p>Masz prawo dostępu do danych, ich sprostowania, usunięcia, ograniczenia przetwarzania, przenoszenia, sprzeciwu oraz cofnięcia zgody w dowolnym momencie (bez wpływu na zgodność z prawem przetwarzania przed cofnięciem). Możesz też wnieść skargę do Prezesa Urzędu Ochrony Danych Osobowych.</p>
            <p>Szczegóły przetwarzania danych osobowych opisuje <a href="../polityka-prywatnosci/">polityka prywatności</a>.</p>
          </div>
        </div>
      </section>
    </>
  );
}
