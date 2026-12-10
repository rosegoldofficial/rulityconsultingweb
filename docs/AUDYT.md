# Audyt strony – 10 grudnia 2026 (po wdrożeniu propozycji)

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
