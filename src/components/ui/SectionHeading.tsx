import type { ReactNode } from 'react';
import { Kicker } from './Button';
import { Reveal } from '../motion/Reveal';
import { Rich, noPeriod } from './Rich';

/** Nagłówek sekcji: kicker (MODERN) + numer i szeryfowy tytuł (OFFICIAL). */
export function SectionHeading({
  kicker,
  title,
  lead,
  number,
  dark = false,
  align = 'left',
  className = '',
  aside,
}: {
  kicker?: string;
  title: ReactNode | string;
  lead?: ReactNode | string;
  number?: string;
  dark?: boolean;
  align?: 'left' | 'center';
  className?: string;
  aside?: ReactNode;
}) {
  return (
    <div className={`flex flex-col gap-8 md:flex-row md:items-end md:justify-between ${align === 'center' ? 'items-center text-center md:flex-col md:items-center' : ''} ${className}`}>
      <div className={`max-w-3xl ${align === 'center' ? 'mx-auto' : ''}`}>
        <Reveal>
          <div className={`flex items-center gap-4 ${align === 'center' ? 'justify-center' : ''}`}>
            {kicker && <Kicker tone={dark ? 'light' : 'blue'}>{kicker}</Kicker>}
          </div>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className={`display mt-5 text-balance text-[clamp(2.1rem,4.6vw,3.9rem)] ${dark ? 'text-white' : 'text-ink'}`}>{typeof title === 'string' ? <Rich text={noPeriod(title)} accent={dark ? 'text-kicker not-italic' : 'text-blue not-italic'} /> : title}</h2>
        </Reveal>
        {lead && (
          <Reveal delay={0.1}>
            <p className={`mt-6 max-w-2xl text-pretty text-lg leading-relaxed ${dark ? 'text-ice' : 'text-muted'} ${align === 'center' ? 'mx-auto' : ''}`}>{lead}</p>
          </Reveal>
        )}
      </div>
      {aside && <Reveal delay={0.15}>{aside}</Reveal>}
    </div>
  );
}
