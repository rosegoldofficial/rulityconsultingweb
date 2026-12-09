'use client';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useMemo, useState } from 'react';
import { EUROPE_MAP, EPR, REGULAMINY } from '@/lib/content';
import { Flag } from '../ui/Flag';
import { track } from '@/lib/tracking';

type Variant = 'dark' | 'light';

const PALETTE: Record<Variant, { other: string; eu: string; active: string; hover: string; stroke: string; dot: string }> = {
  dark: { other: '#1f4566', eu: '#2f5b80', active: '#3f74a6', hover: '#93b9f5', stroke: '#1a3c58', dot: '#93b9f5' },
  light: { other: '#e4edf6', eu: '#c9dcee', active: '#a9c7e6', hover: '#2563eb', stroke: '#ffffff', dot: '#2563eb' },
};

/**
 * Interaktywna mapa Europy z design systemu (42 kształty).
 * Kraje z rejestracją EPR są podświetlone; najechanie pokazuje kartę z linkami.
 * Tryb „autoplay” podświetla kolejne kraje (hero).
 */
export function EuropeMap({ variant = 'dark', autoplay = false, interactive = true, focus: fixedFocus, className = '' }: { variant?: Variant; autoplay?: boolean; interactive?: boolean; focus?: number; className?: string }) {
  const c = PALETTE[variant];
  const reduce = useReducedMotion();
  const eprByIdx = useMemo(() => new Map(EPR.map((e) => [e.mapIdx, e])), []);
  const regByIdx = useMemo(() => new Map(REGULAMINY.map((e) => [e.mapIdx, e])), []);
  const activeIdx = useMemo(() => [...new Set([...eprByIdx.keys(), ...regByIdx.keys()])], [eprByIdx, regByIdx]);
  const [hover, setHover] = useState<number | null>(null);
  const [auto, setAuto] = useState<number | null>(fixedFocus ?? null);

  useEffect(() => {
    if (!autoplay || reduce) return;
    const order = [28, 29, 23, 5, 14, 12, 33, 40, 4, 10, 27, 11, 38, 30, 26, 24];
    let i = 0;
    setAuto(order[0]);
    const t = setInterval(() => {
      i = (i + 1) % order.length;
      setAuto(order[i]);
    }, 2200);
    return () => clearInterval(t);
  }, [autoplay, reduce]);

  const focus = hover ?? auto;
  const focusData = focus !== null ? EUROPE_MAP[focus] : null;
  const epr = focus !== null ? eprByIdx.get(focus) : undefined;
  const reg = focus !== null ? regByIdx.get(focus) : undefined;

  return (
    <div className={`relative ${className}`}>
      <svg viewBox="60 100 1000 900" className="h-full w-full" role="img" aria-label="Mapa Europy – kraje, w których prowadzimy rejestracje EPR i przygotowujemy regulaminy sklepów">
        <defs>
          <radialGradient id={`glow-${variant}`}>
            <stop offset="0%" stopColor={c.dot} stopOpacity="0.55" />
            <stop offset="100%" stopColor={c.dot} stopOpacity="0" />
          </radialGradient>
        </defs>
        {EUROPE_MAP.map((m, i) => {
          const isActive = activeIdx.includes(i);
          const isFocus = focus === i;
          const fill = isFocus ? c.hover : isActive ? c.active : m.eu ? c.eu : c.other;
          return (
            <motion.path
              key={m.id}
              d={m.d}
              transform={`translate(${m.tx},${m.ty})`}
              fill={fill}
              stroke={c.stroke}
              strokeWidth={1.5}
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1, fill }}
              transition={{ opacity: { duration: 0.8, delay: 0.2 + (i % 12) * 0.04 }, fill: { duration: 0.45 } }}
              style={{ cursor: interactive && isActive ? 'pointer' : 'default' }}
              onMouseEnter={() => interactive && isActive && setHover(i)}
              onMouseLeave={() => interactive && setHover(null)}
              onClick={() => interactive && isActive && track('map_country_click', { country: m.name })}
            >
              <title>{m.name}</title>
            </motion.path>
          );
        })}
        {/* pulsujące punkty nad aktywnymi krajami */}
        {activeIdx.map((i) => {
          const m = EUROPE_MAP[i];
          const isFocus = focus === i;
          return (
            <g key={`d-${i}`} pointerEvents="none">
              {isFocus && <circle cx={m.cx} cy={m.cy} r={46} fill={`url(#glow-${variant})`} />}
              <circle cx={m.cx} cy={m.cy} r={isFocus ? 5.5 : 3} fill={isFocus ? (variant === 'dark' ? '#fff' : '#1a3c58') : c.dot} opacity={isFocus ? 1 : 0.85} />
              {isFocus && !reduce && (
                <circle cx={m.cx} cy={m.cy} r={6} fill="none" stroke={variant === 'dark' ? '#fff' : '#2563eb'} strokeWidth={1.5} style={{ transformOrigin: `${m.cx}px ${m.cy}px`, animation: 'pulse-ring 1.8s var(--ease-out-expo) infinite' }} />
              )}
            </g>
          );
        })}
      </svg>

      <AnimatePresence mode="wait">
        {focusData && (epr || reg) && (
          <motion.div
            key={focus}
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className={`absolute z-10 w-[230px] rounded-2xl border p-4 shadow-2xl backdrop-blur-xl ${variant === 'dark' ? 'border-white/15 bg-ink-3/80 text-white' : 'border-ink/10 bg-white/90 text-ink'}`}
            style={{
              left: `${Math.min(70, Math.max(2, ((focusData.cx - 60) / 1000) * 100 + 3))}%`,
              top: `${Math.min(72, Math.max(2, ((focusData.cy - 100) / 900) * 100 - 22))}%`,
              pointerEvents: hover !== null ? 'auto' : 'none',
            }}
            onMouseEnter={() => setHover(focus)}
            onMouseLeave={() => setHover(null)}
          >
            <div className="flex items-center gap-2.5">
              <Flag code={(epr ?? reg)?.flag} size={26} />
              <p className="font-semibold">{focusData.name}</p>
            </div>
            <div className="mt-3 space-y-1.5 text-sm">
              {epr && (
                <Link href={`/epr/${epr.slug}/`} className={`flex items-center justify-between rounded-lg px-2.5 py-1.5 ${variant === 'dark' ? 'bg-white/5 hover:bg-white/10' : 'bg-paper hover:bg-ice'}`}>
                  Rejestracja EPR <span aria-hidden>→</span>
                </Link>
              )}
              {reg && (
                <Link href={`/regulamin-sklepu/${reg.slug}/`} className={`flex items-center justify-between rounded-lg px-2.5 py-1.5 ${variant === 'dark' ? 'bg-white/5 hover:bg-white/10' : 'bg-paper hover:bg-ice'}`}>
                  Regulamin sklepu <span aria-hidden>→</span>
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
