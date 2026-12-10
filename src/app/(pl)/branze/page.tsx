// Wygenerowane: trasa PL → widok wspólny dla obu języków
import { IndustriesView, industriesMeta } from '@/views/Industries';

const L = 'pl' as const;
export const metadata = industriesMeta(L);

export default function Page() {
  return <IndustriesView locale={L} />;
}
