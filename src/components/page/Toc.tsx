'use client';
import { useEffect, useState } from 'react';

export function Toc({ items, label }: { items: { id: string; text: string }[]; label: string }) {
  const [active, setActive] = useState(items[0]?.id);
  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (vis[0]) setActive(vis[0].target.id);
      },
      { rootMargin: '-20% 0px -70% 0px' },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [items]);
  return (
    <nav aria-label={label}>
      <p className="kicker text-muted">{label}</p>
      <ol className="mt-5 space-y-1 border-l border-ice">
        {items.map((it, i) => (
          <li key={it.id}>
            <a
              href={`#${it.id}`}
              className={`-ml-px block border-l-2 py-1.5 pl-4 text-sm leading-snug transition-colors ${active === it.id ? 'border-blue font-semibold text-ink' : 'border-transparent text-muted hover:text-ink'}`}
            >
              <span className="mr-2 font-serif text-xs text-muted">{String(i + 1).padStart(2, '0')}</span>
              {it.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
