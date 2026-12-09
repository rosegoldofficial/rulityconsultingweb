// Wygenerowane: trasa EN → widok wspólny dla obu języków
import { DocView, docMeta } from '@/views/Legal';

const L = 'en' as const;
export const metadata = docMeta(L, 'polityka-prywatnosci');

export default function Page() {
  return <DocView locale={L} which="polityka-prywatnosci" />;
}
