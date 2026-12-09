# Audyt strony – 9 grudnia 2026

Ponowny audyt całej strony po etapach P0, P1 i P2. Podgląd: GitHub Pages, build z gałęzi `claude/great-shannon-p84knp`.

## Jak sprawdzaliśmy

- **Crawl wszystkich 282 podstron (PL + EN):** tytuły, opisy, H1, canonical, og:image, alt obrazów, linki wewnętrzne, duplikaty, polskie słowa na stronach EN.
- **Przeglądarka (Playwright):**
  - każda podstrona na iPhonie 13, co trzecia na komputerze 1366 px;
  - sprawdzane: błędy JavaScript, błędy w konsoli, nieudane zapytania, poziome przewijanie.
- **Lighthouse:**
  - 10 typów stron, tryb telefonu;
  - realne spowolnienie sieci i procesora (devtools), serwer z kompresją jak na GitHub Pages.
- **Treści i panel:** przegląd wizualny kluczowych stron na telefonie i komputerze, walidacja wszystkich plików treści i konfiguracji panelu CMS.

## Wyniki

| Kontrola | Wynik |
|---|---|
| Zepsute linki wewnętrzne | 0 |
| Błędy JavaScript / konsoli / zapytań | 0 / 0 / 0 |
| Poziome przewijanie na telefonie | 0 stron |
| Strony bez opisu, bez og:image, bez canonical | 0 (poza stroną 404) |
| Zduplikowane tytuły i opisy | 0 (poza stroną 404) |
| Strony z innym niż jeden H1 | 0 |
| Polskie fragmenty na stronach EN | 0 |
| Pliki treści z błędem / bez pary PL-EN | 0 / 0 |

### Lighthouse (telefon)

| Strona | Wydajność | Dostępność | Dobre praktyki | LCP |
|---|---|---|---|---|
| Strona główna | 92 | 100 | 100 | 2,0 s |
| Strona główna EN | 87 | 100 | 100 | 2,0 s |
| Usługa | 94 | 100 | 100 | 1,9 s |
| Obszar | 93 | 100 | 100 | 1,9 s |
| Kraj EPR | 95 | 100 | 100 | 1,9 s |
| Artykuł | 92 | 100 | 100 | 1,9 s |
| Kontakt | 93 | 100 | 100 | 1,9 s |
| O nas | 94 | 100 | 100 | 2,0 s |
| Narzędzie EPR | 93 | 100 | 100 | 1,9 s |
| Klienci | 92 | 100 | 100 | 1,9 s |

**Wynik SEO 69 jest celowy.** Podgląd ma blokadę indeksowania (`noindex` i `robots.txt`). Po włączeniu `NEXT_PUBLIC_INDEXABLE=1` na docelowej domenie wynik wzrośnie do 100.

Wynik EN (87) i strona główna EN nie były mierzone ponownie po ostatnich poprawkach. Ich wyniki pochodzą z pierwszego przebiegu tego audytu.

## Poprawione w tym audycie

1. **Poziome przewijanie na 28 stronach na telefonie:** długie adresy URL w źródłach przewodników nie łamały się do nowej linii.
2. **Kolejność nagłówków w tekstach z rulity.pl** (np. H2 → H4) jest teraz porządkowana automatycznie. Dostępność na stronach usług i krajów wzrosła z 98 do 100.
3. **Lista kamieni milowych na stronie „O nas”** miała błędną strukturę dla czytników ekranu. Dostępność wzrosła z 93 do 100.
4. **Polityka prywatności i regulamin (PL i EN)** nie miały opisu w Google.
5. **Usługa „Ekspansja na rynki zagraniczne”** miała opis skopiowany z „Dokumentacji produktowej”. Napisałem nowy w PL i EN.
6. **47 tytułów było dłuższych niż 70 znaków.** Tytuł w Google skraca się teraz na pierwszym separatorze (np. „GPSR w sklepie internetowym”), a nagłówek na stronie zostaje pełny.
7. **Strona główna na telefonie** miała ok. 29 ekranów. Sekcja „Brzmi znajomo?” jest teraz przewijaną w bok karuzelą.
8. **Pasek CTA na telefonie** jest ukryty na stronie narzędzia EPR, które ma własny przycisk.

## Co zostaje (zależy od decyzji lub materiałów)

| Element | Od czego zależy |
|---|---|
| Zdjęcia zespołu, 4 przykładowe osoby, historia firmy na „O nas” | Materiały od zespołu |
| Liczby w case studies, autorzy publikacji | Dane od zespołu |
| Weryfikacja prawna: twierdzenia na stronie (np. „kancelaria prawna”, SOC 24/7, czasy odpowiedzi) i zasady w narzędziu EPR | Prawnik |
| Polityka prywatności i regulamin dla nowej domeny | Prawnik |
| Hosting docelowy, domena, włączenie indeksowania | Decyzja o hostingu |
| Kontener GTM i dashboard | Decyzja o GTM |
| Osobny formularz w CRM, wersja EN formularza, zdarzenie „wysłano” | Zmiana w CRM Rulity |
| Ogólny link Calendly | Nowy link |
| Wideo, opinie Google, newsletter, WhatsApp, logowanie GitHub do panelu | Materiały, decyzje |
| Przepisanie 120 tekstów z rulity.pl | `docs/SEO-PLAN.md` |

Dodatkowa obserwacja: blokowanie głównego wątku na stronie głównej (TBT) wynosi ok. 400 ms. Główny koszt to biblioteka animacji. Wynik jest dobry, ale gdyby celem było 95+, kolejnym krokiem jest przeniesienie części animacji na czysty CSS.
