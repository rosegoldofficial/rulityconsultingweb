import { asset } from '@/lib/site';

export function Logo({ variant = 'color', className = '' }: { variant?: 'color' | 'white'; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={asset(variant === 'white' ? '/brand/logo-white.svg' : '/brand/logo.svg')}
      alt="Rulity Consulting"
      width={175}
      height={48}
      className={className}
    />
  );
}

export function Sygnet({ variant = 'color', className = '', style }: { variant?: 'color' | 'white'; className?: string; style?: React.CSSProperties }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={asset(variant === 'white' ? '/brand/sygnet-white.svg' : '/brand/sygnet.svg')} alt="" aria-hidden className={className} style={style} />
  );
}
