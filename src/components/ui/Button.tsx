import Link from 'next/link';
import type { ReactNode } from 'react';
import { Arrow } from '../icons/Icon';

type Variant = 'primary' | 'light' | 'ghost' | 'ghost-light' | 'ink';

const styles: Record<Variant, string> = {
  primary: 'bg-blue text-white hover:bg-blue-600 shadow-[0_10px_30px_-10px_rgb(37_99_235/0.7)]',
  ink: 'bg-ink text-white hover:bg-ink-3',
  light: 'bg-white text-ink hover:bg-paper',
  ghost: 'border border-ink/15 text-ink hover:border-ink/40 hover:bg-white',
  'ghost-light': 'border border-white/25 text-white hover:border-white/80 hover:bg-white/5',
};

export function Button({
  href,
  children,
  variant = 'primary',
  className = '',
  arrow = true,
  track,
  external,
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  arrow?: boolean;
  /** Nazwa zdarzenia CTA wysyłana do dataLayer (atrybut data-track). */
  track?: string;
  external?: boolean;
}) {
  const cls = `group inline-flex items-center gap-3 rounded-full px-6 py-3.5 text-[0.95rem] font-semibold tracking-[-0.005em] transition-all duration-300 ${styles[variant]} ${className}`;
  const inner = (
    <>
      <span>{children}</span>
      {arrow && (
        <span className="relative grid size-6 place-items-center overflow-hidden rounded-full bg-white/15">
          <Arrow size={14} className="transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-6" />
          <Arrow size={14} className="absolute -translate-x-6 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-0" />
        </span>
      )}
    </>
  );
  if (external || /^(https?:|mailto:|tel:)/.test(href)) {
    return (
      <a href={href} className={cls} data-track={track} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noopener' : undefined}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} data-track={track}>
      {inner}
    </Link>
  );
}

export function Pill({ children, tone = 'light', className = '' }: { children: ReactNode; tone?: 'light' | 'dark' | 'blue'; className?: string }) {
  const t = {
    light: 'border-ink/10 bg-white/80 text-ink',
    dark: 'border-white/15 bg-white/5 text-white',
    blue: 'border-blue/15 bg-blue/5 text-blue',
  }[tone];
  return <span className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold backdrop-blur ${t} ${className}`}>{children}</span>;
}

export function Kicker({ children, tone = 'blue', className = '' }: { children: ReactNode; tone?: 'blue' | 'light' | 'muted'; className?: string }) {
  const c = { blue: 'text-blue', light: 'text-kicker', muted: 'text-muted' }[tone];
  return (
    <p className={`kicker flex items-center gap-3 ${c} ${className}`}>
      <span className="inline-block size-[7px] rounded-[2px] bg-current" aria-hidden />
      {children}
    </p>
  );
}
