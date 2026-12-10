'use client';
import { useEffect, useRef, useState } from 'react';

const ease = (t: number) => 1 - Math.pow(1 - t, 4);

/** Licznik od 0 do wartości, startuje przy wejściu w widok (bez bibliotek). Bez JS pokazuje wartość docelową. */
export function CountUp({ to, duration = 1.8, prefix = '', suffix = '', className }: { to: number; duration?: number; prefix?: string; suffix?: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [val, setVal] = useState(to);
  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    setVal(0);
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const num = el.querySelector<HTMLSpanElement>('[data-n]');
      const tick = (t: number) => {
        const p = Math.min(1, (t - t0) / (duration * 1000));
        // bezpośrednio w DOM – bez ponownego renderowania komponentu w każdej klatce
        if (num) num.textContent = Math.round(ease(p) * to).toLocaleString('pl-PL');
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to, duration]);
  return (
    <span ref={ref} className={className}>
      {prefix}
      <span data-n="">{val.toLocaleString('pl-PL')}</span>
      {suffix}
    </span>
  );
}
