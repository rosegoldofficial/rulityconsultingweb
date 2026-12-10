'use client';
import { track } from '@/lib/tracking';

/** Druk / zapis do PDF wybranego fragmentu (CSS: tryb .print-card drukuje tylko kartę kraju). */
export function PrintButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      onClick={() => {
        track('country_card_print');
        document.documentElement.classList.add('print-card');
        const done = () => {
          document.documentElement.classList.remove('print-card');
          removeEventListener('afterprint', done);
        };
        addEventListener('afterprint', done);
        print();
      }}
      className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink hover:bg-paper"
    >
      <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
        <path d="M12 3v12m0 0-4-4m4 4 4-4M4 17v3h16v-3" />
      </svg>
      {label}
    </button>
  );
}
