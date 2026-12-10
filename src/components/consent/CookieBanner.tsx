'use client';
import Link from 'next/link';
import { usePresence } from '../motion/usePresence';
import { toast } from '../ui/Toaster';
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ALL_GRANTED,
  REQUIRED,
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
import { useLocale } from '@/i18n/useLocale';
import { href } from '@/i18n/config';
import { ui } from '@/i18n/ui';
import { Icon } from '../icons/Icon';

const ORDER: ConsentCategory[] = ['necessary', 'preferences', 'analytics', 'marketing'];

export function CookieBanner() {
  const locale = useLocale();
  const t = ui(locale).cookie;
  const [ready, setReady] = useState(false);
  const [banner, setBanner] = useState(false);
  const [modal, setModal] = useState(false);
  const [state, setState] = useState<ConsentState>(DEFAULT_STATE);
  const [expanded, setExpanded] = useState<ConsentCategory | null>(null);
  const [drag, setDrag] = useState(0);
  const dragStart = useRef<number | null>(null);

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
    toast(locale === 'pl' ? 'Zapisano ustawienia cookies' : 'Cookie settings saved');
  };

  const bannerP = usePresence(banner && !modal, 400);
  const modalP = usePresence(modal, 300);
  if (!ready) return null;

  return (
    <>
      {bannerP.mounted && (
          <div
            role="dialog"
            aria-live="polite"
            aria-label={t.title}
            className={`fixed inset-x-3 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] z-[80] sm:inset-x-auto sm:bottom-6 sm:left-6 sm:max-w-[460px] ${bannerP.closing ? 'a-leave' : 'a-enter'}`}
            style={{ '--ay': '40px', '--ly': '40px', '--ad': '0.6s', '--adelay': '0.8s', '--ab': '0px' } as React.CSSProperties}
          >
            <div className="overflow-hidden rounded-[28px] border border-ink/10 bg-white shadow-[0_30px_80px_-20px_rgb(26_60_88/0.45)]">
              <div className="bg-ink-gradient relative hidden px-6 py-5 text-white sm:block">
                <div className="flex items-center gap-3">
                  <Icon name="bezpieczenstwo" size={26} fill="rgb(147 185 245 / 0.5)" />
                  <p className="font-semibold">{t.title}</p>
                </div>
              </div>
              <div className="px-5 py-4 sm:px-6 sm:py-5">
                <p className="text-[13px] leading-relaxed text-muted sm:text-sm">
                  {t.text}{' '}
                  <Link href={href(locale, 'cookies')} className="font-medium text-blue underline underline-offset-2">
                    {t.policyLink}
                  </Link>
                  .
                </p>
                <div className="mt-4 grid grid-cols-2 gap-2 sm:mt-5">
                  <button type="button" onClick={() => decide(DEFAULT_STATE, 'banner_reject_all')} className="rounded-full border border-ink/15 px-4 py-2.5 text-sm font-semibold text-ink transition-colors sm:py-3 hover:border-ink/40">
                    {t.reject}
                  </button>
                  <button type="button" onClick={() => decide(ALL_GRANTED, 'banner_accept_all')} className="rounded-full bg-blue px-4 py-2.5 text-sm font-semibold text-white transition-colors sm:py-3 hover:bg-blue-600">
                    {t.accept}
                  </button>
                  <button type="button" onClick={() => setModal(true)} className="col-span-2 rounded-full px-4 py-1.5 text-sm font-semibold text-ink underline-offset-4 hover:underline">
                    {t.customize}
                  </button>
                </div>
              </div>
            </div>
          </div>
      )}

      {modalP.mounted && (
          <div className={`fixed inset-0 z-[90] flex items-end justify-center bg-ink-3/60 p-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] backdrop-blur-sm sm:items-center ${modalP.closing ? 'a-fade-out' : 'a-fade'}`} onClick={() => setModal(false)}>
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="cookie-title"
              data-lenis-prevent
              className={`flex max-h-[88dvh] w-full max-w-2xl flex-col overflow-hidden rounded-[28px] bg-white shadow-2xl ${modalP.closing ? 'a-leave' : 'a-enter'}`}
              style={{ '--ay': '40px', '--ly': '40px', '--ab': '0px', transform: drag ? `translateY(${drag}px)` : undefined, transition: drag ? 'none' : 'transform 0.3s var(--ease-out-expo)' } as React.CSSProperties}
              onClick={(e) => e.stopPropagation()}
            >
              {/* bottom sheet na telefonie: uchwyt + przeciągnięcie w dół zamyka okno */}
              <div
                className="bg-ink-gradient relative touch-none px-7 pb-6 pt-3 text-white sm:touch-auto sm:pt-6"
                onPointerDown={(e) => {
                  if (window.matchMedia('(min-width: 640px)').matches || (e.target as HTMLElement).closest('button')) return;
                  dragStart.current = e.clientY;
                  (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
                }}
                onPointerMove={(e) => {
                  if (dragStart.current === null) return;
                  setDrag(Math.max(0, e.clientY - dragStart.current));
                }}
                onPointerUp={() => {
                  if (dragStart.current === null) return;
                  dragStart.current = null;
                  if (drag > 110) setModal(false);
                  setDrag(0);
                }}
              >
                <span aria-hidden className="mx-auto mb-4 block h-1.5 w-10 rounded-full bg-white/40 sm:hidden" />
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="kicker text-kicker">{t.settingsKicker}</p>
                  <h2 id="cookie-title" className="display mt-2 text-3xl">
                    {t.settingsTitle}
                  </h2>
                </div>
                <button type="button" aria-label={t.close} onClick={() => setModal(false)} className="grid size-10 shrink-0 place-items-center rounded-full border border-white/15 hover:bg-white/10">
                  <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden>
                    <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.6" />
                  </svg>
                </button>
              </div>
              </div>

              <div className="flex-1 space-y-3 overflow-y-auto px-7 py-6">
                {ORDER.map((cat) => {
                  const info = { ...t.categories[cat], required: REQUIRED.includes(cat) };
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
                          aria-label={`${info.title}: ${on ? t.on : t.off}`}
                          disabled={info.required}
                          onClick={() => setState((s) => ({ ...s, [cat]: !s[cat] }))}
                          className={`relative mt-1 h-7 w-12 shrink-0 rounded-full transition-colors ${on ? 'bg-blue' : 'bg-ice'} ${info.required ? 'cursor-not-allowed opacity-60' : ''}`}
                        >
                          <span className={`absolute left-0 top-1 size-5 rounded-full bg-white shadow transition-transform duration-300 ${on ? 'translate-x-6' : 'translate-x-1'}`} />
                        </button>
                      </div>
                      <button type="button" onClick={() => setExpanded(expanded === cat ? null : cat)} className="mt-1 py-2.5 text-xs font-semibold text-blue" aria-expanded={expanded === cat}>
                        {expanded === cat ? t.hide : t.show(items.length)}
                      </button>
                      {expanded === cat && (
                        <div className="mt-3 overflow-x-auto">
                          <table className="w-full text-left text-xs">
                            <thead className="text-muted">
                              <tr>
                                <th className="py-1.5 pr-3 font-semibold">{t.colName}</th>
                                <th className="py-1.5 pr-3 font-semibold">{t.colProvider}</th>
                                <th className="py-1.5 font-semibold">{t.colDuration}</th>
                              </tr>
                            </thead>
                            <tbody>
                              {items.map((c) => (
                                <tr key={c.name + c.provider} className="border-t border-ice align-top">
                                  <td className="py-1.5 pr-3 font-mono text-ink">{c.name}</td>
                                  <td className="py-1.5 pr-3 text-muted">{c.provider}</td>
                                  <td className="py-1.5 text-muted">{c.duration[locale]}</td>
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
                  {t.reject}
                </button>
                <div className="flex flex-col gap-2 sm:flex-row">
                  <button type="button" onClick={() => decide(state, 'modal_save')} className="rounded-full border border-ink/15 px-5 py-3 text-sm font-semibold text-ink hover:border-ink/40">
                    {t.save}
                  </button>
                  <button type="button" onClick={() => decide(ALL_GRANTED, 'modal_accept_all')} className="rounded-full bg-blue px-5 py-3 text-sm font-semibold text-white hover:bg-blue-600">
                    {t.accept}
                  </button>
                </div>
              </div>
            </div>
          </div>
      )}
    </>
  );
}
