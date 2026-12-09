import { ICONS, type IconName } from './data';

type Props = {
  name: IconName | string;
  size?: number;
  className?: string;
  /** Kolor wypełnienia duotone (domyślnie #93b9f5). Kolor linii = currentColor. */
  fill?: string;
  title?: string;
};

export function Icon({ name, size = 24, className, fill, title }: Props) {
  const inner = (ICONS as Record<string, string>)[name];
  if (!inner) return null;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 256 256"
      fill="currentColor"
      className={className}
      style={fill ? ({ ['--icon-fill' as string]: fill } as React.CSSProperties) : undefined}
      aria-hidden={title ? undefined : true}
      role={title ? 'img' : undefined}
      dangerouslySetInnerHTML={{ __html: (title ? `<title>${title}</title>` : '') + inner.replaceAll('fill="#1a3c58"', '') }}
    />
  );
}

export function Arrow({ className = '', size = 18 }: { className?: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ArrowUpRight({ className = '', size = 18 }: { className?: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path d="M7 17L17 7M9 7h8v8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
