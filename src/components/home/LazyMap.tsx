'use client';
import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';
import type { ComponentProps } from 'react';
import type { EuropeMap as EuropeMapT } from './EuropeMap';

const EuropeMap = dynamic(() => import('./EuropeMap').then((m) => m.EuropeMap), { ssr: false });

/**
 * Mapa Europy ładowana dopiero w przeglądarce, gdy zbliża się do ekranu.
 * Dzięki temu 42 kształty SVG nie trafiają do HTML każdej strony (mniejszy HTML, szybszy LCP).
 */
export function LazyMap({ eager = false, ...props }: ComponentProps<typeof EuropeMapT> & { eager?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);
  useEffect(() => {
    // „eager” tylko na komputerze (mapa obok tytułu); na telefonie mapa jest pod tekstem, więc czeka na przewinięcie.
    if (eager && matchMedia('(min-width: 1024px)').matches) {
      setShow(true);
      return;
    }
    if (show || !ref.current) return;
    const io = new IntersectionObserver((e) => e[0].isIntersecting && setShow(true), { rootMargin: '400px' });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [show, eager]);
  return (
    <div ref={ref} className={props.className}>
      {show && <EuropeMap {...props} className="h-full w-full" />}
    </div>
  );
}
