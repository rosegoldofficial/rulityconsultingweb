// Zarządzanie zgodami (CMP) – własna implementacja zgodna z Google Consent Mode v2.
// Kategorie i mapowanie na sygnały Google opisuje docs/TRACKING.md.

export type ConsentCategory = 'necessary' | 'preferences' | 'analytics' | 'marketing';
export type ConsentState = Record<ConsentCategory, boolean>;

export type ConsentRecord = {
  /** Wersja polityki – podnieś, gdy zmieni się lista dostawców, żeby ponownie zapytać o zgodę. */
  v: number;
  /** Anonimowy identyfikator zgody (do rejestru zgód / rozliczalności RODO). */
  id: string;
  /** ISO data udzielenia zgody. */
  ts: string;
  state: ConsentState;
  /** Skąd padła decyzja. */
  source: 'banner_accept_all' | 'banner_reject_all' | 'modal_save' | 'modal_accept_all' | 'modal_reject_all';
};

export const CONSENT_VERSION = 1;
export const CONSENT_COOKIE = 'rulity_consent';
/** Zgoda ważna 12 miesięcy – potem pytamy ponownie. */
export const CONSENT_MAX_AGE_DAYS = 365;

export const DEFAULT_STATE: ConsentState = { necessary: true, preferences: false, analytics: false, marketing: false };
export const ALL_GRANTED: ConsentState = { necessary: true, preferences: true, analytics: true, marketing: true };

export const CATEGORY_INFO: Record<ConsentCategory, { title: string; desc: string; required?: boolean }> = {
  necessary: {
    title: 'Niezbędne',
    desc: 'Zapewniają działanie strony i zapamiętują Twoje decyzje dotyczące cookies. Nie można ich wyłączyć.',
    required: true,
  },
  preferences: {
    title: 'Funkcjonalne',
    desc: 'Zapamiętują ustawienia i pozwalają wyświetlać treści zewnętrzne, np. kalendarz rezerwacji, mapę lub wideo.',
  },
  analytics: {
    title: 'Analityczne',
    desc: 'Pomagają zrozumieć, jak korzystasz ze strony: które podstrony czytasz, skąd przychodzisz i co warto poprawić. Dane są zbiorcze.',
  },
  marketing: {
    title: 'Marketingowe',
    desc: 'Pozwalają mierzyć skuteczność kampanii i pokazywać Ci dopasowane reklamy naszych usług w Google, Meta i LinkedIn.',
  },
};

/** Mapowanie kategorii na sygnały Google Consent Mode v2. */
export function toGoogleConsent(s: ConsentState) {
  const g = (b: boolean) => (b ? 'granted' : 'denied');
  return {
    ad_storage: g(s.marketing),
    ad_user_data: g(s.marketing),
    ad_personalization: g(s.marketing),
    analytics_storage: g(s.analytics),
    functionality_storage: g(s.preferences),
    personalization_storage: g(s.preferences),
    security_storage: 'granted',
  } as const;
}

function uuid() {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) return crypto.randomUUID();
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    return (c === 'x' ? r : (r & 0x3) | 0x8).toString(16);
  });
}

export function readConsent(): ConsentRecord | null {
  if (typeof document === 'undefined') return null;
  try {
    const m = document.cookie.match(new RegExp(`(?:^|; )${CONSENT_COOKIE}=([^;]*)`));
    const raw = m ? decodeURIComponent(m[1]) : localStorage.getItem(CONSENT_COOKIE);
    if (!raw) return null;
    const rec = JSON.parse(raw) as ConsentRecord;
    if (rec.v !== CONSENT_VERSION) return null;
    if (Date.now() - new Date(rec.ts).getTime() > CONSENT_MAX_AGE_DAYS * 864e5) return null;
    return rec;
  } catch {
    return null;
  }
}

export function writeConsent(state: ConsentState, source: ConsentRecord['source']): ConsentRecord {
  const prev = readConsent();
  const rec: ConsentRecord = { v: CONSENT_VERSION, id: prev?.id ?? uuid(), ts: new Date().toISOString(), state: { ...state, necessary: true }, source };
  const value = encodeURIComponent(JSON.stringify(rec));
  const secure = location.protocol === 'https:' ? '; Secure' : '';
  document.cookie = `${CONSENT_COOKIE}=${value}; Max-Age=${CONSENT_MAX_AGE_DAYS * 86400}; Path=/; SameSite=Lax${secure}`;
  try {
    localStorage.setItem(CONSENT_COOKIE, JSON.stringify(rec));
  } catch {}
  window.dispatchEvent(new CustomEvent<ConsentRecord>('rulity:consent', { detail: rec }));
  return rec;
}

/** Usuwa cookies analityczne/marketingowe po wycofaniu zgody (te, które da się usunąć z poziomu domeny). */
export function purgeCookies(state: ConsentState) {
  const kill: RegExp[] = [];
  if (!state.analytics) kill.push(/^_ga/, /^_gid$/, /^_gat/, /^_clck$/, /^_clsk$/, /^_hj/);
  if (!state.marketing) kill.push(/^_gcl/, /^_fbp$/, /^_fbc$/, /^_ttp$/, /^_uet/, /^li_/, /^_tt_/);
  if (!kill.length) return;
  const host = location.hostname;
  const domains = ['', host, `.${host}`, `.${host.split('.').slice(-2).join('.')}`];
  document.cookie.split('; ').forEach((c) => {
    const name = c.split('=')[0];
    if (kill.some((r) => r.test(name))) {
      domains.forEach((d) => {
        document.cookie = `${name}=; Max-Age=0; Path=/${d ? `; Domain=${d}` : ''}`;
      });
    }
  });
}

export const openCookieSettings = () => window.dispatchEvent(new Event('rulity:open-cookie-settings'));
