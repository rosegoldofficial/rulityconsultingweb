// Wygenerowane: trasa PL → widok wspólny dla obu języków
import { CookiesView, cookiesMeta } from '@/views/Legal';

const L = 'pl' as const;
export const metadata = cookiesMeta(L);

export default function Page() {
  return <CookiesView locale={L} />;
}
