# Detale UI – przegląd według list „UI components”, „AI design slop”, „Design terms” i „Design hacks”

10 grudnia 2026. Każdy punkt opisuje stan na stronie i rekomendację. Nakład: S – do 2 h, M – do 1 dnia.

## Wdrożone

- **Squircle (`corner-shape: squircle`) na przyciskach, polach i przełącznikach.** Działa w Chrome i Edge, a inne przeglądarki pokazują zwykłe zaokrąglenie. Uwaga: lista „AI design slop” wymienia squircle jako znak rozpoznawczy, więc stosujemy go tylko na przyciskach, a nie na kartach.

## Status (10 grudnia 2026)

### Wdrożone (szybkie zmiany)

- **Nagłówki:**
  - bez kropek na końcu, także w treściach z panelu – kropka jest usuwana automatycznie;
  - bez numeracji sekcji („01 —”) i bez dekoracyjnych numerów na kartach i zakładkach obszarów (zostały tylko kroki procesu, bo mają znaczenie);
  - akcent kolorem bez kursywy – kursywa została tylko w hero strony głównej i w CTA „Porozmawiajmy”.
- **Etykiety (eyebrows):** zwykła pisownia zamiast wersalików i bez szerokiego rozstrzelenia. Etykieta pakietu bez pigułki.
- **Gradient:** zostaje tylko w hero, nagłówkach podstron, CTA i stopce (liczony w OKLCH). Pozostałe ciemne sekcje mają jednolity granat.
- **Typografia i liczby:**
  - ramki kart półprzezroczyste (alpha borders);
  - `tabular-nums` na liczbach i datach;
  - `text-wrap: balance/pretty` (bez pojedynczych słów w ostatniej linii).
- **Telefon:**
  - safe area na iPhonie dla paska CTA, banera i okna cookies oraz menu;
  - `dvh` i `viewport-fit=cover`;
  - większe pola kliknięcia (stopka, okruszki, „Pokaż dostawców” w cookies).
- **Detale wizualne:**
  - multiply na logotypach klientów (białe tła znikają);
  - wygaszone krawędzie karuzeli „Brzmi znajomo?” i matrycy EPR na telefonie;
  - jednolita grubość kreski strzałek i znaczników ✓/✕;
  - zamiana etykiety z rozmyciem („Kopiuj link” → „✓ Skopiowano”, tryb czytania).
- **Hero:** bez karty z cytatem i bez siatki linii.
- **Mega menu:** rozwija się od pozycji wskazanej w menu (origin-aware).

### Wdrożone (druga runda, punkty 4–11)

- **Tokeny przezroczystości:** jedna skala 5 / 10 / 15 / 25 / 40 / 60 / 80 zamiast ok. 45 wartości.
- **Concentric radius:** mniejsze zaokrąglenia elementów wewnątrz kart (kalkulator, pakiety, karty w hero).
- **Optyczne wyśrodkowanie:** strzałki → i ↗ lekko przesunięte, żeby w okrągłych przyciskach wyglądały na wyśrodkowane.
- **Hamburger ↔ ✕:** obrót z krótkim rozmyciem.
- **Ujemny kerning:** tylko w dużych nagłówkach.
- **Toast:** komunikat „Link skopiowany do schowka” i „Zapisano ustawienia cookies”.
- **Ustawienia cookies na telefonie:** wysuwany panel (bottom sheet) z uchwytem, zamykany przeciągnięciem w dół.
- **Szkielet formularza CRM:** kształt pól zamiast paska ładowania.
- **Poprawka kursywy:** pochylone słowa w tytule hero nie są już ucinane na końcu.

### Wdrożone (trzecia runda, punkty 1–3 na całej stronie)

- **Etykiety nad nagłówkami sekcji usunięte**; w hero podstron etykieta znika, gdy powtarza okruszek.
- **Leady skrócone do jednego zdania** (PL i EN, 46 miejsc).
- **Karty list bez ramek:** tło papieru na białych sekcjach, białe na papierowych, cień po najechaniu.

### Poprawki po przeglądzie (10 grudnia 2026)

- **Squircle tylko tam, gdzie pasuje:** okrągłe przyciski-ikony (do góry, EN, strzałki) i wszystko w pigułce nagłówka znów są okrągłe.
- **Pigułka nagłówka po przewinięciu** mniej przezroczysta (90%), treść pod spodem już nie prześwituje.
- **Mapy:** wygaszone krawędzie (Rosja, północ) na wszystkich mapach, nie tylko w hero.
- **Etykiety bez wersalików** (stopka, karta kraju, kalendarz, tabele, hero) – zgodnie z zasadą z punktu 1.
- **Licznik dni** w sekcji „Następny termin”: „dni” na linii bazowej liczby.
- **Odstęp** między banerem narzędzia EPR a sekcją procesu.
- **Polska typografia:** jednoliterowe spójniki (a, i, o, u, w, z) nie zostają na końcu linii – nagłówki, teksty i treści z panelu.
- **Pozostałości WordPressa** („/wp:paragraph” itp.) usunięte z 8 plików treści (rejestracja znaku, nieuczciwa konkurencja, regulamin sklepu, polityka prywatności – PL i EN); pogrubione śródtytuły zamienione na nagłówki.
- **Niewyrenderowane pogrubienia** (`**`) w 4 plikach poprawione; audyt automatyczny sprawdza teraz takie śmieci w tekście każdej strony.

### Później

- Przejście zdjęcia z karty artykułu w nagłówek artykułu (shared element transition) – M.
- „Pokaż więcej” w Wiedzy przy > 30 publikacjach – S.

## 1. Sygnały „AI design slop” – co mamy i co zrobić

| # | Sygnał | Stan na stronie | Rekomendacja | Nakład |
|---|---|---|---|---|
| 20 | **Kropki w tytułach** | Prawie każdy H1 i nagłówek sekcji kończy się kropką („…otwiera rynki.”, „…znają e-commerce.”) – ok. 30 tytułów PL i EN | **Usunąć kropki** we wszystkich nagłówkach (zostawić w zdaniach w treści) | S |
| 12 | **Numeracja sekcji** | „01 —”, „02 —” przy 22 nagłówkach sekcji | **Usunąć** – nie niesie informacji | S |
| 13, 18 | **Eyebrows / ALL CAPS** | Etykieta wersalikami nad prawie każdym nagłówkiem (ok. 140 miejsc) | **Zostawić tylko tam, gdzie mówi coś nowego** (np. „Narzędzie · 1 minuta”). Usunąć tam, gdzie powtarza nagłówek („Usługi” nad „Wszystkie usługi…”). Zamiast wersalików – zwykła pisownia | M |
| 2 | **Nadmiar kursywy** | Akcent kursywą w kolorze w ok. 50 nagłówkach | **Kursywa tylko w H1 hero i w 2–3 kluczowych sekcjach strony głównej.** W pozostałych nagłówkach – bez akcentu | S |
| 1 | **Tagi i pigułki** | Pigułki przy etykietach sekcji, przy kartach usług, plakietki, chipsy | Usunąć „pigułkowe” tło przy etykietach sekcji. Zostawić pigułki tylko jako **filtry** (chips) i **statusy** (badges) | S |
| 19 | **Tła gradientowe** | Gradient granatowy w 32 miejscach + animowany mesh w hero | Zostawić gradient w hero, CTA i stopce. **Pozostałe ciemne sekcje → jednolity granat** (OFFICIAL). Gradienty liczyć w OKLCH (patrz niżej) | S |
| 8 | **Kontenery z ramkami** | Prawie każda karta ma ramkę `border-ice` | Karty na białym tle: **ramka alfa** (patrz „Alpha borders”) albo sam cień. Listy (usługi w obszarze, FAQ) – bez ramek, tylko odstęp | M |
| 7 | **Odcienie i przezroczystości** | ~50 różnych wariantów `/10`, `/40`, `/75` kolorów | **Zamknąć w 6–8 tokenach** (tekst główny, drugorzędny, linia, linia na ciemnym, tło karty…) | M |
| 5 | **Przeładowany UI** | Hero: mapa + 3 pływające karty + mesh + ziarno + siatka + sygnet | **Usunąć 1 pływającą kartę** (cytat – jest niżej w rekomendacjach) i siatkę linii w hero | S |
| 6 | **Nadmiar separatorów** | Linie w zakładkach obszarów, liście „Zwykle / Z Rulity”, kalendarzu, stopce | Zostawić w tabelach i zakładkach, usunąć w listach kart | S |
| 10 | **Rozwlekły tekst** | Leady sekcji często 2–3 zdania, część powtarza nagłówek | **Skrócić leady do 1 zdania** (do akceptacji redakcji) | M |
| 4 | **Ujemny kerning** | `tracking-[-0.02em]` na nagłówkach sans | Zostawić tylko przy dużych rozmiarach (≥ 32 px) | S |
| 3, 14, 15, 17 | Instrument Serif, dithering, ASCII, mono | Nie używamy (szeryf to Source Serif 4 z brandbooka). Ziarno jest bardzo subtelne | Bez zmian | – |

## 2. Terminy projektowe – co poprawić

| Termin | Stan | Rekomendacja | Nakład |
|---|---|---|---|
| **Tabular numbers** | Liczniki KPI, odliczanie dni, kalkulator i daty „skaczą” szerokością cyfr | `font-variant-numeric: tabular-nums` na licznikach, datach, tabelach | S |
| **Safe area** | Dolny pasek „Zadzwoń / Umów” i baner cookies na iPhonie mogą wchodzić pod pasek gestów | `padding-bottom: env(safe-area-inset-bottom)` + `viewport-fit=cover` | S |
| **Dynamic viewport** | Pełnoekranowe menu na telefonie używa `inset-0` – OK, ale wysokości `100vh` w intro skaczą przy pasku adresu | `100dvh` w intro i menu | S |
| **Touch target** | Linki w stopce, okruszki i „Pokaż dostawców i pliki” w cookies mają < 44 px wysokości | Minimum 44 × 44 px (większy padding obszaru kliknięcia) | S |
| **Widow** | Pojedyncze słowo w ostatniej linii nagłówków i leadów (np. „sprzedaży.”) | `text-wrap: balance` na wszystkich nagłówkach, `pretty` na akapitach | S |
| **Origin-aware animation** | Mega menu wjeżdża z góry całej szerokości, niezależnie od pozycji przycisku | Animacja `transform-origin` od klikniętej pozycji menu | S |
| **Shared element transition** | Przejście karta artykułu → artykuł to zwykła kurtyna | **Zdjęcie z karty „przepływa” do nagłówka artykułu** (View Transitions z nazwą elementu) | M |
| **Interruptible animation** | Animacje CSS są przerywalne – OK | Bez zmian | – |
| **Line length** | Artykuły max 760 px (~75 znaków) – OK; leady w hero do ~90 znaków | Leady max ~65 znaków | S |
| **Optical centre** | Strzałki w okrągłych przyciskach są geometrycznie na środku, optycznie lekko w lewo | Przesunąć ikonę strzałki o 1 px | S |
| Layout shift, Stagger, Progressive disclosure, Affordance | CLS = 0, stagger, FAQ-akordeony – OK | Bez zmian | – |

## 3. Design hacks – do zastosowania

| Hack | Gdzie | Nakład |
|---|---|---|
| **Concentric radius** | Elementy wewnątrz kart (ikona w karcie, przycisk w ciemnym panelu) mają ten sam promień co karta. Zasada: promień wewnętrzny = zewnętrzny − odstęp (np. karta 28 px, padding 20 px → środek 8 px) | M |
| **Alpha borders** | Ramki kart jako `rgb(26 60 88 / 0.08)` zamiast stałego `#d7e6f3` – lepiej wyglądają na jasnym i szarym tle | S |
| **OKLCH palettes / gradients** | Gradient granatowy i poświaty liczyć w OKLCH (`linear-gradient(in oklch, …)`) – bez „szarego środka” przejścia | S |
| **Matched icon weight** | Ikony Phosphor (duotone, 16 px kreski) obok własnych strzałek i ✓/✕ o innej grubości | Wyrównać grubość kreski strzałek i znaczników do ikon | S |
| **Masked edges** | Przesuwana karuzela „Brzmi znajomo?” na telefonie i tabela matrycy ucinają się na krawędzi | Wygaszenie krawędzi (mask-image), jak w pasku logotypów | S |
| **Blurred icon swaps** | Zmiana hamburger → ✕, „Kopiuj link” → „Skopiowano”, przełączniki | Krótkie przejście z rozmyciem przy zamianie ikony | S |
| **Multiply blending** | 4 logotypy klientów (MAX4, Mr Cleaner, Zakazany Długopis, Toys4Boys) mają białe tło – na szarym tle widać „białe prostokąty” | `mix-blend-mode: multiply` na logotypach | S |
| Dark mode depth | Nie mamy trybu ciemnego | – | – |

## 4. Komponenty UI – czego używamy i co dodać

| Komponent | Mamy | Uwagi |
|---|---|---|
| Mega menu, hamburger, drawer (menu mobilne), accordion (FAQ), carousel (rekomendacje), stepper (narzędzie EPR), segmented control i range slider (kalkulator), toggle switch (cookies), chips (kategorie), breadcrumbs, badges, tooltip (mapa), empty state (wyszukiwarka), modal (ustawienia cookies) | ✓ | – |
| **Bottom sheet** | Ustawienia cookies na telefonie wychodzą od dołu, ale bez uchwytu | Dodać uchwyt i zamykanie gestem w dół (S) |
| **Toast notification** | „Skopiowano” zmienia tylko tekst przycisku | Toast przy kopiowaniu linku i zapisie zgód cookies (S) |
| **Skeleton screen** | Formularz CRM ładuje się z pustym polem i paskiem | Szkielet formularza (szare pola) zamiast paska (S) |
| **Pagination** | 25 publikacji na jednej stronie | Przy > 30 – „Pokaż więcej” (S, później) |
| Popover | – | Niepotrzebny |

## Proponowana kolejność

1. **Szybkie (jeden przebieg, ok. 1 dzień):**
   - bez kropek, numeracji i nadmiaru kursywy;
   - etykiety bez wersalików i pigułek;
   - tabular-nums, safe area, dvh, touch targets, text-wrap;
   - multiply na logotypach, alpha borders, OKLCH, wygaszone krawędzie karuzeli;
   - ikony o jednej grubości, przejścia z rozmyciem przy zamianie ikon.
2. **Średnie:** tokeny przezroczystości, concentric radius, odchudzenie hero, toast, bottom sheet, szkielet formularza.
3. **Redakcyjne:** skrócenie leadów (do akceptacji), ograniczenie ramek kart.
4. **Na koniec:** przejście karta → artykuł (shared element transition).
