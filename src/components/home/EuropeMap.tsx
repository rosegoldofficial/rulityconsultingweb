'use client';
import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import mapRaw from '@/data/europe-map.json';
import { useLocale } from '@/i18n/useLocale';
import { ui } from '@/i18n/ui';

type MapShape = { id: string; name: string; eu: boolean; d: string; tx: number; ty: number; cx: number; cy: number };
const EUROPE_MAP = mapRaw as MapShape[];
export type MapCountry = { mapIdx: number; name: string; flag: string | null; epr?: string; reg?: string };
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
export function EuropeMap({ countries, variant = 'dark', autoplay = false, interactive = true, focus: fixedFocus, autoTip = true, syncHero = false, fadeEdges = false, className = '' }: { countries: MapCountry[]; variant?: Variant; autoplay?: boolean; interactive?: boolean; focus?: number; autoTip?: boolean; syncHero?: boolean; fadeEdges?: boolean; className?: string }) {
  const t = ui(useLocale()).section;
  const c = PALETTE[variant];
  const [reduce, setReduce] = useState(false);
  useEffect(() => setReduce(matchMedia('(prefers-reduced-motion: reduce)').matches), []);
  const byIdx = useMemo(() => new Map(countries.map((c) => [c.mapIdx, c])), [countries]);
  const activeIdx = useMemo(() => [...byIdx.keys()], [byIdx]);
  const [hover, setHover] = useState<number | null>(null);
  const router = useRouter();
  const [auto, setAuto] = useState<number | null>(fixedFocus ?? null);

  // Hero: podświetlany kraj = kraj w rotatorze obok tytułu (zdarzenie „rc-hero-market” z HeroRotator).
  useEffect(() => {
    if (!syncHero) return;
    const apply = (flag?: string) => {
      const c = countries.find((x) => x.flag === flag);
      if (c) setAuto(c.mapIdx);
    };
    apply((window as unknown as { __rcHeroMarket?: string }).__rcHeroMarket);
    const on = (e: Event) => apply((e as CustomEvent<{ flag: string }>).detail.flag);
    addEventListener('rc-hero-market', on);
    return () => removeEventListener('rc-hero-market', on);
  }, [syncHero, countries]);

  useEffect(() => {
    if (!autoplay || reduce || syncHero) return;
    const order = [28, 29, 23, 5, 14, 12, 33, 40, 4, 10, 27, 11, 38, 30, 26, 24];
    let i = 0;
    setAuto(order[0]);
    const t = setInterval(() => {
      i = (i + 1) % order.length;
      setAuto(order[i]);
    }, 2200);
    return () => clearInterval(t);
  }, [autoplay, reduce, syncHero]);

  const focus = hover ?? auto;
  const focusData = focus !== null ? EUROPE_MAP[focus] : null;
  const cur = focus !== null ? byIdx.get(focus) : undefined;
  const epr = cur?.epr;
  const reg = cur?.reg;

  return (
    <div className={`relative ${className}`}>
      <svg
        viewBox="60 100 1000 900"
        className="h-full w-full"
        role={interactive ? 'group' : 'img'}
        aria-label={t.mapAria}
        style={
          fadeEdges
            ? {
                // miękkie wygaszenie prawej i górnej krawędzi (ucięte kontury Rosji i Skandynawii)
                maskImage: 'linear-gradient(to left, transparent 0%, #000 16%), linear-gradient(to bottom, transparent 0%, #000 12%)',
                WebkitMaskImage: 'linear-gradient(to left, transparent 0%, #000 16%), linear-gradient(to bottom, transparent 0%, #000 12%)',
                maskComposite: 'intersect',
                WebkitMaskComposite: 'source-in',
              }
            : undefined
        }
      >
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
            <path
              key={m.id}
              d={m.d}
              transform={`translate(${m.tx},${m.ty})`}
              fill={fill}
              stroke={c.stroke}
              strokeWidth={1.5}
              style={{ cursor: interactive && isActive ? 'pointer' : 'default', transition: 'fill 0.45s ease' }}
              onMouseEnter={() => interactive && isActive && setHover(i)}
              onMouseLeave={() => interactive && setHover(null)}
              onClick={() => interactive && isActive && track('map_country_click', { country: byIdx.get(i)?.name ?? m.name })}
              {...(interactive && isActive
                ? {
                    tabIndex: 0,
                    role: 'link',
                    'aria-label': `${byIdx.get(i)?.name ?? m.name} – ${t.eprRegistration}`,
                    className: 'map-country',
                    onFocus: () => setHover(i),
                    onBlur: () => setHover(null),
                    onKeyDown: (e: React.KeyboardEvent) => {
                      const target = byIdx.get(i)?.epr ?? byIdx.get(i)?.reg;
                      if ((e.key === 'Enter' || e.key === ' ') && target) {
                        e.preventDefault();
                        track('map_country_click', { country: byIdx.get(i)?.name ?? m.name, method: 'keyboard' });
                        router.push(target);
                      }
                    },
                  }
                : { 'aria-hidden': true })}
            >
              <title>{byIdx.get(i)?.name ?? m.name}</title>
            </path>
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
            </g>
          );
        })}
      </svg>

      {/* pulsujący pierścień jako osobna warstwa HTML (animacja na GPU, bez przerysowywania całej mapy SVG) */}
      {focusData && !reduce && (
        <span
          key={`pulse-${focus}`}
          aria-hidden
          className="pointer-events-none absolute size-[1.3%] min-h-2 min-w-2 -translate-x-1/2 -translate-y-1/2 rounded-full border-[1.5px] will-change-transform"
          style={{
            left: `${((focusData.cx - 60) / 1000) * 100}%`,
            top: `${((focusData.cy - 100) / 900) * 100}%`,
            borderColor: variant === 'dark' ? '#fff' : '#2563eb',
            animation: 'pulse-ring-html 1.8s var(--ease-out-expo) infinite',
          }}
        />
      )}
      {focusData && (epr || reg) && (autoTip || hover !== null) && (
          <div
            key={focus}
            className={`a-enter absolute z-10 w-[230px] rounded-2xl border p-4 shadow-2xl backdrop-blur-md ${variant === 'dark' ? 'border-white/15 bg-ink-3/80 text-white' : 'border-ink/10 bg-white/90 text-ink'}`}
            style={{
              left: `${Math.min(70, Math.max(2, ((focusData.cx - 60) / 1000) * 100 + 3))}%`,
              top: `${Math.min(72, Math.max(2, ((focusData.cy - 100) / 900) * 100 - 22))}%`,
              pointerEvents: hover !== null ? 'auto' : 'none',
              ['--ay' as string]: '8px',
              ['--ab' as string]: '0px',
              ['--ad' as string]: '0.35s',
            }}
            onMouseEnter={() => setHover(focus)}
            onMouseLeave={() => setHover(null)}
          >
            <div className="flex items-center gap-2.5">
              <Flag code={cur?.flag} size={26} />
              <p className="font-semibold">{cur?.name ?? focusData.name}</p>
            </div>
            <div className="mt-3 space-y-1.5 text-sm">
              {epr && (
                <Link href={epr} className={`flex items-center justify-between rounded-lg px-2.5 py-1.5 ${variant === 'dark' ? 'bg-white/5 hover:bg-white/10' : 'bg-paper hover:bg-ice'}`}>
                  {t.eprRegistration} <span aria-hidden>→</span>
                </Link>
              )}
              {reg && (
                <Link href={reg} className={`flex items-center justify-between rounded-lg px-2.5 py-1.5 ${variant === 'dark' ? 'bg-white/5 hover:bg-white/10' : 'bg-paper hover:bg-ice'}`}>
                  {t.storeTerms} <span aria-hidden>→</span>
                </Link>
              )}
            </div>
          </div>
      )}
    </div>
  );
}
