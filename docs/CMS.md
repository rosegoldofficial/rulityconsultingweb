# Panel treści (CMS) – instrukcja

Panel działa pod adresem **`/admin/`**:

- podgląd: https://rosegoldofficial.github.io/rulityconsultingweb/admin/
- docelowo: https://rulityconsulting.pl/admin/

To [Sveltia CMS](https://sveltiacms.app/) (licencja MIT), następca Decap / Netlify CMS. Panel nie ma własnego serwera ani bazy danych. Zapisuje zmiany bezpośrednio w repozytorium GitHub jako pliki Markdown w katalogu `content/`. Każdy zapis uruchamia publikację strony, a nowa wersja jest online po ok. 2–3 minutach.

## 1. Logowanie

Do panelu wchodzi każdy, kto ma konto GitHub z prawem zapisu do repozytorium `rosegoldofficial/rulityconsultingweb`.

### Sposób A: token dostępu (działa od razu)

1. Na GitHubie wejdź w **Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token**.
2. Ustaw:
   - **Repository access:** Only select repositories → `rosegoldofficial/rulityconsultingweb`,
   - **Permissions → Contents:** Read and write.
   - Pozostałe uprawnienia zostaw bez zmian.
3. Skopiuj token.
4. Otwórz `/admin/`, kliknij **Sign In Using Access Token** i wklej token.

Token przechowuje tylko Twoja przeglądarka. Nie wysyłaj go nikomu i ustaw mu datę wygaśnięcia.

### Sposób B: przycisk „Sign In with GitHub” (OAuth)

Ten sposób wymaga małego serwisu pośredniczącego. Bezpłatna opcja to [sveltia-cms-auth](https://github.com/sveltia/sveltia-cms-auth) na Cloudflare Workers:

1. Utwórz aplikację OAuth na GitHubie (Settings → Developer settings → OAuth Apps).
2. Wdróż worker sveltia-cms-auth z jej Client ID i Client Secret.
3. Dopisz w `public/admin/config.yml`, w sekcji `backend`: `base_url: https://<twój-worker>.workers.dev`.

## 2. Co można edytować

| Kolekcja w panelu | Pliki | Na stronie |
|---|---|---|
| Strony → Strona główna | `content/strony/glowna.{pl,en}.md` | wszystkie teksty strony głównej: hero, liczby, karty problemów, proces, FAQ, zaproszenie |
| Strony → Pakiety – tabela | `content/strony/pakiety-tabela.*.md` | tabela porównania na `/oferta/` |
| Strony → EPR / Regulaminy – tekst | `content/strony/*-wstep.*.md` | tekst pod listą krajów |
| Obszary usług | `content/obszary/` | 3 obszary: opis, „W czym pomagamy”, FAQ |
| Usługi | `content/uslugi/` | 24 usługi (karty, menu, podstrony) |
| EPR – kraje | `content/epr/` | 27 przewodników EPR |
| Regulaminy – kraje | `content/regulaminy/` | 30 przewodników regulaminowych |
| Pakiety | `content/pakiety/` | Start / Core / Pro |
| Wiedza | `content/wiedza/` | publikacje |
| Referencje | `content/referencje/` | rekomendacje klientów i PDF |
| Partnerzy | `content/partnerzy/` | partnerzy z logo |
| Zespół | `content/zespol/` | osoby, zdjęcia, specjalizacje |
| Kariera | `content/kariera/` | oferty pracy |
| Dokumenty prawne | `content/dokumenty/` | polityka prywatności, regulamin |
| Ustawienia firmy | `content/ustawienia/firma.json` | dane rejestrowe, telefony, e-mail, opiekun, social media, Calendly, CRM |

W kodzie zostają tylko przyciski, etykiety i menu (`src/i18n/ui.ts`), strona NIS2 (`src/views/Nis2.tsx`) oraz polityka cookies (`src/views/Legal.tsx` i `src/lib/cookies-registry.ts`).

## 3. Dwa języki

- Każdy wpis ma wersję **PL** i **EN**, zapisane jako osobne pliki, np. `uslugi/konsultacje-prawne.pl.md` i `uslugi/konsultacje-prawne.en.md`.
- W edytorze przełączasz języki u góry. Można też otworzyć oba obok siebie.
- Pola wspólne dla obu języków (ikona, kolejność, zdjęcie, flaga, data) edytujesz tylko w PL. Wersja EN dostaje je automatycznie.
- Adres wpisu (slug) jest wspólny, np. `/uslugi/konsultacje-prawne/` i `/en/services/konsultacje-prawne/`.

## 4. Formatowanie

- **Treść** (pole „Treść”) to Markdown z edytorem wizualnym: nagłówki, listy, pogrubienia, linki, obrazy, tabele.
- **Tytuły na stronie głównej:** `*tekst*` to akcent kursywą w kolorze, a nowa linia w polu tytułu łamie wiersz.
- **Opisy na stronie głównej:** `**tekst**` to pogrubienie.
- **Ikony:** wpisz nazwę z zestawu Rulity, np. `marketplace`, `recykling`, `podpis`, `ochrona-marki`, `termin`. Pełna lista jest w `src/components/icons/data.ts` (48 motywów).
- **Flagi:** nazwa pliku z `public/flags/`, np. `niemcy`, `francja`, `wielka-brytania`.
- **Zdjęcia** trafiają do `public/media/`. Przed wgraniem zmniejsz je do maks. 1600 px szerokości.

## 5. SEO: canonical do rulity.pl

Treści przeniesione z rulity.pl mają pole **„Oryginał na rulity.pl”**. Dopóki jest wypełnione, Google traktuje rulity.pl jako wersję główną, więc obie strony ze sobą nie konkurują.

**Po przepisaniu tekstu na nowy wyczyść to pole.** Wtedy strona na rulityconsulting.pl staje się wersją główną. Nowe artykuły zostawiaj z pustym polem.

## 6. Dobre praktyki

- Zmiany zapisuj świadomie: każdy zapis to commit i publikacja.
- Dłuższe prace możesz robić stopniowo. Wpis zapisany w połowie też trafi na stronę.
- Nie zmieniaj pól oznaczonych „nie zmieniać” (klucze, numery kształtów mapy, adresy obszarów). Od nich zależą linki i mapa.
- Historię zmian i cofanie poprzednich wersji obsługuje GitHub: zakładka *Commits* w repozytorium.
