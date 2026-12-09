'use client';
import { motion, useReducedMotion } from 'motion/react';

/** Tytuł pojawiający się słowo po słowie (maska + przesunięcie). Fragment w *gwiazdkach* = akcent. */
export function SplitWords({ text, className = '', delay = 0, accentClass = 'text-blue italic' }: { text: string; className?: string; delay?: number; accentClass?: string }) {
  const reduce = useReducedMotion();
  const tokens = text.split(/(\*[^*]+\*|\n)/).filter(Boolean);
  let i = 0;
  return (
    <span className={className}>
      {tokens.map((tok, ti) => {
        if (tok === '\n') return <br key={ti} />;
        const accent = tok.startsWith('*');
        const words = (accent ? tok.slice(1, -1) : tok).split(/(\s+)/);
        return words.map((w, wi) => {
          if (/^\s+$/.test(w)) return <span key={`${ti}-${wi}`}> </span>;
          if (!w) return null;
          const idx = i++;
          return (
            <span key={`${ti}-${wi}`} className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom">
              <motion.span
                className={`inline-block will-change-transform ${accent ? accentClass : ''}`}
                initial={reduce ? false : { y: '110%', rotate: 2 }}
                animate={{ y: '0%', rotate: 0 }}
                transition={{ duration: 1.05, delay: delay + idx * 0.055, ease: [0.16, 1, 0.3, 1] }}
              >
                {w}
              </motion.span>
            </span>
          );
        });
      })}
    </span>
  );
}
