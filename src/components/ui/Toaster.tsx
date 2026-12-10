'use client';
import { useEffect, useState } from 'react';

type Toast = { id: number; text: string; leaving?: boolean };

/** Krótki komunikat na dole ekranu (np. „Skopiowano link”). Wywołanie: toast('…') z dowolnego komponentu. */
export function toast(text: string) {
  dispatchEvent(new CustomEvent('rc-toast', { detail: text }));
}

export function Toaster() {
  const [items, setItems] = useState<Toast[]>([]);
  useEffect(() => {
    const on = (e: Event) => {
      const id = Date.now() + Math.random();
      setItems((v) => [...v.slice(-2), { id, text: (e as CustomEvent<string>).detail }]);
      setTimeout(() => setItems((v) => v.map((t) => (t.id === id ? { ...t, leaving: true } : t))), 2400);
      setTimeout(() => setItems((v) => v.filter((t) => t.id !== id)), 2700);
    };
    addEventListener('rc-toast', on);
    return () => removeEventListener('rc-toast', on);
  }, []);
  return (
    <div role="status" aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-[calc(5.5rem+env(safe-area-inset-bottom))] z-[95] flex flex-col items-center gap-2 px-4 lg:bottom-8">
      {items.map((t) => (
        <div
          key={t.id}
          className={`${t.leaving ? 'a-leave' : 'a-enter'} inline-flex items-center gap-2.5 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white shadow-[0_18px_40px_-16px_rgb(26_60_88/0.7)]`}
          style={{ '--ay': '12px', '--ly': '12px', '--ab': '4px' } as React.CSSProperties}
        >
          <svg viewBox="0 0 24 24" className="size-4 text-kicker" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="m5 12.5 4.5 4.5L19 7.5" />
          </svg>
          {t.text}
        </div>
      ))}
    </div>
  );
}
