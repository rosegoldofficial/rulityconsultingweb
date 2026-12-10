# Audyt strony – 10 grudnia 2026, wieczór (po zmianach etykiet, leadów i kart)

## Zakres

- Crawl 298 podstron PL i EN (SEO, linki, duplikaty), hreflang, OG, JSON-LD, kotwice, sitemap.
- **Nowe:** wyszukiwanie w tekście każdej strony śmieci z importu (znaczniki WordPressa, `**`, `&nbsp;`, `undefined`, `NaN`).
- **Nowe:** pomiar wewnętrznego marginesu wszystkich kafelków reagujących na najechanie (24 typy stron, komputer i telefon).
- Przeglądarka: wszystkie 298 podstron na telefonie i co trzecia na komputerze.
- Lighthouse: 18 typów stron, telefon i komputer; strony odstające zmierzone ponownie.
- Przegląd wizualny zrzutów całych stron (komputer i telefon).

## Wyniki

| Kontrola | Wynik |
|---|---|
| Zepsute linki, błędy JS, nieudane zapytania, poziome przewijanie | 0 |
| Braki SEO, duplikaty, H1, hreflang, OG, JSON-LD, sitemap | 0 (poza stroną 404) |
| Śmieci z importu w tekście strony | 0 (było: 8 stron ze znacznikami WordPressa, 4 z `**`) |
| Kafelki z tekstem przy krawędzi | 0 (było: „Brzmi znajomo?”, logotypy klientów) |

| Lighthouse | Wydajność | Dostępność | Dobre praktyki | LCP |
|---|---|---|---|---|
| Komputer (18 stron) | 99–100 | 100 | 100 | 0,2 s |
| Telefon (18 stron) | 86–95 | 100 | 100 | 2,0–2,2 s |

- Strona główna (74) i „O nas” (73) wypadły w pierwszym przebiegu słabo; ponowny pomiar: 91 i 88–91. To był chwilowy spadek mocy maszyny testowej, nie problem strony.
- Na telefonie ok. 70% czasu LCP to wyrenderowanie tekstu w hero po animacji wejścia; dalsze przyspieszenie wymagałoby rezygnacji z tej animacji.
- CLS 0 wszędzie. SEO 69 = celowa blokada indeksowania na podglądzie.

## Poprawione w tym audycie

1. **Okruszki na telefonie:** przy zawijaniu nowa linia zaczynała się od „/”. Separator stoi teraz za elementem.
2. **Tabela „Zakres usług według pakietów” na telefonie:** podpowiedź „Przesuń tabelę w bok”, węższa tabela, nazwy grup przyklejone do lewej przy przewijaniu.
3. **Kafelki logotypów klientów:** wyższe, podpis po najechaniu z marginesem.
4. **Kafelki „Brzmi znajomo?”:** wewnętrzny margines i tło po najechaniu.
5. Wcześniej tego dnia: pozostałości WordPressa, `**`, squircle w kołach i nagłówku, sieroty typograficzne, wersaliki, mapy – opis w `docs/DETALE.md`.

---

# Wcześniejszy audyt – 10 grudnia 2026 (po wdrożeniu propozycji)

Pełny audyt po dodaniu branż, kalendarza przepisów, karty kraju, matrycy EPR, kalkulatora, bento i nowego menu. Poprzedni audyt (9 grudnia) jest w historii repozytorium.

## Zakres

- **Crawl 298 podstron PL i EN:**
  - tytuły, opisy, H1, canonical, og:image, alt obrazów;
  - linki wewnętrzne, duplikaty, polskie słowa na stronach EN.
- **Testy dodatkowe:**
  - wzajemność hreflang PL↔EN;
  - istnienie wszystkich obrazków OG i obrazków (także `srcset`);
  - poprawność danych strukturalnych JSON-LD;
  - kotwice w spisach treści;
  - zgodność `sitemap.xml` z istniejącymi stronami;
  - polskie znaki w tekstach stron EN.
- **Przeglądarka:**
  - wszystkie 298 podstron na iPhonie 13 i co trzecia na komputerze;
  - błędy JS, konsola, nieudane zapytania, poziome przewijanie.
- **Lighthouse:** 18 typów stron, telefon (realne spowolnienie) i komputer.
- **Przegląd wizualny:**
  - nowe sekcje na telefonie;
  - nagłówek przy szerokościach 1024, 1180 i 1280 px.

## Wyniki

| Kontrola | Wynik |
|---|---|
| Zepsute linki, błędy JS, nieudane zapytania, poziome przewijanie | 0 |
| Strony bez opisu, og:image, canonical; duplikaty tytułów i opisów | 0 (poza stroną 404) |
| Strony z innym niż jeden H1 | 0 |
| hreflang bez strony lub niewzajemny | 0 |
| Brakujące obrazki OG / obrazki w treści | 0 / 0 |
| Błędny JSON-LD | 0 |
| Polskie fragmenty na stronach EN | 0 |
| Adresy w `sitemap.xml` bez strony | 0 (62 adresy) |
| Nagłówek 1024–1280 px | mieści się, bez łamania |

### Lighthouse

| | Wydajność | Dostępność | Dobre praktyki | LCP |
|---|---|---|---|---|
| Komputer (18 stron) | 99–100 | 100 | 100 | 0,1–0,2 s |
| Telefon (18 stron) | 87–94 | 100 | 100 | 2,0–2,2 s |

Uwagi do wyników na telefonie:
- Maszyna testowa była w tym audycie wolniejsza niż w poprzednim (wskaźnik procesora Lighthouse 1600–1900 zamiast ok. 2400). Ta sama strona dostawała przez to 3–4 punkty mniej, a powtórne pomiary różnią się o kilka punktów.
- CLS (przesunięcia układu) wynosi 0 na wszystkich stronach.
- SEO 69 wynika z celowej blokady indeksowania na podglądzie.

## Poprawione w tym audycie

1. **5 kotwic w spisach treści artykułów EN** nie trafiało w nagłówki. Tytuły z apostrofem lub „&” były inaczej zamieniane na identyfikator w spisie i w nagłówku.
2. **Karta kraju EPR miała błędną strukturę listy definicji** (dostępność 93 → 100 na stronach krajów).
3. **Bento „Rulity w liczbach” na telefonie** jest teraz w 2 kolumnach (wcześniej każdy kafel w osobnym rzędzie).
4. **Kalkulator pakietu na telefonie** ma mniejsze etykiety przycisków, bez łamania tekstu.
5. **Matryca EPR** renderuje się dopiero przy przewinięciu (lżejszy start strony EPR na telefonie).

## Bez zmian – czeka na decyzje lub materiały

Lista elementów do sprawdzenia przez prawników jest w README, w sekcji „Do weryfikacji przez prawników”. Materiały do dostarczenia i decyzje do podjęcia są w README, w sekcjach „Decyzje do podjęcia” i „Do zrobienia”.
