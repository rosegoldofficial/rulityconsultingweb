// Wygenerowane: trasa PL → widok wspólny dla obu języków
import { DocView, docMeta } from '@/views/Legal';

const L = 'pl' as const;
export const metadata = docMeta(L, 'polityka-prywatnosci');

export default function Page() {
  return <DocView locale={L} which="polityka-prywatnosci" />;
}
