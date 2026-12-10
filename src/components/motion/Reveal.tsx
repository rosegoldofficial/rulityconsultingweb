import type { CSSProperties, ReactNode } from 'react';

/**
 * Pojawianie się przy przewijaniu – bez JS w komponencie (to komponent serwerowy).
 * Element dostaje data-reveal, a globalny obserwator (RevealObserver) dodaje data-in, gdy wejdzie w widok.
 * Animacja to czysty CSS (globals.css): przesunięcie, rozmycie i przenikanie. Bez JS treść jest widoczna.
 */
type Tag = 'div' | 'section' | 'li' | 'span' | 'article' | 'ul' | 'ol';

export function Reveal({ children, delay = 0, y = 28, className, as = 'div', blur = true }: { children: ReactNode; delay?: number; y?: number; className?: string; as?: Tag; blur?: boolean }) {
  const Comp = as;
  const style = { '--rd': `${delay}s`, '--ry': `${y}px`, '--rb': blur ? '4px' : '0px' } as CSSProperties;
  return (
    <Comp data-reveal="" className={className} style={style}>
      {children}
    </Comp>
  );
}

/** Kontener, którego dzieci (StaggerItem) pojawiają się po kolei co 80 ms. */
export function Stagger({ children, className, as = 'div' }: { children: ReactNode; className?: string; as?: 'div' | 'ul' | 'ol' }) {
  const Comp = as;
  return (
    <Comp data-stagger="" className={className}>
      {children}
    </Comp>
  );
}

export function StaggerItem({ children, className, as = 'div' }: { children: ReactNode; className?: string; as?: 'div' | 'li' | 'article' }) {
  const Comp = as;
  return (
    <Comp data-si="" className={className}>
      {children}
    </Comp>
  );
}
