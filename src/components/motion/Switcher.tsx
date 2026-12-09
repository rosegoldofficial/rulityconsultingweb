'use client';
import { useEffect, useRef, useState, type ReactNode } from 'react';

/**
 * Lekki przełącznik zakładek/karuzeli: treść renderuje serwer, tu tylko stan aktywnej pozycji.
 * Elementy [data-sw-tab="i"] i [data-sw-panel="i"] dostają atrybut data-on, gdy są aktywne.
 * interval – automatyczne przełączanie (pauza po najechaniu), hover – aktywacja zakładki po najechaniu.
 */
export function Switcher({ count, interval, hover = false, className, children }: { count: number; interval?: number; hover?: boolean; className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    root.querySelectorAll<HTMLElement>('[data-sw-tab],[data-sw-panel]').forEach((el) => {
      const k = Number(el.dataset.swTab ?? el.dataset.swPanel);
      const on = k === i;
      el.toggleAttribute('data-on', on);
      if (el.hasAttribute('data-sw-tab')) {
        if (el.getAttribute('role') === 'tab') el.setAttribute('aria-selected', String(on));
        else el.setAttribute('aria-current', String(on));
      }
    });
  }, [i]);

  useEffect(() => {
    if (!interval || paused || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setTimeout(() => setI((v) => (v + 1) % count), interval);
    return () => clearTimeout(t);
  }, [i, paused, interval, count]);

  const pick = (e: React.SyntheticEvent) => {
    const tab = (e.target as HTMLElement).closest<HTMLElement>('[data-sw-tab]');
    if (tab && ref.current?.contains(tab)) setI(Number(tab.dataset.swTab));
  };

  return (
    <div
      ref={ref}
      className={className}
      data-paused={paused || undefined}
      onClick={pick}
      onMouseOver={hover ? pick : undefined}
      onMouseEnter={interval ? () => setPaused(true) : undefined}
      onMouseLeave={interval ? () => setPaused(false) : undefined}
    >
      {children}
    </div>
  );
}
