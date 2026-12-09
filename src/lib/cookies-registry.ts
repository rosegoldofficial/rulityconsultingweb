// Rejestr plików cookies i podobnych technologii.
// Lista obejmuje narzędzia PRZYGOTOWANE w kodzie. Narzędzie zaczyna działać dopiero
// po podaniu jego ID w zmiennych środowiskowych (patrz docs/TRACKING.md).
// Przed publikacją usuń z listy narzędzia, których firma nie włączy.
import type { ConsentCategory } from './consent';

export type CookieEntry = {
  name: string;
  provider: string;
  category: ConsentCategory;
  purpose: string;
  duration: string;
  type: 'cookie' | 'localStorage' | 'pixel';
  /** Kraj przetwarzania poza EOG, jeśli dotyczy. */
  transfer?: string;
};

export const COOKIE_REGISTRY: CookieEntry[] = [
  // ---------- niezbędne ----------
  { name: 'rulity_consent', provider: 'Rulity Consulting', category: 'necessary', purpose: 'Zapamiętuje Twoje decyzje dotyczące cookies (kategorie, data, identyfikator zgody).', duration: '12 miesięcy', type: 'cookie' },
  { name: 'rulity_consent', provider: 'Rulity Consulting', category: 'necessary', purpose: 'Kopia decyzji o cookies w pamięci przeglądarki.', duration: 'do usunięcia', type: 'localStorage' },

  // ---------- funkcjonalne ----------
  { name: '__cf_bm, _cfuvid', provider: 'Calendly (Cloudflare)', category: 'preferences', purpose: 'Działanie osadzonego kalendarza rezerwacji konsultacji.', duration: '30 min / sesja', type: 'cookie', transfer: 'USA (DPF)' },
  { name: 'NID, AEC', provider: 'Google Maps', category: 'preferences', purpose: 'Wyświetlanie osadzonej mapy dojazdu.', duration: '6 miesięcy', type: 'cookie', transfer: 'USA (DPF)' },
  { name: 'VISITOR_INFO1_LIVE, YSC', provider: 'YouTube', category: 'preferences', purpose: 'Odtwarzanie osadzonych materiałów wideo (webinary).', duration: '6 miesięcy / sesja', type: 'cookie', transfer: 'USA (DPF)' },

  // ---------- analityczne ----------
  { name: '_ga', provider: 'Google Analytics 4', category: 'analytics', purpose: 'Rozróżnia użytkowników na potrzeby statystyk.', duration: '2 lata', type: 'cookie', transfer: 'USA (DPF)' },
  { name: '_ga_<ID>', provider: 'Google Analytics 4', category: 'analytics', purpose: 'Przechowuje stan sesji.', duration: '2 lata', type: 'cookie', transfer: 'USA (DPF)' },
  { name: '_clck, _clsk, CLID, ANONCHK, MR, MUID, SM', provider: 'Microsoft Clarity', category: 'analytics', purpose: 'Mapy kliknięć i anonimowe nagrania sesji, które pokazują, gdzie strona jest niezrozumiała.', duration: '1 dzień – 1 rok', type: 'cookie', transfer: 'USA (DPF)' },
  { name: '_hjSessionUser_*, _hjSession_*', provider: 'Hotjar', category: 'analytics', purpose: 'Mapy cieplne i ankiety na stronie (opcjonalnie, zamiast Clarity).', duration: '30 min – 1 rok', type: 'cookie' },
  { name: 'rulity_first_touch, rulity_last_touch', provider: 'Rulity Consulting', category: 'analytics', purpose: 'Źródło pierwszej i ostatniej wizyty (parametry UTM, gclid, fbclid) – do oceny, które kanały przynoszą zapytania.', duration: 'do usunięcia', type: 'localStorage' },

  // ---------- marketingowe ----------
  { name: '_gcl_au, _gcl_aw, _gcl_gb', provider: 'Google Ads', category: 'marketing', purpose: 'Pomiar konwersji z kampanii Google Ads.', duration: '90 dni', type: 'cookie', transfer: 'USA (DPF)' },
  { name: 'IDE, test_cookie', provider: 'Google (DoubleClick)', category: 'marketing', purpose: 'Remarketing i ograniczanie liczby wyświetleń reklam.', duration: '13 miesięcy', type: 'cookie', transfer: 'USA (DPF)' },
  { name: '_fbp, _fbc, fr', provider: 'Meta (Facebook, Instagram)', category: 'marketing', purpose: 'Pomiar skuteczności reklam i remarketing w Meta Ads.', duration: '90 dni', type: 'cookie', transfer: 'USA (DPF)' },
  { name: 'li_sugr, bcookie, lidc, UserMatchHistory, AnalyticsSyncHistory, li_fat_id', provider: 'LinkedIn Insight Tag', category: 'marketing', purpose: 'Pomiar konwersji i dopasowanie reklam B2B w LinkedIn.', duration: '1 dzień – 1 rok', type: 'cookie', transfer: 'USA (DPF)' },
  { name: '_ttp, _tt_enable_cookie', provider: 'TikTok Pixel', category: 'marketing', purpose: 'Pomiar skuteczności reklam w TikTok Ads.', duration: '13 miesięcy', type: 'cookie', transfer: 'USA, Singapur' },
  { name: '_uetsid, _uetvid', provider: 'Microsoft Advertising (UET)', category: 'marketing', purpose: 'Pomiar konwersji z reklam w wyszukiwarce Bing.', duration: '1 dzień / 13 miesięcy', type: 'cookie', transfer: 'USA (DPF)' },
];
