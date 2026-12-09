// Wygenerowane: trasa EN → widok wspólny dla obu języków
import { ServicesHub, hubMeta } from '@/views/Services';

const L = 'en' as const;
export const metadata = hubMeta(L);

export default function Page() {
  return <ServicesHub locale={L} />;
}
