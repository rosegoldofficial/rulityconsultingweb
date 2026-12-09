// Wygenerowane: trasa EN → widok wspólny dla obu języków
import { CookiesView, cookiesMeta } from '@/views/Legal';

const L = 'en' as const;
export const metadata = cookiesMeta(L);

export default function Page() {
  return <CookiesView locale={L} />;
}
