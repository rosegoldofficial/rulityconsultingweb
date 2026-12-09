// Rejestr plików cookies i podobnych technologii.
// Lista obejmuje narzędzia PRZYGOTOWANE w kodzie. Narzędzie zaczyna działać dopiero
// po podaniu jego ID w zmiennych środowiskowych (patrz docs/TRACKING.md).
// Przed publikacją usuń z listy narzędzia, których firma nie włączy.
import type { ConsentCategory } from './consent';

export type CookieEntry = {
  name: string;
  provider: string;
  category: ConsentCategory;
  purpose: { pl: string; en: string };
  duration: { pl: string; en: string };
  type: 'cookie' | 'localStorage' | 'pixel';
  /** Kraj przetwarzania poza EOG, jeśli dotyczy. */
  transfer?: string;
};

export const COOKIE_REGISTRY: CookieEntry[] = [
  // ---------- niezbędne ----------
  { name: 'rulity_consent', provider: 'Rulity Consulting', category: 'necessary', purpose: { pl: 'Zapamiętuje Twoje decyzje dotyczące cookies (kategorie, data, identyfikator zgody).', en: 'Remembers your cookie choices (categories, date, consent ID).' }, duration: { pl: '12 miesięcy', en: '12 months' }, type: 'cookie' },
  { name: 'rulity_consent', provider: 'Rulity Consulting', category: 'necessary', purpose: { pl: 'Kopia decyzji o cookies w pamięci przeglądarki.', en: 'Copy of your cookie choices in browser storage.' }, duration: { pl: 'do usunięcia', en: 'until deleted' }, type: 'localStorage' },

  // ---------- funkcjonalne ----------
  { name: '__cf_bm, _cfuvid', provider: 'Calendly (Cloudflare)', category: 'preferences', purpose: { pl: 'Działanie osadzonego kalendarza rezerwacji konsultacji.', en: 'Runs the embedded consultation booking calendar.' }, duration: { pl: '30 min / sesja', en: '30 min / session' }, type: 'cookie', transfer: 'USA (DPF)' },
  { name: 'NID, AEC', provider: 'Google Maps', category: 'preferences', purpose: { pl: 'Wyświetlanie osadzonej mapy dojazdu.', en: 'Displays the embedded directions map.' }, duration: { pl: '6 miesięcy', en: '6 months' }, type: 'cookie', transfer: 'USA (DPF)' },
  { name: 'VISITOR_INFO1_LIVE, YSC', provider: 'YouTube', category: 'preferences', purpose: { pl: 'Odtwarzanie osadzonych materiałów wideo (webinary).', en: 'Plays embedded videos (webinars).' }, duration: { pl: '6 miesięcy / sesja', en: '6 months / session' }, type: 'cookie', transfer: 'USA (DPF)' },

  // ---------- analityczne ----------
  { name: '_ga', provider: 'Google Analytics 4', category: 'analytics', purpose: { pl: 'Rozróżnia użytkowników na potrzeby statystyk.', en: 'Distinguishes users for statistics.' }, duration: { pl: '2 lata', en: '2 years' }, type: 'cookie', transfer: 'USA (DPF)' },
  { name: '_ga_<ID>', provider: 'Google Analytics 4', category: 'analytics', purpose: { pl: 'Przechowuje stan sesji.', en: 'Stores session state.' }, duration: { pl: '2 lata', en: '2 years' }, type: 'cookie', transfer: 'USA (DPF)' },
  { name: '_clck, _clsk, CLID, ANONCHK, MR, MUID, SM', provider: 'Microsoft Clarity', category: 'analytics', purpose: { pl: 'Mapy kliknięć i anonimowe nagrania sesji, które pokazują, gdzie strona jest niezrozumiała.', en: 'Click maps and anonymous session recordings that show where the website is unclear.' }, duration: { pl: '1 dzień – 1 rok', en: '1 day – 1 year' }, type: 'cookie', transfer: 'USA (DPF)' },
  { name: '_hjSessionUser_*, _hjSession_*', provider: 'Hotjar', category: 'analytics', purpose: { pl: 'Mapy cieplne i ankiety na stronie (opcjonalnie, zamiast Clarity).', en: 'Heatmaps and on-site surveys (optional, instead of Clarity).' }, duration: { pl: '30 min – 1 rok', en: '30 min – 1 year' }, type: 'cookie' },
  { name: 'rulity_first_touch, rulity_last_touch', provider: 'Rulity Consulting', category: 'analytics', purpose: { pl: 'Źródło pierwszej i ostatniej wizyty (parametry UTM, gclid, fbclid) – do oceny, które kanały przynoszą zapytania.', en: 'Source of your first and last visit (UTM, gclid, fbclid) – to see which channels bring enquiries.' }, duration: { pl: 'do usunięcia', en: 'until deleted' }, type: 'localStorage' },

  // ---------- marketingowe ----------
  { name: '_gcl_au, _gcl_aw, _gcl_gb', provider: 'Google Ads', category: 'marketing', purpose: { pl: 'Pomiar konwersji z kampanii Google Ads.', en: 'Conversion measurement for Google Ads campaigns.' }, duration: { pl: '90 dni', en: '90 days' }, type: 'cookie', transfer: 'USA (DPF)' },
  { name: 'IDE, test_cookie', provider: 'Google (DoubleClick)', category: 'marketing', purpose: { pl: 'Remarketing i ograniczanie liczby wyświetleń reklam.', en: 'Remarketing and ad frequency capping.' }, duration: { pl: '13 miesięcy', en: '13 months' }, type: 'cookie', transfer: 'USA (DPF)' },
  { name: '_fbp, _fbc, fr', provider: 'Meta (Facebook, Instagram)', category: 'marketing', purpose: { pl: 'Pomiar skuteczności reklam i remarketing w Meta Ads.', en: 'Ad measurement and remarketing in Meta Ads.' }, duration: { pl: '90 dni', en: '90 days' }, type: 'cookie', transfer: 'USA (DPF)' },
  { name: 'li_sugr, bcookie, lidc, UserMatchHistory, AnalyticsSyncHistory, li_fat_id', provider: 'LinkedIn Insight Tag', category: 'marketing', purpose: { pl: 'Pomiar konwersji i dopasowanie reklam B2B w LinkedIn.', en: 'Conversion measurement and B2B ad targeting on LinkedIn.' }, duration: { pl: '1 dzień – 1 rok', en: '1 day – 1 year' }, type: 'cookie', transfer: 'USA (DPF)' },
  { name: '_ttp, _tt_enable_cookie', provider: 'TikTok Pixel', category: 'marketing', purpose: { pl: 'Pomiar skuteczności reklam w TikTok Ads.', en: 'Ad measurement in TikTok Ads.' }, duration: { pl: '13 miesięcy', en: '13 months' }, type: 'cookie', transfer: 'USA, Singapore' },
  { name: '_uetsid, _uetvid', provider: 'Microsoft Advertising (UET)', category: 'marketing', purpose: { pl: 'Pomiar konwersji z reklam w wyszukiwarce Bing.', en: 'Conversion measurement for Bing search ads.' }, duration: { pl: '1 dzień / 13 miesięcy', en: '1 day / 13 months' }, type: 'cookie', transfer: 'USA (DPF)' },
];
