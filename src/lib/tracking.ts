// Warstwa pomiarowa: jedno miejsce, przez które przechodzą wszystkie zdarzenia.
// Zdarzenia trafiają do window.dataLayer (GTM/GA4) i – jeśli są włączone – do pikseli.
// Pełna lista zdarzeń i parametrów: docs/TRACKING.md

type Params = Record<string, string | number | boolean | undefined | null>;

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
    lintrk?: (...args: unknown[]) => void;
    ttq?: { track: (e: string, p?: Params) => void; page: () => void };
    clarity?: (...args: unknown[]) => void;
    uetq?: unknown[];
  }
}

export const TRACKING = {
  gtm: process.env.NEXT_PUBLIC_GTM_ID ?? '',
  ga4: process.env.NEXT_PUBLIC_GA4_ID ?? '',
  googleAds: process.env.NEXT_PUBLIC_GOOGLE_ADS_ID ?? '',
  meta: process.env.NEXT_PUBLIC_META_PIXEL_ID ?? '',
  linkedin: process.env.NEXT_PUBLIC_LINKEDIN_PARTNER_ID ?? '',
  clarity: process.env.NEXT_PUBLIC_CLARITY_ID ?? '',
  tiktok: process.env.NEXT_PUBLIC_TIKTOK_PIXEL_ID ?? '',
  uet: process.env.NEXT_PUBLIC_MS_UET_ID ?? '',
  hotjar: process.env.NEXT_PUBLIC_HOTJAR_ID ?? '',
  /** basic = skrypty ładowane dopiero po zgodzie (domyślnie); advanced = GTM ładowany od razu z sygnałami „denied”. */
  consentMode: (process.env.NEXT_PUBLIC_CONSENT_MODE ?? 'basic') as 'basic' | 'advanced',
  debug: process.env.NEXT_PUBLIC_TRACKING_DEBUG === '1',
};

/** Mapowanie naszych zdarzeń na standardowe zdarzenia pikseli reklamowych. */
const PIXEL_MAP: Record<string, { meta?: string; tiktok?: string; linkedin?: boolean }> = {
  generate_lead: { meta: 'Lead', tiktok: 'SubmitForm', linkedin: true },
  contact_click: { meta: 'Contact', tiktok: 'Contact' },
  schedule_click: { meta: 'Schedule', tiktok: 'Contact' },
  cta_click: {},
  view_service: { meta: 'ViewContent', tiktok: 'ViewContent' },
};

export function track(event: string, params: Params = {}) {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  const payload = { event, ...params, page_path: location.pathname, page_title: document.title };
  window.dataLayer.push(payload);
  // Tryb bez GTM: GA4 przez gtag() (GTM sam odbiera zdarzenia z dataLayer)
  if (!TRACKING.gtm && TRACKING.ga4 && window.gtag) window.gtag('event', event, { ...params, page_path: payload.page_path });
  const map = PIXEL_MAP[event];
  if (map?.meta && window.fbq) window.fbq('track', map.meta, params);
  if (map?.tiktok && window.ttq) window.ttq.track(map.tiktok, params);
  if (map?.linkedin && window.lintrk && process.env.NEXT_PUBLIC_LINKEDIN_CONVERSION_ID) window.lintrk('track', { conversion_id: Number(process.env.NEXT_PUBLIC_LINKEDIN_CONVERSION_ID) });
  if (TRACKING.debug) console.info('[track]', payload);
}

// ---------------- atrybucja (UTM, click ID) ----------------
const ATTR_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'utm_id', 'gclid', 'gbraid', 'wbraid', 'fbclid', 'msclkid', 'li_fat_id', 'ttclid'] as const;
export type Attribution = Partial<Record<(typeof ATTR_KEYS)[number], string>> & { landing_page?: string; referrer?: string; ts?: string };

/** Zapisuje pierwsze i ostatnie źródło wejścia. Wywoływane tylko po zgodzie analitycznej. */
export function captureAttribution() {
  try {
    const q = new URLSearchParams(location.search);
    const found: Attribution = {};
    ATTR_KEYS.forEach((k) => {
      const v = q.get(k);
      if (v) found[k] = v;
    });
    const external = document.referrer && !document.referrer.includes(location.hostname);
    if (!Object.keys(found).length && !external) return;
    const touch: Attribution = { ...found, landing_page: location.pathname, referrer: document.referrer || undefined, ts: new Date().toISOString() };
    if (!localStorage.getItem('rulity_first_touch')) localStorage.setItem('rulity_first_touch', JSON.stringify(touch));
    localStorage.setItem('rulity_last_touch', JSON.stringify(touch));
    track('attribution_captured', { ...found, landing_page: touch.landing_page, referrer: touch.referrer });
  } catch {}
}

/** Dane atrybucji do dołączenia do formularza (ukryte pola) – gdy formularze zostaną podłączone. */
export function getAttribution(): { first?: Attribution; last?: Attribution } {
  try {
    return {
      first: JSON.parse(localStorage.getItem('rulity_first_touch') ?? 'null') ?? undefined,
      last: JSON.parse(localStorage.getItem('rulity_last_touch') ?? 'null') ?? undefined,
    };
  } catch {
    return {};
  }
}
