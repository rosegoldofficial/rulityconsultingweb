'use client';
import { useEffect, useState } from 'react';

/** Montowanie z animacją wyjścia: element zostaje w DOM przez `ms` po zamknięciu (klasa wyjścia w CSS). */
export function usePresence(open: boolean, ms: number) {
  const [mounted, setMounted] = useState(open);
  useEffect(() => {
    if (open) {
      setMounted(true);
      return;
    }
    const t = setTimeout(() => setMounted(false), ms);
    return () => clearTimeout(t);
  }, [open, ms]);
  return { mounted: open || mounted, closing: !open && mounted };
}
