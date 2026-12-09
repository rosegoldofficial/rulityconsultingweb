// Wygenerowane: trasa PL → widok wspólny dla obu języków
import { PartnersView, partnersMeta } from '@/views/Partners';

const L = 'pl' as const;
export const metadata = partnersMeta(L);

export default function Page() {
  return <PartnersView locale={L} />;
}
