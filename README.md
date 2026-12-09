# rulityconsulting.pl

Nowa strona kancelarii Rulity Consulting – rebranding i odświeżenie rulity.pl.
Next.js 16 (App Router, statyczny eksport), Tailwind CSS 4, Motion, Lenis.

## Uruchomienie

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # statyczny eksport do katalogu out/
```

Podgląd na GitHub Pages buduje się automatycznie po każdym pushu (`.github/workflows/pages.yml`).

## Design

- **70% MODERN / 30% OFFICIAL** – zgodnie z design systemami „Rulity Consulting MODERN” i „Rulity Consulting OFFICIAL”.
- MODERN: granatowe panele z gradientem `#1a3c58 → #214c70`, tło `#f3f8fc`, białe karty z ramką `#d7e6f3`, Archivo, ikony Phosphor duotone, flagi w kółkach, mapa Europy.
- OFFICIAL: tytuły w Source Serif 4, cienkie linie, numeracja sekcji 01–09, spis treści, tabele.
- Tokeny: `src/app/globals.css` (`@theme`).
- Ruch: płynne przewijanie (Lenis), tytuły słowo po słowie, liczniki, interaktywna mapa, efekt „spotlight” na kartach, magnetyczne przyciski, pasek postępu, przejścia stron. Wszystko wyłącza się przy `prefers-reduced-motion`.

## Treści

| Plik | Co zawiera | Źródło |
|---|---|---|
| `src/content/services_raw.json` | 24 usługi | rulity.pl/rozwiazania/* |
| `src/content/epr.json` | 27 krajów – rejestracja EPR | rulity.pl/rozwiazania/rejestracja-epr-* |
| `src/content/regulaminy.json` | 30 rynków – regulamin sklepu | rulity.pl/rozwiazania/regulamin-sklepu-* |
| `src/content/articles.json` | 26 publikacji | rulity.pl (wpisy) |
| `src/content/references_raw.json` | 9 referencji + PDF | rulity.pl/referencja/* |
| `src/content/partners.json` | 16 partnerów | rulity.pl/partnerstwa/ |
| `src/lib/packages.ts` | pakiety Start / Core / Pro | rulity.pl/oferta/… |
| `src/lib/pillars-extra.ts` | zakres pomocy i FAQ filarów | rulity.pl/oferta/… |

Teksty strony głównej, hubów, nagłówków i opisów kart są napisane od nowa.
Długie treści (usługi, kraje, artykuły) są przeniesione z rulity.pl i mają **canonical wskazujący oryginał na rulity.pl**, żeby obie domeny nie konkurowały w Google. Po przepisaniu tekstu usuń `canonicalSource` w danej podstronie.

Zmiana terminologii: „autoryzowany przedstawiciel” → „upoważniony przedstawiciel” (zgodnie ze standardem tekstów Rulity).

### Do uzupełnienia (oznaczone w kodzie)

- `src/app/zespol/page.tsx` – 4 osoby przykładowe (lorem ipsum) i stanowisko Wojciecha Norka, zdjęcia zespołu.
- `src/components/page/ContactForm.tsx` – formularz nie wysyła danych (podłączenie do CRM na końcu).
- `src/components/page/LegalPage.tsx` – polityka prywatności i regulamin są kopią z rulity.pl (adres serwisu do zmiany).
- `src/lib/cookies-registry.ts` – usuń narzędzia, które nie zostaną włączone.
- Wersja EN – na końcu projektu.
- Panel CMS – na końcu projektu.

## Cookies i pomiar

Pełny opis: [`docs/TRACKING.md`](docs/TRACKING.md).

## SEO

- Metadane, Open Graph, canonical, dane strukturalne: LegalService, BreadcrumbList, Service, Article, FAQPage, JobPosting.
- `robots.txt` i `noindex` blokują indeksowanie, dopóki `NEXT_PUBLIC_INDEXABLE` ≠ `1`.
- `sitemap.xml` zawiera tylko podstrony z własną treścią.
- `src/content/redirects.json` – mapa adresów rulity.pl → nowe adresy (do przekierowań 301, jeśli kiedyś treść ma się przenieść).
