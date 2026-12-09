import { PageHero } from '@/components/page/PageHero';
import { LegalPage } from '@/components/page/LegalPage';
import { CookieSettingsLink } from '@/components/consent/CookieSettingsLink';
import { CONSENT_MAX_AGE_DAYS, type ConsentCategory } from '@/lib/consent';
import { COOKIE_REGISTRY } from '@/lib/cookies-registry';
import { getDocument } from '@/lib/content';
import { COMPANY } from '@/lib/site';
import { pageMeta } from '@/lib/seo';
import { href, type Locale } from '@/i18n/config';
import { ui } from '@/i18n/ui';

// ---------------------------------------------------------------- dokumenty z rulity.pl
export function docMeta(locale: Locale, which: 'polityka-prywatnosci' | 'regulamin') {
  const d = getDocument(locale, which);
  return pageMeta({ title: d.title, description: (d as { description?: string }).description, path: href(locale, which === 'regulamin' ? 'siteTerms' : 'privacy'), locale, canonicalSource: d.source });
}
export function DocView({ locale, which }: { locale: Locale; which: 'polityka-prywatnosci' | 'regulamin' }) {
  return <LegalPage locale={locale} k={which} path={href(locale, which === 'regulamin' ? 'siteTerms' : 'privacy')} />;
}

// ---------------------------------------------------------------- polityka cookies
const UPDATED = { pl: '9 grudnia 2026', en: '9 December 2026' };
const T = {
  pl: {
    title: 'Polityka cookies',
    desc: 'Jakie pliki cookies i podobne technologie stosuje serwis Rulity Consulting, w jakim celu, jak długo i jak zmienić zgodę.',
    h1: 'Polityka *cookies*',
    kicker: `Aktualizacja: ${UPDATED.pl}`,
    lead: 'Wyjaśniamy, jakich plików cookies i podobnych technologii używamy, po co, jak długo je przechowujemy i jak możesz zmienić swoją decyzję.',
    banner: 'Swoją zgodę możesz zmienić lub wycofać w każdej chwili.',
    open: 'Otwórz ustawienia cookies',
    always: 'zawsze aktywne', consent: 'wymaga zgody',
    cols: ['Nazwa', 'Dostawca', 'Cel', 'Okres', 'Transfer poza EOG'],
    s1: '1. Administrator',
    p1: `Administratorem danych zbieranych przez pliki cookies jest ${COMPANY.legalName}, ${COMPANY.street}, ${COMPANY.postal} ${COMPANY.city}, KRS ${COMPANY.krs}, NIP ${COMPANY.nip}.`,
    contact: 'Kontakt:',
    s2: '2. Czym są pliki cookies',
    p2: 'Pliki cookies to małe pliki tekstowe zapisywane w przeglądarce. Podobnie działa pamięć lokalna przeglądarki (localStorage) i piksele pomiarowe. W tej polityce wszystkie te technologie nazywamy „cookies”.',
    s3: '3. Podstawa prawna i zgoda',
    p3: 'Cookies niezbędne stosujemy na podstawie art. 399 ust. 2 ustawy Prawo komunikacji elektronicznej i naszego prawnie uzasadnionego interesu (art. 6 ust. 1 lit. f RODO) – bez nich strona nie działa poprawnie. Pozostałe kategorie uruchamiamy wyłącznie za Twoją zgodą (art. 6 ust. 1 lit. a RODO). Przed wyrażeniem zgody skrypty analityczne i marketingowe nie są ładowane, a do Google przekazujemy wyłącznie sygnał „brak zgody” (Google Consent Mode v2).',
    p3b: (m: number) => `Twoja decyzja jest zapamiętywana przez ${m} miesięcy. Po tym czasie zapytamy ponownie. Zapisujemy też anonimowy identyfikator i datę zgody, żeby móc wykazać, że została udzielona.`,
    s4: '4. Kategorie cookies',
    s5: '5. Przekazywanie danych poza EOG',
    p5: 'Część dostawców (Google, Meta, Microsoft, LinkedIn) może przetwarzać dane w USA. Przekazanie odbywa się na podstawie decyzji Komisji Europejskiej w sprawie ram ochrony danych UE–USA (Data Privacy Framework) lub standardowych klauzul umownych.',
    s6: '6. Jak zarządzać cookies',
    l6: ['W ustawieniach cookies na tej stronie (link w stopce) – w dowolnym momencie zmienisz lub wycofasz zgodę. Po wycofaniu zgody usuwamy pliki analityczne i marketingowe zapisane w naszej domenie.', 'W ustawieniach przeglądarki – możesz zablokować lub usunąć cookies. Zablokowanie cookies niezbędnych może utrudnić korzystanie ze strony.', 'W ustawieniach reklam Google, Meta i LinkedIn – możesz ograniczyć personalizację reklam na swoim koncie.'],
    s7: '7. Twoje prawa',
    p7: 'Masz prawo dostępu do danych, ich sprostowania, usunięcia, ograniczenia przetwarzania, przenoszenia, sprzeciwu oraz cofnięcia zgody w dowolnym momencie (bez wpływu na zgodność z prawem przetwarzania przed cofnięciem). Możesz też wnieść skargę do Prezesa Urzędu Ochrony Danych Osobowych.',
    p7b: ['Szczegóły przetwarzania danych osobowych opisuje ', 'polityka prywatności', '.'],
  },
  en: {
    title: 'Cookie policy',
    desc: 'Which cookies and similar technologies the Rulity Consulting website uses, why, for how long and how to change your consent.',
    h1: 'Cookie *policy*',
    kicker: `Updated: ${UPDATED.en}`,
    lead: 'We explain which cookies and similar technologies we use, why, how long we keep them and how you can change your choice.',
    banner: 'You can change or withdraw your consent at any time.',
    open: 'Open cookie settings',
    always: 'always active', consent: 'requires consent',
    cols: ['Name', 'Provider', 'Purpose', 'Duration', 'Transfer outside the EEA'],
    s1: '1. Controller',
    p1: `The controller of data collected through cookies is ${COMPANY.legalName}, ${COMPANY.street}, ${COMPANY.postal} ${COMPANY.city}, Poland, KRS ${COMPANY.krs}, NIP (tax ID) ${COMPANY.nip}.`,
    contact: 'Contact:',
    s2: '2. What cookies are',
    p2: 'Cookies are small text files stored in your browser. Browser local storage and tracking pixels work in a similar way. In this policy we call all of these technologies “cookies”.',
    s3: '3. Legal basis and consent',
    p3: 'We use necessary cookies under Article 399(2) of the Polish Electronic Communications Law and our legitimate interest (Article 6(1)(f) GDPR) – the website does not work properly without them. All other categories run only with your consent (Article 6(1)(a) GDPR). Before you consent, analytics and marketing scripts are not loaded and we only send Google a “no consent” signal (Google Consent Mode v2).',
    p3b: (m: number) => `Your choice is remembered for ${m} months. After that we will ask again. We also store an anonymous ID and the date of consent so we can demonstrate that it was given.`,
    s4: '4. Cookie categories',
    s5: '5. Transfers outside the EEA',
    p5: 'Some providers (Google, Meta, Microsoft, LinkedIn) may process data in the USA. Transfers are based on the European Commission’s EU–US Data Privacy Framework decision or standard contractual clauses.',
    s6: '6. How to manage cookies',
    l6: ['In the cookie settings on this website (link in the footer) – you can change or withdraw consent at any time. When you withdraw consent, we delete analytics and marketing cookies stored on our domain.', 'In your browser settings – you can block or delete cookies. Blocking necessary cookies may make the website harder to use.', 'In Google, Meta and LinkedIn ad settings – you can limit ad personalisation on your account.'],
    s7: '7. Your rights',
    p7: 'You have the right to access, rectify and erase your data, to restrict processing, to data portability, to object and to withdraw consent at any time (without affecting the lawfulness of processing before withdrawal). You can also lodge a complaint with the President of the Polish Personal Data Protection Office (UODO).',
    p7b: ['Details of personal data processing are described in our ', 'privacy policy', '.'],
  },
};
const ORDER: ConsentCategory[] = ['necessary', 'preferences', 'analytics', 'marketing'];

export function cookiesMeta(locale: Locale) {
  return pageMeta({ title: T[locale].title, description: T[locale].desc, path: href(locale, 'cookies'), locale });
}

export function CookiesView({ locale }: { locale: Locale }) {
  const t = T[locale];
  const cats = ui(locale).cookie.categories;
  return (
    <>
      <PageHero locale={locale} crumbs={[{ name: t.title, path: href(locale, 'cookies') }]} kicker={t.kicker} title={t.h1} lead={t.lead} />
      <section className="py-20" data-section="cookie_policy">
        <div className="mx-auto max-w-[960px] px-6">
          <div className="mb-10 flex flex-wrap items-center justify-between gap-4 rounded-[24px] border border-ice bg-paper p-6">
            <p className="text-ink">{t.banner}</p>
            <CookieSettingsLink className="rounded-full bg-blue px-5 py-3 text-sm font-semibold text-white hover:bg-blue-600">{t.open}</CookieSettingsLink>
          </div>
          <div className="prose-rulity">
            <h2>{t.s1}</h2>
            <p>
              {t.p1} {t.contact} <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>.
            </p>
            <h2>{t.s2}</h2>
            <p>{t.p2}</p>
            <h2>{t.s3}</h2>
            <p>{t.p3}</p>
            <p>{t.p3b(Math.round(CONSENT_MAX_AGE_DAYS / 30))}</p>
            <h2>{t.s4}</h2>
          </div>
          <div className="mt-8 space-y-10">
            {ORDER.map((cat) => (
              <div key={cat}>
                <div className="flex items-baseline justify-between gap-4 border-t-2 border-off-navy pt-5">
                  <h3 className="font-serif text-2xl text-ink">{cats[cat].title}</h3>
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">{cat === 'necessary' ? t.always : t.consent}</span>
                </div>
                <p className="mt-3 text-muted">{cats[cat].desc}</p>
                <div className="mt-5 overflow-x-auto">
                  <table className="w-full min-w-[640px] text-left text-sm">
                    <thead>
                      <tr className="border-b border-ice text-xs uppercase tracking-[0.12em] text-muted">
                        {t.cols.map((c) => (
                          <th key={c} className="py-3 pr-4 font-semibold">{c}</th>
                        ))}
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
                          <td className="py-3 pr-4 text-muted">{c.purpose[locale]}</td>
                          <td className="py-3 pr-4 text-muted">{c.duration[locale]}</td>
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
            <h2>{t.s5}</h2>
            <p>{t.p5}</p>
            <h2>{t.s6}</h2>
            <ul>
              {t.l6.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
            <h2>{t.s7}</h2>
            <p>{t.p7}</p>
            <p>
              {t.p7b[0]}
              <a href={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}${href(locale, 'privacy')}`}>{t.p7b[1]}</a>
              {t.p7b[2]}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
