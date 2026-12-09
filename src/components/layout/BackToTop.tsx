'use client';
import { motion, useScroll, useMotionValueEvent } from 'motion/react';
import { useState } from 'react';
import { useLocale } from '@/i18n/useLocale';
import { track } from '@/lib/tracking';

/** Przycisk „do góry” z pierścieniem postępu czytania (komputer; na telefonie jest pasek CTA). */
export function BackToTop() {
  const locale = useLocale();
  const { scrollY, scrollYProgress } = useScroll();
  const [show, setShow] = useState(false);
  useMotionValueEvent(scrollY, 'change', (v) => setShow(v > 1200));
  return (
    <button
      type="button"
      aria-label={locale === 'pl' ? 'Przewiń do góry' : 'Back to top'}
      tabIndex={show ? 0 : -1}
      onClick={() => {
        track('back_to_top');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }}
      className={`group fixed bottom-6 right-6 z-40 hidden size-14 place-items-center rounded-full border border-ink/10 bg-white/85 text-ink shadow-[0_18px_40px_-18px_rgb(26_60_88/0.55)] backdrop-blur-xl transition-all duration-500 ease-[var(--ease-out-expo)] hover:bg-ink hover:text-white lg:grid ${show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-6 opacity-0'}`}
    >
      <svg viewBox="0 0 56 56" className="absolute inset-0 size-full -rotate-90" aria-hidden>
        <circle cx="28" cy="28" r="26" fill="none" stroke="currentColor" strokeOpacity="0.08" strokeWidth="2" />
        <motion.circle cx="28" cy="28" r="26" fill="none" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" style={{ pathLength: scrollYProgress }} />
      </svg>
      <svg viewBox="0 0 24 24" className="size-5 transition-transform duration-300 group-hover:-translate-y-0.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M12 19V5M5 12l7-7 7 7" />
      </svg>
    </button>
  );
}
