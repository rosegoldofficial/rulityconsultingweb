import Link from 'next/link';
import { HeroRotator, Parallax } from './HeroIslands';
import { SplitWords } from '../motion/SplitWords';
import { Magnetic } from '../motion/Magnetic';
import type { MapCountry } from './EuropeMap';
import { LazyMap } from './LazyMap';
import { Rich } from '../ui/Rich';
import type { Locale } from '@/i18n/config';
import { href } from '@/i18n/config';
import { Flag } from '../ui/Flag';
import { Icon, Arrow } from '../icons/Icon';
import { Sygnet } from '../ui/Logo';

export type HeroData = { badge: string; tagline: string; title: string; rotatorPrefix: string; markets: string[]; lead: string; cta: string; ctaSecondary: string; cards: string[] };

export function Hero({ data, countries, locale }: { data: HeroData; countries: MapCountry[]; locale: Locale }) {
  const MARKETS = data.markets.map((m) => {
    const [loc, flag] = m.split('|');
    return { loc, flag };
  });
  const cards = data.cards.map((c) => c.split('|'));
  return (
    <section data-section="hero" className="bg-ink-gradient grain relative isolate overflow-hidden rounded-b-[40px] pb-40 pt-32 text-white md:rounded-b-[56px] lg:pb-48 lg:pt-40">
      <div className="grid-lines absolute inset-0" aria-hidden />
      {/* poświata */}
      <div aria-hidden className="absolute -left-40 top-20 size-[520px] rounded-full bg-[radial-gradient(closest-side,rgb(37_99_235/0.40),transparent)] scale-150" />
      <div aria-hidden className="absolute -right-20 bottom-0 size-[420px] rounded-full bg-[radial-gradient(closest-side,rgb(147_185_245/0.24),transparent)] scale-150" />
      <Parallax rotate={[14.88, 30]} style={{ transform: 'rotate(14.88deg)' }} className="pointer-events-none absolute -right-40 -top-32 hidden opacity-[0.05] lg:block">
        <Sygnet variant="white" className="h-[760px] w-auto" />
      </Parallax>

      <div className="relative mx-auto grid max-w-[1320px] items-center gap-12 px-6 lg:grid-cols-[1.15fr_1fr] lg:px-10">
        <Parallax y={-60}>
          <div className="anim-rise">
            <span className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/5 py-1.5 pl-1.5 pr-4 text-xs font-semibold backdrop-blur">
              <span className="rounded-full bg-blue px-2.5 py-1 text-[0.68rem] uppercase tracking-[0.14em]">{data.badge}</span>
              {data.tagline}
            </span>
          </div>

          <h1 className="display mt-8 text-[clamp(2.5rem,4.4vw,4.15rem)] leading-[1.03]">
            <SplitWords text={data.title} accentClass="text-kicker italic" delay={0.15} />
          </h1>

          <div
            style={{ animationDelay: '0.5s' }}
            className="anim-rise mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 text-lg text-ice md:text-xl"
          >
            <span>{data.rotatorPrefix}</span>
            <HeroRotator markets={MARKETS} />
          </div>

          <p
            style={{ animationDelay: '0.6s' }}
            className="anim-lift mt-6 max-w-xl text-pretty text-base leading-relaxed text-ice/90 md:text-lg"
          >
            <Rich text={data.lead} strong="font-semibold text-white" />
          </p>

          <div
            style={{ animationDelay: '0.75s' }}
            className="anim-rise mt-10 flex flex-wrap items-center gap-4"
          >
            <Magnetic>
              <Link href={href(locale, 'contact')} data-track="hero_consultation" className="group inline-flex items-center gap-3 rounded-full bg-blue py-2 pl-6 pr-2 font-semibold text-white shadow-[0_18px_50px_-15px_rgb(37_99_235/0.9)] transition-colors hover:bg-blue-600">
                {data.cta}
                <span className="grid size-10 place-items-center rounded-full bg-white text-blue transition-transform duration-500 group-hover:rotate-[-45deg]">
                  <Arrow size={18} />
                </span>
              </Link>
            </Magnetic>
            <a href="#mapa" data-track="hero_map" className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-3.5 font-semibold text-white transition-colors hover:border-white/60">
              <Icon name="rynki-ue" size={20} fill="rgb(147 185 245 / 0.45)" />
              {data.ctaSecondary}
            </a>
          </div>
        </Parallax>

        <Parallax y={120} className="relative">
          <div className="anim-rise peer" style={{ animationDuration: '1.4s', animationDelay: '0.3s' }}>
            <LazyMap eager countries={countries} variant="dark" autoplay autoTip={false} className="aspect-[10/9] w-full" />
          </div>

          {/* pływające karty */}
          <FloatCard className="left-0 top-[6%] hidden sm:block" delay={1.2}>
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-xl bg-white/10">
                <Icon name="recykling" size={22} className="text-white" fill="rgb(147 185 245 / 0.5)" />
              </span>
              <div>
                <p className="text-xs text-ice">{cards[0]?.[0]}</p>
                <p className="font-semibold">{cards[0]?.[1]}</p>
              </div>
            </div>
          </FloatCard>
          <FloatCard className="bottom-[16%] right-0 hidden sm:block" delay={1.45} float={7}>
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-xl bg-blue">
                <Icon name="termin" size={22} className="text-white" fill="rgb(255 255 255 / 0.35)" />
              </span>
              <div>
                <p className="text-xs text-ice">{cards[1]?.[0]}</p>
                <p className="font-semibold">{cards[1]?.[1]}</p>
              </div>
            </div>
          </FloatCard>
          <FloatCard className="-bottom-6 left-[8%] hidden max-w-[300px] md:block" delay={1.7} float={8}>
            <p className="text-sm leading-snug text-white/90">{cards[2]?.[0]}</p>
            <p className="mt-2 text-xs text-kicker">{cards[2]?.[1]}</p>
          </FloatCard>
        </Parallax>
      </div>
    </section>
  );
}

function FloatCard({ children, className = '', delay = 1, float = 6 }: { children: React.ReactNode; className?: string; delay?: number; float?: number }) {
  return (
    <div style={{ animationDelay: `${delay}s` }} className={`anim-pop absolute z-10 transition-opacity duration-300 peer-hover:pointer-events-none peer-hover:opacity-0 peer-focus-within:opacity-0 ${className}`}>
      <div className="rounded-2xl border border-white/15 bg-white/[0.07] px-4 py-3.5 text-white shadow-[0_20px_60px_-20px_rgb(0_0_0/0.5)] backdrop-blur-xl" style={{ animation: `float ${float}s ease-in-out infinite` }}>
        {children}
      </div>
    </div>
  );
}
