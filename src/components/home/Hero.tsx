'use client';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { SplitWords } from '../motion/SplitWords';
import { Magnetic } from '../motion/Magnetic';
import { EuropeMap } from './EuropeMap';
import { Flag } from '../ui/Flag';
import { Icon, Arrow } from '../icons/Icon';
import { Sygnet } from '../ui/Logo';

const MARKETS = [
  { loc: 'w Niemczech', flag: 'niemcy' },
  { loc: 'we Francji', flag: 'francja' },
  { loc: 'we Włoszech', flag: 'wlochy' },
  { loc: 'w Hiszpanii', flag: 'hiszpania' },
  { loc: 'w Holandii', flag: 'holandia' },
  { loc: 'w Polsce', flag: 'polska' },
  { loc: 'w Czechach', flag: 'czechy' },
  { loc: 'w Austrii', flag: 'austria' },
  { loc: 'w Szwecji', flag: 'szwecja' },
  { loc: 'w Rumunii', flag: 'rumunia' },
];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const mapY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const sygnetRot = useTransform(scrollYProgress, [0, 1], [14.88, 30]);
  const [i, setI] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setI((v) => (v + 1) % MARKETS.length), 2200);
    return () => clearInterval(t);
  }, [reduce]);

  return (
    <section ref={ref} data-section="hero" className="bg-ink-gradient grain relative isolate overflow-hidden rounded-b-[40px] pb-40 pt-32 text-white md:rounded-b-[56px] lg:pb-48 lg:pt-40">
      <div className="grid-lines absolute inset-0" aria-hidden />
      {/* poświata */}
      <div aria-hidden className="absolute -left-40 top-20 size-[520px] rounded-full bg-blue/25 blur-[140px]" />
      <div aria-hidden className="absolute -right-20 bottom-0 size-[420px] rounded-full bg-kicker/15 blur-[120px]" />
      <motion.div aria-hidden style={{ rotate: sygnetRot }} className="pointer-events-none absolute -right-40 -top-32 hidden opacity-[0.05] lg:block">
        <Sygnet variant="white" className="h-[760px] w-auto" />
      </motion.div>

      <div className="relative mx-auto grid max-w-[1320px] items-center gap-12 px-6 lg:grid-cols-[1.15fr_1fr] lg:px-10">
        <motion.div style={{ y: textY }}>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}>
            <span className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/5 py-1.5 pl-1.5 pr-4 text-xs font-semibold backdrop-blur">
              <span className="rounded-full bg-blue px-2.5 py-1 text-[0.68rem] uppercase tracking-[0.14em]">Nowa odsłona</span>
              Kancelaria prawna dla e-commerce · Poznań
            </span>
          </motion.div>

          <h1 className="display mt-8 text-[clamp(2.6rem,4.9vw,4.5rem)] leading-[1.02]">
            <SplitWords text={'Prawo e-commerce,\nktóre *otwiera rynki.*'} accentClass="text-kicker italic" delay={0.15} />
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 text-lg text-ice md:text-xl"
          >
            <span>EPR, regulamin i ochrona marki</span>
            <span className="relative inline-flex h-10 min-w-[220px] items-center overflow-hidden rounded-full border border-white/15 bg-white/[0.06] pl-1.5 pr-4 backdrop-blur" aria-live="polite">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={i}
                  initial={{ y: 28, opacity: 0, filter: 'blur(4px)' }}
                  animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
                  exit={{ y: -28, opacity: 0, filter: 'blur(4px)' }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  className="inline-flex items-center gap-2.5 font-semibold text-white"
                >
                  <Flag code={MARKETS[i].flag} size={28} />
                  {MARKETS[i].loc}
                </motion.span>
              </AnimatePresence>
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-ice/90 md:text-lg"
          >
            Obsługujemy sklepy internetowe i sprzedawców na marketplace. Rejestrujemy EPR w <strong className="font-semibold text-white">27 krajach UE</strong>, przygotowujemy regulaminy na <strong className="font-semibold text-white">30 rynków</strong> i chronimy marki na Amazonie, Allegro, Kauflandzie i eMAG.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Magnetic>
              <Link href="/kontakt/" data-track="hero_consultation" className="group inline-flex items-center gap-3 rounded-full bg-blue py-2 pl-6 pr-2 font-semibold text-white shadow-[0_18px_50px_-15px_rgb(37_99_235/0.9)] transition-colors hover:bg-blue-600">
                Umów bezpłatną konsultację
                <span className="grid size-10 place-items-center rounded-full bg-white text-blue transition-transform duration-500 group-hover:rotate-[-45deg]">
                  <Arrow size={18} />
                </span>
              </Link>
            </Magnetic>
            <a href="#mapa" data-track="hero_map" className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-3.5 font-semibold text-white transition-colors hover:border-white/60">
              <Icon name="rynki-ue" size={20} fill="rgb(147 185 245 / 0.45)" />
              Sprawdź swój rynek
            </a>
          </motion.div>
        </motion.div>

        <motion.div style={{ y: mapY }} className="relative">
          <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.4, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}>
            <EuropeMap variant="dark" autoplay className="aspect-[10/9] w-full" />
          </motion.div>

          {/* pływające karty */}
          <FloatCard className="left-0 top-[6%] hidden sm:block" delay={1.2}>
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-xl bg-white/10">
                <Icon name="recykling" size={22} className="text-white" fill="rgb(147 185 245 / 0.5)" />
              </span>
              <div>
                <p className="text-xs text-ice">Rejestracje EPR</p>
                <p className="font-semibold">27 krajów UE</p>
              </div>
            </div>
          </FloatCard>
          <FloatCard className="bottom-[16%] right-0 hidden sm:block" delay={1.45} float={7}>
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-xl bg-blue">
                <Icon name="termin" size={22} className="text-white" fill="rgb(255 255 255 / 0.35)" />
              </span>
              <div>
                <p className="text-xs text-ice">Odpowiedź merytoryczna</p>
                <p className="font-semibold">do 24 h w pakiecie PRO</p>
              </div>
            </div>
          </FloatCard>
          <FloatCard className="-bottom-6 left-[8%] hidden max-w-[300px] md:block" delay={1.7} float={8}>
            <p className="text-sm leading-snug text-white/90">„Działania kancelarii przyczyniły się do ograniczenia skali naruszeń.”</p>
            <p className="mt-2 text-xs text-kicker">Referencja · KKS Lech Poznań S.A.</p>
          </FloatCard>
        </motion.div>
      </div>
    </section>
  );
}

function FloatCard({ children, className = '', delay = 1, float = 6 }: { children: React.ReactNode; className?: string; delay?: number; float?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
      className={`absolute z-10 ${className}`}
    >
      <div className="rounded-2xl border border-white/15 bg-white/[0.07] px-4 py-3.5 text-white shadow-[0_20px_60px_-20px_rgb(0_0_0/0.5)] backdrop-blur-xl" style={{ animation: `float ${float}s ease-in-out infinite` }}>
        {children}
      </div>
    </motion.div>
  );
}
