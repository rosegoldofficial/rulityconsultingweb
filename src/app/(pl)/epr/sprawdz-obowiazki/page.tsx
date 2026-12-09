// Wygenerowane: trasa PL → widok wspólny dla obu języków
import { EprCheckView, eprCheckMeta } from '@/views/EprCheck';

const L = 'pl' as const;
export const metadata = eprCheckMeta(L);

export default function Page() {
  return <EprCheckView locale={L} />;
}
