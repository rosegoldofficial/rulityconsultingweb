# rulityconsulting.pl

Nowa strona kancelarii **Rulity Consulting**: rebranding i odświeżenie rulity.pl.
Strona jest statyczna (bez serwera i bazy danych), budowana w Next.js i publikowana na GitHub Pages.

| | |
|---|---|
| **Podgląd** | https://rosegoldofficial.github.io/rulityconsultingweb/ |
| **Docelowa domena** | rulityconsulting.pl (jeszcze niepodpięta) |
| **Gałąź robocza** | `claude/great-shannon-p84knp` – każdy push publikuje podgląd |
| **Języki** | polski (`/`) i angielski (`/en/`) |
| **Panel treści** | `/admin/` – Sveltia CMS, instrukcja: [`docs/CMS.md`](docs/CMS.md) |
| **Stan** | pełna wersja PL + EN do przeglądu, 272 podstrony |

---

## Spis treści

1. [Uruchomienie](#uruchomienie)
2. [Publikacja](#publikacja)
3. [Panel treści (CMS)](#panel-treści-cms)
4. [Wersja angielska](#wersja-angielska)
5. [Mapa strony](#mapa-strony)
6. [Design](#design)
7. [Treści i ich źródła](#treści-i-ich-źródła)
8. [SEO](#seo)
9. [Cookies i pomiar](#cookies-i-pomiar)
10. [Struktura kodu](#struktura-kodu)
11. [Zmienne środowiskowe](#zmienne-środowiskowe)
12. [Decyzje do podjęcia](#decyzje-do-podjęcia)
13. [Do zrobienia](#do-zrobienia)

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

## Panel treści (CMS)

Panel jest pod adresem **`/admin/`** (podgląd: https://rosegoldofficial.github.io/rulityconsultingweb/admin/). Pełna instrukcja: **[`docs/CMS.md`](docs/CMS.md)**.

- **Sveltia CMS 5.6.8** (MIT), kopia lokalna w `public/admin/`, konfiguracja w `public/admin/config.yml`.
- **Bez serwera i bazy danych.** Panel zapisuje zmiany jako commity w tym repozytorium (pliki w `content/`), a każdy zapis automatycznie publikuje stronę.
- **Logowanie kontem GitHub** z prawem zapisu do repozytorium, tokenem dostępu albo przez OAuth (wymaga małego serwisu pośredniczącego, opis w instrukcji).
- **Edycja PL i EN obok siebie.** Pola wspólne (ikony, zdjęcia, kolejność) uzupełniają się automatycznie w obu językach.
- **13 kolekcji:** strona główna, obszary, usługi, EPR, regulaminy, pakiety, wiedza, referencje, partnerzy, zespół, kariera, dokumenty prawne i ustawienia firmy.

## Wersja angielska

- **Adresy:** polskie bez prefiksu, angielskie pod `/en/` z angielskimi nazwami sekcji: `/en/services/`, `/en/offer/`, `/en/store-terms/`, `/en/clients/`, `/en/team/`, `/en/careers/`, `/en/insights/`, `/en/partners/`, `/en/contact/`, `/en/cookie-policy/`, `/en/privacy-policy/`, `/en/terms-of-service/`. Nazwa pojedynczego wpisu (slug) jest wspólna dla obu języków.
- **Tłumaczenie adresów:** `src/i18n/config.ts` (`href()`, `switchPath()`).
- **Teksty interfejsu:** `src/i18n/ui.ts`.
- **Przełącznik PL/EN** w nagłówku prowadzi do tej samej podstrony w drugim języku.
- **SEO:** osobne `lang` dla PL i EN, hreflang `pl` / `en` / `x-default`, `og:locale` i sitemap z alternatywami.
- **Źródła treści EN:**
  - usługi, kraje, artykuły i referencje – z angielskiej wersji rulity.pl (`/en/`);
  - strona główna, obszary, pakiety, zespół, NIS2, polityka cookies i interfejs – nowe tłumaczenia;
  - oferty pracy – przetłumaczone, bo na rulity.pl/en były tylko po polsku;
  - opisy partnerów – przetłumaczone.
- **Do sprawdzenia:** angielskie metadane części przewodników krajowych są wygenerowane (na rulity.pl/en były po polsku), a angielskie teksty z rulity.pl pochodzą z tamtejszego tłumaczenia. Warto je przejrzeć w panelu.

## Mapa strony

| Adres | Co jest na stronie | Liczba stron |
|---|---|---|
| `/` | Strona główna | 1 |
| `/uslugi/` | Wszystkie usługi w trzech obszarach | 1 |
| `/uslugi/[usługa]/` | Opis usługi | 24 |
| `/oferta/` | Pakiety Start / Core / Pro i tabela porównania | 1 |
| `/oferta/[obszar]/` | Obsługa prawna e-commerce, Doradztwo cross-border, Obsługa biznesu | 3 |
| `/epr/`, `/epr/[kraj]/` | Rejestracja EPR – mapa i przewodniki krajowe | 1 + 27 |
| `/branze/`, `/branze/[branża]/` | 6 stron branżowych: problemy, obowiązki, usługi, FAQ, case study | 1 + 6 |
| `/kalendarz-przepisow/` | Kalendarz zmian w przepisach z odliczaniem dni | 1 |
| `/epr/sprawdz-obowiazki/` | Narzędzie „Sprawdź obowiązki EPR”: 3 pytania, wynik dla każdego kraju | 1 |
| `/regulamin-sklepu/`, `/regulamin-sklepu/[kraj]/` | Regulaminy sklepów na rynki europejskie | 1 + 30 |
| `/nis2-cyberbezpieczenstwo/` | NIS2 i UKSC | 1 |
| `/klienci/`, `/klienci/[firma]/` | Logotypy i pisemne referencje (z PDF) | 1 + 9 |
| `/o-nas/` | O firmie: kim jesteśmy, liczby, obszary, zasady, historia, biuro | 1 |
| `/zespol/` | Zespół i zasady pracy | 1 |
| `/kariera/` | Otwarte rekrutacje | 1 |
| `/wiedza/`, `/wiedza/[artykuł]/` | Publikacje z wyszukiwarką | 1 + 25 |
| `/wiedza/kategoria/[kategoria]/` | Kategorie publikacji z własnymi adresami | 5 |
| `/partnerzy/` | Partnerzy według kategorii | 1 |
| `/kontakt/` | Dane kontaktowe, opiekun klientów, formularz CRM Rulity | 1 |
| `/polityka-cookies/` | Polityka cookies (generowana z rejestru) | 1 |
| `/polityka-prywatnosci/`, `/regulamin/` | Dokumenty prawne (kopia z rulity.pl) | 2 |
| `/en/…` | Ta sama struktura po angielsku | 136 |
| `/og/…/og.png` | Obrazki do udostępniania linków (1200×630), jeden na podstronę | 262 |
| `/admin/` | Panel treści (CMS) | – |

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

Wszystkie treści redakcyjne są w katalogu **`content/`**: jeden plik Markdown na wpis i język (`<slug>.pl.md`, `<slug>.en.md`), z polami w nagłówku YAML. Edytuje się je w panelu CMS albo bezpośrednio w repozytorium. Kod czyta je przy budowaniu strony (`src/lib/content.ts`).

| Katalog | Zawartość | Źródło |
|---|---|---|
| `content/strony/` | strona główna, tabela pakietów, teksty pod listami krajów | nowe teksty / rulity.pl |
| `content/obszary/` | 3 obszary usług z „W czym pomagamy” i FAQ | rulity.pl/oferta/… |
| `content/uslugi/` | 24 usługi | rulity.pl/rozwiazania/* (+ /en/) |
| `content/epr/` | 27 krajów – rejestracja EPR | rulity.pl/rozwiazania/rejestracja-epr-* |
| `content/regulaminy/` | 30 rynków – regulamin sklepu | rulity.pl/rozwiazania/regulamin-sklepu-* |
| `content/pakiety/` | pakiety Start / Core / Pro | rulity.pl/oferta/… |
| `content/wiedza/` | 26 publikacji | wpisy na rulity.pl |
| `content/referencje/` | 9 referencji z PDF | rulity.pl/referencja/* |
| `content/partnerzy/` | 16 partnerów z logo | rulity.pl/partnerstwa/ |
| `content/zespol/` | zespół (część osób przykładowych) | nowe |
| `content/kariera/` | oferty pracy | rulity.pl/kariera/ |
| `content/dokumenty/` | polityka prywatności, regulamin | rulity.pl |
| `content/ustawienia/firma.json` | dane firmy, kontakty, social media, Calendly, CRM | stopka i kontakt rulity.pl |
| `src/data/europe-map.json` | kształty 42 krajów na mapie | design system MODERN |
| `src/data/mapa-adresow-rulity.json` | stare adresy rulity.pl → nowe | wygenerowana przy imporcie |
| `src/data/rulity-przekierowania.json` | przekierowania 301 działające na rulity.pl | kopia rulity.pl w Next.js |
| `public/media/` | zdjęcia i PDF-y (WebP, maks. 1600 px) | rulity.pl/wp-content/uploads |
| `public/clients/` | 16 logotypów klientów | rulity.pl |

Teksty strony głównej, stron zbiorczych, nagłówków i kart są napisane od nowa. Długie treści (usługi, kraje, artykuły) są przeniesione z rulity.pl. Zmieniliśmy w nich tylko termin „autoryzowany przedstawiciel” na „upoważniony przedstawiciel” („authorised representative” w EN), zgodnie ze standardem tekstów Rulity.

## SEO

- Każda podstrona ma tytuł, opis, Open Graph i canonical (`src/lib/seo.ts`).
- Dane strukturalne: LegalService (firma), BreadcrumbList, Service, Article, FAQPage, JobPosting.
- **Treści przeniesione z rulity.pl mają canonical wskazujący oryginał na rulity.pl.** Dzięki temu obie domeny nie konkurują ze sobą w Google. Po przepisaniu tekstu wyczyść w panelu pole „Oryginał na rulity.pl” (`source`).
- `sitemap.xml` zawiera tylko podstrony z własną treścią.
- Na podglądzie strona ma `noindex` i blokadę w `robots.txt`. Zdejmuje je `NEXT_PUBLIC_INDEXABLE=1`.
- Adresy kończą się „/” (tak jak na rulity.pl).
- **Obrazki do udostępniania (Open Graph)** powstają przy budowaniu dla każdej podstrony: logo, nadtytuł, tytuł i flaga kraju (`src/app/og/[...path]/route.tsx`, lista w `src/lib/og-registry.ts`). Czcionki do obrazków są w `assets/og/`.
- **Efekty:** intro z sygnetem przy pierwszej wizycie w sesji (bez wpływu na LCP), przejścia między podstronami (View Transitions), przycisk „do góry” z postępem czytania, własny pasek przewijania, styl wydruku artykułów. Wszystko wyłącza się przy ustawieniu „ogranicz ruch”.
- **Publikacje:** autor (osoba z zespołu lub zespół prawny), „Stan prawny na dzień”, data aktualizacji, przyciski udostępniania (LinkedIn, e-mail, kopiuj link) i 3 powiązane artykuły.
- **Favicony:** `favicon.ico`, `icon.svg`, `icon-32.png`, `apple-touch-icon.png`, `icon-192/512.png`, wersja maskable i `manifest.webmanifest` w `public/`.
- Długie tytuły (ponad 44 znaki) nie dostają dopisku „| Rulity Consulting”, a opisy są przycinane do 160 znaków.
- **Wydajność:** tekst w hero animuje się w czystym CSS (widoczny bez JS), mapa Europy ładuje się dopiero przy przewijaniu, czcionki ładuje `next/font` (bez przeskoku układu). Pomiar mobilny z realnym spowolnieniem sieci: strona główna LCP 2,1 s, CLS 0.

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
content/                    treści PL/EN edytowane w panelu CMS (Markdown + YAML)
src/
├── app/
│   ├── (pl)/               trasy polskie (layout z lang="pl")
│   ├── en/                 trasy angielskie (layout z lang="en")
│   ├── global-not-found.tsx  strona 404 dla obu języków
│   ├── sitemap.ts, robots.ts
│   └── globals.css         tokeny designu (@theme)
├── views/                  widoki podstron wspólne dla obu języków
├── i18n/                   języki, tłumaczenie adresów, teksty interfejsu
├── components/
│   ├── consent/            baner zgód, ładowanie skryptów, automatyczny pomiar
│   ├── home/               sekcje strony głównej, mapa Europy, pakiety, FAQ
│   ├── icons/              ikony Rulity (dane SVG + komponent)
│   ├── layout/             nagłówek z menu i przełącznikiem języka, stopka
│   ├── motion/             animacje
│   ├── page/               szablony podstron
│   └── ui/                 przyciski, logo, flagi, nagłówki sekcji
├── data/                   mapa Europy, mapy adresów rulity.pl
└── lib/                    wczytywanie treści, SEO, zgody, pomiar, dane firmy
public/
├── admin/                  panel CMS (Sveltia CMS + config.yml)
├── brand/ clients/ flags/ fonts/ media/
docs/
├── CMS.md                  instrukcja panelu treści
└── TRACKING.md             cookies, zgody i zdarzenia
```

Trasy w `src/app/(pl)` i `src/app/en` to cienkie pliki, które wywołują wspólny widok z `src/views/` z parametrem języka.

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

## Do weryfikacji przez prawników

Elementy dodane na podstawie propozycji z `docs/PROPOZYCJE.md`. Na stronie mają plakietkę „do weryfikacji”, a po sprawdzeniu zmienia się je w panelu.

| Element | Gdzie edytować |
|---|---|
| Karta kraju na górze przewodników EPR. Pola są wyciągane automatycznie z treści przewodnika | treść przewodnika w panelu → EPR |
| Matryca „kraje × strumienie EPR”. Kraje z EPR dla tekstyliów i mebli to krótka lista | `src/lib/epr-card.ts` (`TEXTILE_EPR`, `FURNITURE_EPR`) |
| Kalendarz zmian w przepisach: daty i opisy. Plakietkę ukrywa pole „zweryfikowane” | panel → Strony → Kalendarz |
| Strony branżowe: obowiązki, FAQ i stwierdzenia prawne | panel → Branże |
| Sekcja „Zwykle / Z Rulity” na stronie głównej | panel → Strony → Strona główna |
| Reguły kalkulatora pakietu | `src/components/tools/PackageCalculator.tsx` |
| Narzędzie „Sprawdź obowiązki EPR” | `src/components/tools/EprChecker.tsx` |

## Do zrobienia

| Obszar | Co zostało | Gdzie |
|---|---|---|
| Zespół | 4 osoby to przykłady (lorem ipsum), oznaczone plakietką na stronie. Brakuje stanowiska Wojciecha Norka i zdjęć zespołu | panel CMS → Zespół |
| Pakiet Individual | Wybór usług z pakietu Individual (i pakietu Start/Core/Pro) trafia na stronę kontaktu jako karta „Twój wybór” z przyciskiem „Kopiuj do wiadomości”. Żeby pole wiadomości w CRM wypełniało się samo, widżet CRM musi odczytywać parametr `msg` z adresu (już go przekazujemy) | `src/lib/individual.ts`, `src/components/page/ContactForm.tsx`, widżet CRM |
| Formularz kontaktowy | Działa: osadzony formularz `www-form` z CRM Rulity (ten sam co na rulity.pl). CRM nie przyjmuje wysyłek z innych domen, więc nie da się go zastąpić własnym formularzem bez zmiany w CRM. Do decyzji: osobny formularz w CRM dla rulityconsulting.pl (np. `f=rulityconsulting`), wersja angielska formularza i zdarzenie „wysłano” (wymaga `postMessage` w widżecie CRM) | `src/components/page/ContactForm.tsx`, adres w panelu → Ustawienia firmy |
| O nas | Historia firmy i kamienie milowe to przykłady (lorem ipsum) z plakietką | panel CMS → Strony → O nas |
| Dokumenty prawne | Polityka prywatności i regulamin to kopia z rulity.pl. Do zmiany adres serwisu i zakres przetwarzania | panel CMS → Dokumenty prawne |
| Cookies | Przed startem usunąć z rejestru narzędzia, których firma nie włączy | `src/lib/cookies-registry.ts` |
| Pomiar | Wybór kontenera GTM (patrz [Decyzje do podjęcia](#decyzje-do-podjęcia)) | ustawienia repozytorium |
| Teksty | Stopniowe przepisywanie przeniesionych treści i zdejmowanie canonical do rulity.pl – kolejność i frazy w [`docs/SEO-PLAN.md`](docs/SEO-PLAN.md). Przepisane wpisy same trafiają do `sitemap.xml` | panel CMS, `content/` |
| Case studies | Liczby w 3 case studies (Lech Poznań, VOKO-SMILE, Black Tree) to przykłady „XX” do uzupełnienia | panel CMS → Referencje → Case study |
| Autorzy publikacji | Przypisać autora z zespołu do każdego artykułu (domyślnie „Zespół prawny Rulity Consulting”) | panel CMS → Publikacje → Autor |
| Wersja EN | Przegląd tłumaczeń przeniesionych z rulity.pl/en i wygenerowanych metadanych krajów | panel CMS |
| Panel CMS | Logowanie OAuth (opcjonalnie, obecnie działa token) i nadanie dostępu osobom z zespołu | `docs/CMS.md` |
| Domena | Podpięcie rulityconsulting.pl i włączenie indeksowania. Obrazki do udostępniania wskazują już adresy na rulityconsulting.pl, więc podgląd linków zadziała po podpięciu domeny | hosting, zmienne środowiskowe |
