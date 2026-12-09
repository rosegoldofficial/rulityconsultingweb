# rulityconsulting.pl

Nowa strona kancelarii **Rulity Consulting**: rebranding i odświeżenie rulity.pl.
Strona jest statyczna (bez serwera i bazy danych), budowana w Next.js i publikowana na GitHub Pages.

| | |
|---|---|
| **Podgląd** | https://rosegoldofficial.github.io/rulityconsultingweb/ |
| **Docelowa domena** | rulityconsulting.pl (jeszcze niepodpięta) |
| **Gałąź robocza** | `claude/great-shannon-p84knp` – każdy push publikuje podgląd |
| **Język** | polski (wersja EN na końcu projektu) |
| **Stan** | pierwsza pełna wersja do przeglądu, 136 podstron |

---

## Spis treści

1. [Uruchomienie](#uruchomienie)
2. [Publikacja](#publikacja)
3. [Mapa strony](#mapa-strony)
4. [Design](#design)
5. [Treści i ich źródła](#treści-i-ich-źródła)
6. [SEO](#seo)
7. [Cookies i pomiar](#cookies-i-pomiar)
8. [Struktura kodu](#struktura-kodu)
9. [Zmienne środowiskowe](#zmienne-środowiskowe)
10. [Decyzje do podjęcia](#decyzje-do-podjęcia)
11. [Do zrobienia](#do-zrobienia)

---

## Uruchomienie

Wymagany Node.js 22 lub nowszy.

```bash
npm install
```

```bash
npm run dev
```

Strona działa wtedy pod http://localhost:3000.

```bash
npm run build
```

Polecenie buduje statyczną stronę do katalogu `out/`. Folder można wrzucić na dowolny hosting plików.

## Publikacja

Publikację obsługuje workflow `.github/workflows/pages.yml`:

1. Każdy push na `main` albo na gałąź `claude/**` uruchamia build.
2. Strona budowana jest ze ścieżką bazową `/rulityconsultingweb` (adres GitHub Pages) i z zakazem indeksowania.
3. Gotowy katalog `out/` trafia na GitHub Pages.

GitHub Pages jest włączone w ustawieniach repozytorium (Settings → Pages → Source: GitHub Actions).

**Przenosiny na rulityconsulting.pl:** zbuduj stronę z pustym `NEXT_PUBLIC_BASE_PATH` i z `NEXT_PUBLIC_INDEXABLE=1`, a potem podepnij domenę u wybranego hostingu.

## Mapa strony

| Adres | Co jest na stronie | Liczba stron |
|---|---|---|
| `/` | Strona główna | 1 |
| `/uslugi/` | Wszystkie usługi w trzech obszarach | 1 |
| `/uslugi/[usługa]/` | Opis usługi | 24 |
| `/oferta/` | Pakiety Start / Core / Pro i tabela porównania | 1 |
| `/oferta/[obszar]/` | Obsługa prawna e-commerce, Doradztwo cross-border, Obsługa biznesu | 3 |
| `/epr/`, `/epr/[kraj]/` | Rejestracja EPR – mapa i przewodniki krajowe | 1 + 27 |
| `/regulamin-sklepu/`, `/regulamin-sklepu/[kraj]/` | Regulaminy sklepów na rynki europejskie | 1 + 30 |
| `/nis2-cyberbezpieczenstwo/` | NIS2 i UKSC | 1 |
| `/klienci/`, `/klienci/[firma]/` | Logotypy i pisemne referencje (z PDF) | 1 + 9 |
| `/zespol/` | Zespół i zasady pracy | 1 |
| `/kariera/` | Otwarte rekrutacje | 1 |
| `/wiedza/`, `/wiedza/[artykuł]/` | Publikacje z filtrem tematów | 1 + 26 |
| `/partnerzy/` | Partnerzy według kategorii | 1 |
| `/kontakt/` | Dane kontaktowe, opiekun klientów, formularz | 1 |
| `/polityka-cookies/` | Polityka cookies (generowana z rejestru) | 1 |
| `/polityka-prywatnosci/`, `/regulamin/` | Dokumenty prawne (kopia z rulity.pl) | 2 |

## Design

Proporcja **70% MODERN / 30% OFFICIAL**, zgodnie z design systemami „Rulity Consulting MODERN” i „Rulity Consulting OFFICIAL”.

**Z MODERN:**
- granatowe panele z gradientem `#1a3c58 → #214c70` i zaokrąglonymi rogami,
- jasne tło `#f3f8fc → #e8f1f9`, białe karty z ramką `#d7e6f3`,
- niebieski akcent `#2563eb`, kicker `#93b9f5` na granacie,
- font Archivo (400–700),
- ikony Phosphor duotone (48 motywów), flagi w kółkach (31), mapa Europy (42 kraje).

**Z OFFICIAL:**
- tytuły w Source Serif 4,
- cienkie linie i numeracja sekcji 01–09,
- spis treści na długich podstronach, tabele, cytaty szeryfowe w referencjach.

**Ruch:**
- płynne przewijanie (Lenis) i pasek postępu czytania,
- tytuły pojawiające się słowo po słowie,
- rotator krajów z flagami w hero,
- interaktywna mapa Europy: sama podświetla kraje, po najechaniu pokazuje kartę z linkami do EPR i regulaminu,
- liczniki, karty podświetlane pod kursorem, przyciski „przyciągane” do kursora,
- pasek logotypów klientów, karuzela rekomendacji, przejścia między podstronami.

Przy systemowym ustawieniu „ogranicz ruch” animacje się wyłączają.

Tokeny kolorów, fontów i animacji są w `src/app/globals.css` (sekcja `@theme`). Logo (wersja granatowa i biała tonalna) leży w `public/brand/`.

## Treści i ich źródła

Treści pochodzą z żywej rulity.pl (pobrane 9.12.2026) i z kopii rulity.pl w Next.js.

| Plik | Zawartość | Źródło |
|---|---|---|
| `src/content/services_raw.json` | 24 usługi | rulity.pl/rozwiazania/* |
| `src/content/epr.json` | 27 krajów – rejestracja EPR | rulity.pl/rozwiazania/rejestracja-epr-* |
| `src/content/regulaminy.json` | 30 rynków – regulamin sklepu | rulity.pl/rozwiazania/regulamin-sklepu-* |
| `src/content/articles.json` | 26 publikacji | wpisy na rulity.pl |
| `src/content/references_raw.json` | 9 referencji z PDF | rulity.pl/referencja/* |
| `src/content/partners.json` | 16 partnerów z logo | rulity.pl/partnerstwa/ |
| `src/content/_misc_raw.json` | oferta, kariera, NIS2, polityka prywatności, regulamin | rulity.pl |
| `src/content/europe-map.json` | kształty 42 krajów | design system MODERN |
| `src/content/redirects.json` | mapa starych adresów rulity.pl na nowe | wygenerowana przy imporcie |
| `src/content/rulity-przekierowania.json` | przekierowania 301 działające na rulity.pl | kopia rulity.pl w Next.js |
| `src/lib/packages.ts` | pakiety Start / Core / Pro | rulity.pl/oferta/… |
| `src/lib/pillars-extra.ts` | zakres pomocy i FAQ obszarów | rulity.pl/oferta/… |
| `public/media/` | zdjęcia i PDF-y (WebP, maks. 1600 px) | rulity.pl/wp-content/uploads |
| `public/clients/` | 16 logotypów klientów | rulity.pl |

**Nowe teksty** (napisane od zera): strona główna, strony zbiorcze usług, EPR i regulaminów, nagłówki podstron, opisy kart, sekcja „Brzmi znajomo?”, proces współpracy, FAQ strony głównej, zespół, kontakt, polityka cookies.

**Treści przeniesione:** opisy usług, przewodniki krajowe, artykuły, referencje, oferty pracy. Zmieniliśmy w nich tylko termin „autoryzowany przedstawiciel” na „upoważniony przedstawiciel”, zgodnie ze standardem tekstów Rulity.

**Dane spółki i kontakty** są w jednym pliku: `src/lib/site.ts`. Są tam dane rejestrowe, telefony, e-maile, opiekun klientów, linki do LinkedIn i Facebook, Calendly i formularz CRM.

## SEO

- Każda podstrona ma tytuł, opis, Open Graph i canonical (`src/lib/seo.ts`).
- Dane strukturalne: LegalService (firma), BreadcrumbList, Service, Article, FAQPage, JobPosting.
- **Treści przeniesione z rulity.pl mają canonical wskazujący oryginał na rulity.pl.** Dzięki temu obie domeny nie konkurują ze sobą w Google. Po przepisaniu tekstu usuń `canonicalSource` w danej podstronie.
- `sitemap.xml` zawiera tylko podstrony z własną treścią.
- Na podglądzie strona ma `noindex` i blokadę w `robots.txt`. Zdejmuje je `NEXT_PUBLIC_INDEXABLE=1`.
- Adresy kończą się „/” (tak jak na rulity.pl).

## Cookies i pomiar

Pełny opis dla marketingu i osoby konfigurującej GTM: **[`docs/TRACKING.md`](docs/TRACKING.md)**.

W skrócie:
- **Własny baner zgód** z równorzędnymi przyciskami „Odrzuć opcjonalne”, „Akceptuj wszystkie” i „Dostosuj ustawienia”. Ma 4 kategorie i listę dostawców przy każdej.
- **Google Consent Mode v2:** domyślnie „brak zgody”. Skrypty analityczne i reklamowe ładują się dopiero po zgodzie.
- Zgoda jest zapamiętywana na 12 miesięcy, z identyfikatorem i datą (rozliczalność RODO). Po wycofaniu zgody usuwamy pliki cookies.
- **Przygotowane narzędzia:** Google Tag Manager, GA4, Google Ads, Meta Pixel, LinkedIn Insight, Microsoft Clarity, TikTok Pixel, Microsoft UET i Hotjar. Wszystkie są wyłączone, dopóki nie poda się ich ID.
- **Automatyczny pomiar ponad 20 zdarzeń**, m.in. kliknięcia w przyciski, telefon i e-mail, przewijanie, czas na stronie, widoczne sekcje, FAQ, mapa, pobrania PDF, formularz, Web Vitals, błędy JS i źródła wejść (UTM, gclid, fbclid).
- Polityka cookies tworzy się z rejestru `src/lib/cookies-registry.ts`.

## Struktura kodu

```text
src/
├── app/                    podstrony (App Router)
├── components/
│   ├── consent/            baner zgód, ładowanie skryptów, automatyczny pomiar
│   ├── home/               sekcje strony głównej, mapa Europy, pakiety, FAQ
│   ├── icons/              ikony Rulity (dane SVG + komponent)
│   ├── layout/             nagłówek z menu i stopka
│   ├── motion/             animacje (pojawianie, liczniki, pasek logotypów, płynne przewijanie)
│   ├── page/               szablony podstron (nagłówek, treść ze spisem, kraje, formularz)
│   └── ui/                 przyciski, logo, flagi, nagłówki sekcji
├── content/                treści w JSON i Markdown
└── lib/                    dane firmy, treści, SEO, zgody, pomiar
public/
├── brand/                  logo i sygnet (granatowe i białe tonalne)
├── clients/                logotypy klientów
├── flags/                  flagi krajów
├── fonts/                  Archivo, Source Serif 4
└── media/                  zdjęcia i PDF-y z rulity.pl
docs/TRACKING.md            cookies, zgody i zdarzenia
```

## Zmienne środowiskowe

Wzór: `.env.example`. Na GitHub Pages ustawia się je w Settings → Secrets and variables → Actions → Variables.

| Zmienna | Opis | Domyślnie |
|---|---|---|
| `NEXT_PUBLIC_BASE_PATH` | ścieżka bazowa (GitHub Pages: `/rulityconsultingweb`) | pusta |
| `NEXT_PUBLIC_SITE_URL` | adres docelowy do canonical i sitemap | `https://rulityconsulting.pl` |
| `NEXT_PUBLIC_INDEXABLE` | `1` = zgoda na indeksowanie | `0` |
| `NEXT_PUBLIC_GTM_ID` … `NEXT_PUBLIC_HOTJAR_ID` | ID narzędzi pomiarowych | puste (wyłączone) |
| `NEXT_PUBLIC_CONSENT_MODE` | `basic` lub `advanced` | `basic` |
| `NEXT_PUBLIC_TRACKING_DEBUG` | `1` = zdarzenia w konsoli przeglądarki | `0` |

## Decyzje do podjęcia

**Kontener Google Tag Manager – wstrzymane, na razie nic nie zmieniamy.**

Na rulity.pl działa kontener `GTM-PG2G83NN`. Na nowej stronie pomiar jest przygotowany, ale wyłączony, bo żadne ID nie jest ustawione. Są dwie możliwości:

- **Ten sam kontener co rulity.pl.** Pomiar rusza od razu po wpisaniu ID, ale obie domeny trafiają do tych samych raportów i trzeba je rozdzielać po nazwie hosta.
- **Nowy kontener dla rulityconsulting.pl** (rekomendowane), albo przynajmniej osobny strumień danych w GA4. Wymaga osobnej konfiguracji w GTM według `docs/TRACKING.md`.

## Do zrobienia

| Obszar | Co zostało | Gdzie |
|---|---|---|
| Zespół | 4 osoby to przykłady (lorem ipsum), oznaczone plakietką na stronie. Brakuje stanowiska Wojciecha Norka i zdjęć zespołu | `src/app/zespol/page.tsx` |
| Formularz kontaktowy | Nic nie wysyła, tylko mierzy kliknięcia. Do podłączenia jest formularz CRM Rulity z rulity.pl (`rulity-crm.vercel.app/w.html?f=www-form`) albo wysyłka e-mail | `src/components/page/ContactForm.tsx`, `LINKS.crmForm` w `src/lib/site.ts` |
| Dokumenty prawne | Polityka prywatności i regulamin to kopia z rulity.pl. Do zmiany adres serwisu i zakres przetwarzania | `src/components/page/LegalPage.tsx` |
| Cookies | Przed startem usunąć z rejestru narzędzia, których firma nie włączy | `src/lib/cookies-registry.ts` |
| Pomiar | Wybór kontenera GTM (patrz [Decyzje do podjęcia](#decyzje-do-podjęcia)) | ustawienia repozytorium |
| Teksty | Stopniowe przepisywanie przeniesionych treści i zdejmowanie canonical do rulity.pl | `src/content/*.json` |
| Wersja EN | Na końcu projektu | – |
| Panel CMS | Na końcu projektu | – |
| Domena | Podpięcie rulityconsulting.pl i włączenie indeksowania | hosting, zmienne środowiskowe |
