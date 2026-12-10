'use client';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Flag } from '../ui/Flag';

const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Rotator rynków w hero (co 2,2 s: nowy wjeżdża od dołu, poprzedni wyjeżdża w górę). */
export function HeroRotator({ markets }: { markets: { loc: string; flag: string }[] }) {
  const [i, setI] = useState(0);
  const [ticked, setTicked] = useState(false);
  const prev = ticked ? (i - 1 + markets.length) % markets.length : null;
  // Powiadom mapę w hero, który kraj jest teraz w rotatorze (mapa podświetla ten sam kraj).
  useEffect(() => {
    const flag = markets[i]?.flag;
    (window as unknown as { __rcHeroMarket?: string }).__rcHeroMarket = flag;
    dispatchEvent(new CustomEvent('rc-hero-market', { detail: { flag } }));
  }, [i, markets]);

  useEffect(() => {
    if (reduced()) return;
    const t = setInterval(() => {
      setTicked(true);
      setI((v) => (v + 1) % markets.length);
    }, 2200);
    return () => clearInterval(t);
  }, [markets.length]);
  return (
    <span className="relative inline-flex h-10 min-w-[220px] items-center overflow-hidden rounded-full border border-white/15 bg-white/[0.06] pl-1.5 pr-4 backdrop-blur" aria-live="polite">
      {prev !== null && (
        <span key={`out-${prev}-${i}`} aria-hidden className="rot-out absolute inset-y-0 left-1.5 inline-flex items-center gap-2.5 font-semibold text-white">
          <Flag code={markets[prev].flag} size={28} />
          {markets[prev].loc}
        </span>
      )}
      <span key={i} className={`inline-flex items-center gap-2.5 font-semibold text-white ${prev !== null ? 'rot-in' : ''}`}>
        <Flag code={markets[i].flag} size={28} />
        {markets[i].loc}
      </span>
    </span>
  );
}

/**
 * Warstwa paralaksy: przesuwa (y) lub obraca (rotate) zawartość proporcjonalnie do przewinięcia sekcji hero.
 * p = 0 na górze strony, 1 gdy hero zniknie z ekranu.
 */
export function Parallax({ y = 0, rotate, className, style, children }: { y?: number; rotate?: [number, number]; className?: string; style?: React.CSSProperties; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (reduced()) return;
    const el = ref.current;
    const section = el?.closest('section');
    if (!el || !section) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const p = Math.min(1, Math.max(0, -section.getBoundingClientRect().top / section.offsetHeight));
      el.style.transform = rotate ? `rotate(${rotate[0] + (rotate[1] - rotate[0]) * p}deg)` : `translateY(${y * p}px)`;
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    addEventListener('scroll', on, { passive: true });
    return () => {
      removeEventListener('scroll', on);
      cancelAnimationFrame(raf);
    };
  }, [y, rotate]);
  return (
    <div ref={ref} className={className} style={style}>
      {children}
    </div>
  );
}
