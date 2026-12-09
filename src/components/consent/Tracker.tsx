'use client';
import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';
import { track } from '@/lib/tracking';

/**
 * Automatyczny pomiar zachowań – działa bez dopisywania kodu w komponentach.
 * Zdarzenia trafiają do dataLayer; GTM/GA4 odbiorą je tylko po zgodzie (Consent Mode).
 *
 *  page_view            – każda zmiana adresu (SPA)
 *  cta_click            – klik w element z atrybutem data-track (nazwa w cta_name)
 *  contact_click        – klik w tel: / mailto:  (contact_method: phone|email)
 *  schedule_click       – klik w link do kalendarza (Calendly)
 *  outbound_click       – link do innej domeny
 *  file_download        – PDF, DOCX, XLSX, ZIP
 *  nav_click            – klik w link nawigacji (nagłówek/stopka)
 *  scroll_depth         – 25 / 50 / 75 / 90 / 100 %
 *  engaged_time         – 15 / 30 / 60 / 120 / 300 s aktywnego czasu na stronie
 *  section_view         – sekcja z data-section była widoczna min. 1 s (50% powierzchni)
 *  faq_open             – rozwinięcie pytania FAQ (data-faq)
 *  text_copy            – skopiowanie tekstu (np. NIP, e-mail)
 *  rage_click           – 3+ kliknięcia w to samo miejsce w < 800 ms (sygnał frustracji)
 *  tab_visibility       – powrót do karty po >30 s nieobecności
 *  web_vitals           – LCP, CLS, INP, FCP, TTFB (wydajność)
 *  js_error             – błąd JavaScript na stronie
 */
export function Tracker() {
  const pathname = usePathname();
  const first = useRef(true);

  // page_view przy każdej zmianie trasy
  useEffect(() => {
    const t = setTimeout(() => {
      track('page_view', {
        page_location: location.href,
        page_referrer: first.current ? document.referrer : undefined,
        page_type: pageType(pathname),
      });
      first.current = false;
    }, 50);
    return () => clearTimeout(t);
  }, [pathname]);

  // kliknięcia (delegacja)
  useEffect(() => {
    let lastClick = { x: 0, y: 0, t: 0, n: 0 };
    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      // rage click
      const now = performance.now();
      if (Math.abs(e.clientX - lastClick.x) < 30 && Math.abs(e.clientY - lastClick.y) < 30 && now - lastClick.t < 800) {
        lastClick.n++;
        if (lastClick.n === 3) track('rage_click', { element: describe(target) });
      } else lastClick = { x: e.clientX, y: e.clientY, t: now, n: 1 };
      lastClick.t = now;

      const tagged = target.closest<HTMLElement>('[data-track]');
      if (tagged) track('cta_click', { cta_name: tagged.dataset.track, cta_text: text(tagged), cta_location: sectionOf(tagged) });

      const a = target.closest<HTMLAnchorElement>('a[href]');
      if (!a) return;
      const href = a.getAttribute('href') ?? '';
      if (href.startsWith('tel:')) return track('contact_click', { contact_method: 'phone', contact_value: href.slice(4), cta_location: sectionOf(a) });
      if (href.startsWith('mailto:')) return track('contact_click', { contact_method: 'email', contact_value: href.slice(7), cta_location: sectionOf(a) });
      if (/calendly\.com/.test(href)) track('schedule_click', { link_url: href, cta_location: sectionOf(a) });
      if (/\.(pdf|docx?|xlsx?|zip|pptx?)(\?|$)/i.test(href)) track('file_download', { file_name: href.split('/').pop(), file_extension: href.split('.').pop()?.split('?')[0], link_url: a.href });
      try {
        const url = new URL(a.href);
        if (url.hostname !== location.hostname) track('outbound_click', { link_url: url.href, link_domain: url.hostname, link_text: text(a) });
        else if (a.closest('header, footer, nav')) track('nav_click', { link_url: url.pathname, link_text: text(a), nav_area: a.closest('footer') ? 'footer' : 'header' });
      } catch {}
    };
    document.addEventListener('click', onClick, { capture: true });
    return () => document.removeEventListener('click', onClick, { capture: true });
  }, []);

  // scroll depth + engaged time + sekcje – reset przy zmianie strony
  useEffect(() => {
    const marks = [25, 50, 75, 90, 100];
    const hit = new Set<number>();
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - innerHeight;
      if (h <= 0) return;
      const pct = Math.round((scrollY / h) * 100);
      marks.forEach((m) => {
        if (pct >= m && !hit.has(m)) {
          hit.add(m);
          track('scroll_depth', { percent_scrolled: m });
        }
      });
    };
    addEventListener('scroll', onScroll, { passive: true });

    // aktywny czas (licznik stoi, gdy karta jest ukryta lub brak interakcji > 30 s)
    const thresholds = [15, 30, 60, 120, 300];
    let active = 0;
    let lastInteraction = Date.now();
    let hiddenAt = 0;
    const bump = () => (lastInteraction = Date.now());
    ['pointermove', 'keydown', 'scroll', 'touchstart'].forEach((ev) => addEventListener(ev, bump, { passive: true }));
    const iv = setInterval(() => {
      if (document.visibilityState === 'visible' && Date.now() - lastInteraction < 30000) {
        active++;
        if (thresholds.includes(active)) track('engaged_time', { engaged_seconds: active });
      }
    }, 1000);
    const onVis = () => {
      if (document.visibilityState === 'hidden') hiddenAt = Date.now();
      else if (hiddenAt && Date.now() - hiddenAt > 30000) track('tab_visibility', { away_seconds: Math.round((Date.now() - hiddenAt) / 1000) });
    };
    document.addEventListener('visibilitychange', onVis);

    // widoczność sekcji
    const seen = new Set<string>();
    const timers = new Map<Element, ReturnType<typeof setTimeout>>();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          const id = (en.target as HTMLElement).dataset.section!;
          if (en.isIntersecting && !seen.has(id)) {
            timers.set(
              en.target,
              setTimeout(() => {
                seen.add(id);
                track('section_view', { section_name: id });
              }, 1000),
            );
          } else {
            clearTimeout(timers.get(en.target));
          }
        });
      },
      { threshold: 0.5 },
    );
    const t = setTimeout(() => document.querySelectorAll('[data-section]').forEach((el) => io.observe(el)), 300);

    // FAQ
    const onToggle = (e: Event) => {
      const d = e.target as HTMLDetailsElement;
      if (d.tagName === 'DETAILS' && d.open && d.dataset.faq) track('faq_open', { faq_question: d.dataset.faq });
    };
    document.addEventListener('toggle', onToggle, true);

    // kopiowanie
    const onCopy = () => {
      const sel = String(getSelection() ?? '').trim();
      if (sel) track('text_copy', { copied_text: sel.slice(0, 80), copied_length: sel.length });
    };
    document.addEventListener('copy', onCopy);

    return () => {
      removeEventListener('scroll', onScroll);
      ['pointermove', 'keydown', 'scroll', 'touchstart'].forEach((ev) => removeEventListener(ev, bump));
      clearInterval(iv);
      document.removeEventListener('visibilitychange', onVis);
      clearTimeout(t);
      io.disconnect();
      timers.forEach((x) => clearTimeout(x));
      document.removeEventListener('toggle', onToggle, true);
      document.removeEventListener('copy', onCopy);
    };
  }, [pathname]);

  // web vitals + błędy JS (raz)
  useEffect(() => {
    import('web-vitals').then(({ onCLS, onINP, onLCP, onFCP, onTTFB }) => {
      const send = (m: { name: string; value: number; rating: string; id: string }) =>
        track('web_vitals', { metric_name: m.name, metric_value: Math.round(m.name === 'CLS' ? m.value * 1000 : m.value), metric_rating: m.rating, metric_id: m.id });
      onCLS(send);
      onINP(send);
      onLCP(send);
      onFCP(send);
      onTTFB(send);
    });
    const onErr = (e: ErrorEvent) => track('js_error', { error_message: e.message?.slice(0, 150), error_source: e.filename?.split('/').pop(), error_line: e.lineno });
    addEventListener('error', onErr);
    return () => removeEventListener('error', onErr);
  }, []);

  return null;
}

function text(el: Element) {
  return (el.textContent ?? '').replace(/\s+/g, ' ').trim().slice(0, 80);
}
function sectionOf(el: Element) {
  return (el.closest('[data-section]') as HTMLElement | null)?.dataset.section ?? (el.closest('header') ? 'header' : el.closest('footer') ? 'footer' : 'body');
}
function describe(el: Element) {
  return `${el.tagName.toLowerCase()}${el.id ? `#${el.id}` : ''}${typeof el.className === 'string' ? `.${el.className.split(' ')[0]}` : ''}`;
}
function pageType(p: string) {
  if (p === '/' || p === '') return 'home';
  const seg = p.split('/').filter(Boolean);
  const map: Record<string, string> = { uslugi: 'service', oferta: 'offer', epr: 'epr_country', 'regulamin-sklepu': 'terms_country', wiedza: 'article', klienci: 'reference', kontakt: 'contact', kariera: 'career', zespol: 'team' };
  const base = map[seg[0]] ?? seg[0];
  return seg.length > 1 ? base : `${base}_hub`.replace('_hub_hub', '_hub');
}
