'use client';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import { useCallback, useEffect, useState } from 'react';
import {
  ALL_GRANTED,
  CATEGORY_INFO,
  DEFAULT_STATE,
  purgeCookies,
  readConsent,
  toGoogleConsent,
  writeConsent,
  type ConsentCategory,
  type ConsentRecord,
  type ConsentState,
} from '@/lib/consent';
import { captureAttribution, track } from '@/lib/tracking';
import { COOKIE_REGISTRY } from '@/lib/cookies-registry';
import { applyLoaders } from './loaders';
import { Icon } from '../icons/Icon';

const ORDER: ConsentCategory[] = ['necessary', 'preferences', 'analytics', 'marketing'];

export function CookieBanner() {
  const [ready, setReady] = useState(false);
  const [banner, setBanner] = useState(false);
  const [modal, setModal] = useState(false);
  const [state, setState] = useState<ConsentState>(DEFAULT_STATE);
  const [expanded, setExpanded] = useState<ConsentCategory | null>(null);

  const apply = useCallback((rec: ConsentRecord, isNew: boolean) => {
    window.gtag?.('consent', 'update', toGoogleConsent(rec.state));
    applyLoaders(rec.state);
    purgeCookies(rec.state);
    if (rec.state.analytics) captureAttribution();
    if (isNew) {
      track('consent_update', {
        consent_id: rec.id,
        consent_source: rec.source,
        consent_preferences: rec.state.preferences,
        consent_analytics: rec.state.analytics,
        consent_marketing: rec.state.marketing,
      });
    }
  }, []);

  useEffect(() => {
    const rec = readConsent();
    if (rec) {
      setState(rec.state);
      apply(rec, false);
    } else {
      setBanner(true);
      track('consent_banner_shown');
    }
    setReady(true);
    const open = () => {
      setState(readConsent()?.state ?? DEFAULT_STATE);
      setModal(true);
      track('consent_settings_opened');
    };
    window.addEventListener('rulity:open-cookie-settings', open);
    return () => window.removeEventListener('rulity:open-cookie-settings', open);
  }, [apply]);

  const decide = (s: ConsentState, source: ConsentRecord['source']) => {
    const rec = writeConsent(s, source);
    setState(rec.state);
    setBanner(false);
    setModal(false);
    apply(rec, true);
  };

  if (!ready) return null;

  return (
    <>
      <AnimatePresence>
        {banner && !modal && (
          <motion.div
            role="dialog"
            aria-live="polite"
            aria-label="Zgoda na pliki cookies"
            initial={{ opacity: 0, y: 40, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.98 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.8 }}
            className="fixed inset-x-3 bottom-3 z-[80] sm:inset-x-auto sm:bottom-6 sm:left-6 sm:max-w-[460px]"
          >
            <div className="overflow-hidden rounded-[28px] border border-ink/10 bg-white shadow-[0_30px_80px_-20px_rgb(26_60_88/0.45)]">
              <div className="bg-ink-gradient relative px-6 py-5 text-white">
                <div className="flex items-center gap-3">
                  <Icon name="bezpieczenstwo" size={26} fill="rgb(147 185 245 / 0.5)" />
                  <p className="font-semibold">Szanujemy Twoją prywatność</p>
                </div>
              </div>
              <div className="px-6 py-5">
                <p className="text-sm leading-relaxed text-muted">
                  Używamy plików cookies, żeby strona działała poprawnie, a za Twoją zgodą także do analizy ruchu i mierzenia skuteczności reklam. Możesz zaakceptować wszystkie, odrzucić opcjonalne albo wybrać kategorie. Zgodę zmienisz w każdej chwili w stopce. Szczegóły w{' '}
                  <Link href="/polityka-cookies/" className="font-medium text-blue underline underline-offset-2">
                    polityce cookies
                  </Link>
                  .
                </p>
                <div className="mt-5 grid grid-cols-2 gap-2">
                  <button type="button" onClick={() => decide(DEFAULT_STATE, 'banner_reject_all')} className="rounded-full border border-ink/15 px-4 py-3 text-sm font-semibold text-ink transition-colors hover:border-ink/40">
                    Odrzuć opcjonalne
                  </button>
                  <button type="button" onClick={() => decide(ALL_GRANTED, 'banner_accept_all')} className="rounded-full bg-blue px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-600">
                    Akceptuj wszystkie
                  </button>
                  <button type="button" onClick={() => setModal(true)} className="col-span-2 rounded-full px-4 py-2 text-sm font-semibold text-ink underline-offset-4 hover:underline">
                    Dostosuj ustawienia
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {modal && (
          <motion.div className="fixed inset-0 z-[90] flex items-end justify-center bg-ink-3/60 p-3 backdrop-blur-sm sm:items-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setModal(false)}>
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="cookie-title"
              data-lenis-prevent
              initial={{ y: 40, opacity: 0, scale: 0.98 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 40, opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-[28px] bg-white shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="bg-ink-gradient flex items-start justify-between gap-4 px-7 py-6 text-white">
                <div>
                  <p className="kicker text-kicker">Ustawienia prywatności</p>
                  <h2 id="cookie-title" className="display mt-2 text-3xl">
                    Wybierz, na co się zgadzasz
                  </h2>
                </div>
                <button type="button" aria-label="Zamknij" onClick={() => setModal(false)} className="grid size-10 shrink-0 place-items-center rounded-full border border-white/20 hover:bg-white/10">
                  <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden>
                    <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.6" />
                  </svg>
                </button>
              </div>

              <div className="flex-1 space-y-3 overflow-y-auto px-7 py-6">
                {ORDER.map((cat) => {
                  const info = CATEGORY_INFO[cat];
                  const items = COOKIE_REGISTRY.filter((c) => c.category === cat);
                  const on = state[cat];
                  return (
                    <div key={cat} className="rounded-2xl border border-ice p-5">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="font-semibold text-ink">{info.title}</p>
                          <p className="mt-1 text-sm leading-relaxed text-muted">{info.desc}</p>
                        </div>
                        <button
                          type="button"
                          role="switch"
                          aria-checked={on}
                          aria-label={`${info.title}: ${on ? 'włączone' : 'wyłączone'}`}
                          disabled={info.required}
                          onClick={() => setState((s) => ({ ...s, [cat]: !s[cat] }))}
                          className={`relative mt-1 h-7 w-12 shrink-0 rounded-full transition-colors ${on ? 'bg-blue' : 'bg-ice'} ${info.required ? 'cursor-not-allowed opacity-60' : ''}`}
                        >
                          <span className={`absolute top-1 size-5 rounded-full bg-white shadow transition-transform duration-300 ${on ? 'translate-x-6' : 'translate-x-1'}`} />
                        </button>
                      </div>
                      <button type="button" onClick={() => setExpanded(expanded === cat ? null : cat)} className="mt-3 text-xs font-semibold text-blue" aria-expanded={expanded === cat}>
                        {expanded === cat ? 'Ukryj szczegóły' : `Pokaż dostawców i pliki (${items.length})`}
                      </button>
                      {expanded === cat && (
                        <div className="mt-3 overflow-x-auto">
                          <table className="w-full text-left text-xs">
                            <thead className="text-muted">
                              <tr>
                                <th className="py-1.5 pr-3 font-semibold">Plik / technologia</th>
                                <th className="py-1.5 pr-3 font-semibold">Dostawca</th>
                                <th className="py-1.5 font-semibold">Okres</th>
                              </tr>
                            </thead>
                            <tbody>
                              {items.map((c) => (
                                <tr key={c.name + c.provider} className="border-t border-ice align-top">
                                  <td className="py-1.5 pr-3 font-mono text-ink">{c.name}</td>
                                  <td className="py-1.5 pr-3 text-muted">{c.provider}</td>
                                  <td className="py-1.5 text-muted">{c.duration}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="flex flex-col-reverse gap-2 border-t border-ice px-7 py-5 sm:flex-row sm:justify-between">
                <button type="button" onClick={() => decide(DEFAULT_STATE, 'modal_reject_all')} className="rounded-full border border-ink/15 px-5 py-3 text-sm font-semibold text-ink hover:border-ink/40">
                  Odrzuć opcjonalne
                </button>
                <div className="flex flex-col gap-2 sm:flex-row">
                  <button type="button" onClick={() => decide(state, 'modal_save')} className="rounded-full border border-ink/15 px-5 py-3 text-sm font-semibold text-ink hover:border-ink/40">
                    Zapisz wybór
                  </button>
                  <button type="button" onClick={() => decide(ALL_GRANTED, 'modal_accept_all')} className="rounded-full bg-blue px-5 py-3 text-sm font-semibold text-white hover:bg-blue-600">
                    Akceptuj wszystkie
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
