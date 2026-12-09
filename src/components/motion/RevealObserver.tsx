'use client';
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

/**
 * Jeden obserwator dla całej strony: oznacza [data-reveal] i [data-stagger] atrybutem data-in,
 * gdy wchodzą w widok, a dzieciom [data-si] nadaje kolejność (--si) do opóźnień.
 * Nowe elementy (zmiana podstrony, zakładki) wyłapuje MutationObserver.
 */
export function RevealObserver() {
  const pathname = usePathname();
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            const el = e.target as HTMLElement;
            el.setAttribute('data-in', '');
            io.unobserve(el);
            const n = el.hasAttribute('data-stagger') ? el.querySelectorAll(':scope > [data-si]').length : 0;
            const delay = parseFloat(el.style.getPropertyValue('--rd') || '0') * 1000;
            setTimeout(() => el.setAttribute('data-done', ''), 1000 + delay + n * 80);
          }
        }
      },
      { rootMargin: '0px 0px -10% 0px' },
    );
    const scan = (root: ParentNode) => {
      root.querySelectorAll<HTMLElement>('[data-reveal]:not([data-in]), [data-stagger]:not([data-in])').forEach((el) => {
        if (el.hasAttribute('data-stagger')) {
          let i = 0;
          for (const ch of Array.from(el.children)) if (ch.hasAttribute('data-si')) (ch as HTMLElement).style.setProperty('--si', String(i++));
        }
        io.observe(el);
      });
    };
    scan(document);
    const mo = new MutationObserver((list) => {
      for (const m of list) m.addedNodes.forEach((n) => n.nodeType === 1 && scan(n as Element));
    });
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, [pathname]);
  return null;
}
