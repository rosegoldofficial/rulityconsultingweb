import { asset } from '@/lib/site';

export function Flag({ code, size = 28, className = '', alt = '' }: { code: string | null | undefined; size?: number; className?: string; alt?: string }) {
  if (!code) {
    return <span className={`inline-block rounded-full bg-ice ${className}`} style={{ width: size, height: size }} aria-hidden />;
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={asset(`/flags/${code}.svg`)} width={size} height={size} alt={alt} className={`inline-block shrink-0 ${className}`} loading="lazy" decoding="async" />
  );
}
