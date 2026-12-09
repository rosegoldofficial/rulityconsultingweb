# Cookies, zgody i pomiar – rulityconsulting.pl

Dokument dla marketingu i osoby, która będzie konfigurować Google Tag Manager.

## 1. Jak to działa w skrócie

1. Na samym początku `<head>` ładuje się skrypt, który ustawia **Google Consent Mode v2** na „brak zgody” dla wszystkiego poza bezpieczeństwem (`src/components/consent/headScript.ts`).
2. Użytkownik widzi baner z trzema równorzędnymi przyciskami: **Odrzuć opcjonalne**, **Akceptuj wszystkie**, **Dostosuj ustawienia** (`src/components/consent/CookieBanner.tsx`).
3. Decyzja trafia do cookie `rulity_consent` (12 miesięcy) i do `localStorage`. Zapisujemy anonimowy identyfikator zgody, datę i źródło decyzji (rozliczalność RODO).
4. Po zgodzie wysyłamy `gtag('consent','update', …)` i ładujemy skrypty dostawców (`src/components/consent/loaders.ts`). Po wycofaniu zgody usuwamy cookies analityczne i marketingowe z naszej domeny.
5. Wszystkie zdarzenia trafiają do `window.dataLayer` (`src/lib/tracking.ts`). Automatyczny pomiar zachowań robi `src/components/consent/Tracker.tsx`.
6. Ustawienia można otworzyć ponownie linkiem „Ustawienia cookies” w stopce i na stronie `/polityka-cookies/`.

## 2. Kategorie zgód i Consent Mode v2

| Kategoria w banerze | Sygnały Google | Przykładowe narzędzia |
|---|---|---|
| Niezbędne (zawsze) | `security_storage` | `rulity_consent` |
| Funkcjonalne | `functionality_storage`, `personalization_storage` | Calendly, Google Maps, YouTube |
| Analityczne | `analytics_storage` | GA4, Microsoft Clarity, Hotjar, atrybucja UTM |
| Marketingowe | `ad_storage`, `ad_user_data`, `ad_personalization` | Google Ads, Meta Pixel, LinkedIn Insight, TikTok, Microsoft UET |

Dodatkowo ustawiamy `ads_data_redaction: true` i `url_passthrough: true`.

## 3. Włączanie narzędzi

Narzędzie działa dopiero po podaniu ID w zmiennej środowiskowej. Na GitHub Pages: **Settings → Secrets and variables → Actions → Variables** (nazwy jak w `.env.example`).

**Zalecane:** podaj tylko `NEXT_PUBLIC_GTM_ID` i skonfiguruj tagi w GTM z wbudowanymi regułami zgody. Wtedy strona ładuje wyłącznie GTM (po zgodzie w trybie `basic`, od razu w trybie `advanced`).

Bez GTM strona sama załaduje: GA4, Clarity, Hotjar (analityka) oraz Meta, LinkedIn, TikTok, Microsoft UET (marketing) – każde po zgodzie w odpowiedniej kategorii.

| Zmienna | Narzędzie |
|---|---|
| `NEXT_PUBLIC_GTM_ID` | Google Tag Manager (GTM-XXXXXXX) |
| `NEXT_PUBLIC_GA4_ID` | Google Analytics 4 (G-XXXXXXX) |
| `NEXT_PUBLIC_GOOGLE_ADS_ID` | Google Ads (AW-XXXXXXX) |
| `NEXT_PUBLIC_META_PIXEL_ID` | Meta Pixel |
| `NEXT_PUBLIC_LINKEDIN_PARTNER_ID` / `_CONVERSION_ID` | LinkedIn Insight Tag / konwersja „lead” |
| `NEXT_PUBLIC_CLARITY_ID` | Microsoft Clarity |
| `NEXT_PUBLIC_TIKTOK_PIXEL_ID` | TikTok Pixel |
| `NEXT_PUBLIC_MS_UET_ID` | Microsoft Advertising UET |
| `NEXT_PUBLIC_HOTJAR_ID` | Hotjar |
| `NEXT_PUBLIC_CONSENT_MODE` | `basic` (domyślnie) / `advanced` |
| `NEXT_PUBLIC_TRACKING_DEBUG` | `1` – zdarzenia w konsoli przeglądarki |

> Przed startem usuń z `src/lib/cookies-registry.ts` narzędzia, których firma nie uruchomi – polityka cookies generuje się z tego pliku.

### Kontener GTM z rulity.pl

Na rulity.pl działa kontener **GTM-PG2G83NN**. Można go użyć także tutaj (`NEXT_PUBLIC_GTM_ID=GTM-PG2G83NN`) – wtedy oba serwisy raportują do tych samych narzędzi i trzeba rozróżniać je po nazwie hosta. Zalecam osobny kontener dla rulityconsulting.pl albo przynajmniej osobny strumień danych GA4. Do decyzji.

## 4. Zdarzenia w dataLayer

Każde zdarzenie ma też `page_path` i `page_title`.

| Zdarzenie | Kiedy | Parametry |
|---|---|---|
| `consent_banner_shown` | baner pokazany po raz pierwszy | – |
| `consent_settings_opened` | otwarcie ustawień | – |
| `consent_update` | decyzja użytkownika | `consent_id`, `consent_source`, `consent_preferences`, `consent_analytics`, `consent_marketing` |
| `consent_restored` | powrót użytkownika z zapisaną zgodą | jak wyżej (bez id) |
| `page_view` | każda zmiana adresu | `page_location`, `page_referrer`, `page_type` (home, service, epr_country, terms_country, article, …) |
| `cta_click` | klik w element z `data-track` | `cta_name`, `cta_text`, `cta_location` (sekcja) |
| `contact_click` | klik w telefon / e-mail | `contact_method` (phone/email), `contact_value`, `cta_location` |
| `schedule_click` | klik w link do Calendly | `link_url`, `cta_location` |
| `outbound_click` | link do innej domeny | `link_url`, `link_domain`, `link_text` |
| `file_download` | PDF, DOCX, XLSX, ZIP, PPTX | `file_name`, `file_extension`, `link_url` |
| `nav_click` | link w nagłówku lub stopce | `link_url`, `link_text`, `nav_area` |
| `scroll_depth` | 25/50/75/90/100% | `percent_scrolled` |
| `engaged_time` | 15/30/60/120/300 s aktywnego czasu | `engaged_seconds` |
| `section_view` | sekcja `data-section` widoczna ≥ 1 s | `section_name` |
| `faq_open` | rozwinięcie pytania FAQ / oferty pracy | `faq_question` |
| `map_country_click` | klik w kraj na mapie | `country` |
| `form_start` | pierwsze kliknięcie w formularz | `form_name` |
| `form_submit_attempt` | wysłanie formularza (na razie bez wysyłki) | `form_name`, `form_topics` |
| `text_copy` | skopiowanie tekstu | `copied_text` (80 znaków), `copied_length` |
| `rage_click` | 3 szybkie kliknięcia w to samo miejsce | `element` |
| `tab_visibility` | powrót do karty po > 30 s | `away_seconds` |
| `attribution_captured` | wejście z UTM / gclid / fbclid / msclkid / li_fat_id / ttclid | parametry UTM, `landing_page`, `referrer` |
| `web_vitals` | LCP, CLS, INP, FCP, TTFB | `metric_name`, `metric_value`, `metric_rating`, `metric_id` |
| `js_error` | błąd JavaScript | `error_message`, `error_source`, `error_line` |

Nazwy `cta_name` (atrybut `data-track`) w kodzie: `header_cta`, `header_phone`, `hero_consultation`, `hero_map`, `process_cta`, `packages_compare`, `package_start/core/pro`, `testimonials_all`, `finance_cta`, `knowledge_all`, `final_cta_consultation`, `final_cta_phone`, `aside_cta`, `pillar_service`, `pillar_*_cta`, `reference_pdf`, `job_apply`, `contact_calendly`, `footer_cta`, `footer_phone`, `footer_email`, `open_cookie_settings`.

### Mapowanie na piksele reklamowe (tryb bez GTM)

| Nasze zdarzenie | Meta | TikTok | LinkedIn |
|---|---|---|---|
| `generate_lead` (po podłączeniu formularza) | Lead | SubmitForm | konwersja |
| `contact_click` | Contact | Contact | – |
| `schedule_click` | Schedule | Contact | – |

## 5. Atrybucja

Po zgodzie analitycznej zapisujemy w `localStorage` pierwsze (`rulity_first_touch`) i ostatnie (`rulity_last_touch`) źródło wejścia. Funkcja `getAttribution()` w `src/lib/tracking.ts` jest gotowa do dołączenia danych do formularza jako ukryte pola, gdy formularz zostanie podłączony do CRM.

## 6. Konfiguracja GTM – lista kontrolna

1. W GTM włącz **Ustawienia zgody** (Admin → Ustawienia kontenera → Włącz omówienie zgody).
2. Tag **Google tag (GA4)** – wymaga `analytics_storage`. Wyłącz automatyczny `page_view`, użyj zdarzenia `page_view` z dataLayer.
3. Dla każdego zdarzenia z tabeli utwórz regułę „Zdarzenie niestandardowe” i tag GA4 Event z parametrami (zmienne warstwy danych).
4. Konwersje: `contact_click`, `schedule_click`, `form_submit_attempt` (docelowo `generate_lead`) jako kluczowe zdarzenia w GA4 i konwersje w Google Ads.
5. Piksele Meta / LinkedIn / TikTok – wymagają zgody `ad_storage` (dodatkowa kontrola zgody w ustawieniach tagu).
6. Sprawdź w trybie podglądu GTM: przed zgodą żaden tag marketingowy nie może się uruchomić.
