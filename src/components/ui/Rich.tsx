import { Fragment } from 'react';

/** Tekst z prostym formatowaniem z CMS: *akcent* (kursywa w kolorze) i **pogrubienie**. */
/** Polska typografia: jednoliterowe spójniki i przyimki (a, i, o, u, w, z) nie zostają na końcu linii. */
export const fixOrphans = (t: string) => t.replace(/(^|[\s(„"])([aiouwzAIOUWZ]) /g, '$1$2\u00a0');

export function Rich({ text, accent = 'text-blue', strong = 'font-semibold text-current' }: { text: string; accent?: string; strong?: string }) {
  const parts = fixOrphans(text).split(/(\*\*[^*]+\*\*|\*[^*]+\*|\n)/).filter(Boolean);
  return (
    <>
      {parts.map((p, i) => {
        if (p === '\n') return <br key={i} />;
        if (p.startsWith('**')) return <strong key={i} className={strong}>{p.slice(2, -2)}</strong>;
        if (p.startsWith('*')) return <em key={i} className={accent}>{p.slice(1, -1)}</em>;
        return <Fragment key={i}>{p}</Fragment>;
      })}
    </>
  );
}

/** Nagłówki bez kropki na końcu (także przed zamykającą gwiazdką akcentu): „…rynki.*” → „…rynki*”. */
export const noPeriod = (t: string) => t.replace(/\.(\*?)\s*$/, '$1');
