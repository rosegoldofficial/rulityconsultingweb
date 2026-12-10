'use client';
import { useEffect, useState } from 'react';
import { track } from '@/lib/tracking';

/** Tryb czytania: chowa boczne kolumny, poszerza i powiększa tekst artykułu (zapamiętywany w przeglądarce). */
export function ReadingMode({ label, offLabel }: { label: string; offLabel: string }) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const saved = localStorage.getItem('rc-reading') === '1';
    setOn(saved);
    document.documentElement.classList.toggle('reading', saved);
    return () => document.documentElement.classList.remove('reading');
  }, []);
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={() => {
        const v = !on;
        setOn(v);
        document.documentElement.classList.toggle('reading', v);
        try {
          localStorage.setItem('rc-reading', v ? '1' : '0');
        } catch {}
        track('reading_mode', { on: v });
      }}
      className="inline-flex h-10 items-center gap-2 rounded-full border border-ice px-4 text-sm font-semibold text-ink transition-colors hover:border-ink/25 aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-white"
    >
      <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
        <path d="M2 5h7a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H2zM22 5h-7a3 3 0 0 0-3 3v12a2 2 0 0 1 2-2h8z" />
      </svg>
      <span key={String(on)} className="swap-in">{on ? offLabel : label}</span>
    </button>
  );
}
