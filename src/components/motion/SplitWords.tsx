import { fixOrphans, noPeriod } from '../ui/Rich';
/**
 * Tytuł pojawiający się słowo po słowie (maska + przesunięcie, czysty CSS – tekst widoczny bez JS).
 * Fragment w *gwiazdkach* = akcent.
 */
export function SplitWords({ text, className = '', delay = 0, accentClass = 'text-blue italic' }: { text: string; className?: string; delay?: number; accentClass?: string }) {
  const tokens = fixOrphans(noPeriod(text)).split(/(\*[^*]+\*|\n)/).filter(Boolean);
  let i = 0;
  return (
    <span className={className}>
      {tokens.map((tok, ti) => {
        if (tok === '\n') return <br key={ti} />;
        const accent = tok.startsWith('*');
        const words = (accent ? tok.slice(1, -1) : tok).split(/([ \t\n]+)/);
        return words.map((w, wi) => {
          if (/^\s+$/.test(w)) return <span key={`${ti}-${wi}`}> </span>;
          if (!w) return null;
          const idx = i++;
          return (
            <span key={`${ti}-${wi}`} className={`-mb-[0.12em] inline-block overflow-hidden pb-[0.12em] align-bottom ${accent ? "-mr-[0.14em] pr-[0.14em]" : ""}`}>
              <span className={`anim-word inline-block ${accent ? accentClass : ''}`} style={{ animationDelay: `${(delay + idx * 0.055).toFixed(3)}s` }}>
                {w}
              </span>
            </span>
          );
        });
      })}
    </span>
  );
}
