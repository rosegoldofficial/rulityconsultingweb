// Wygenerowane: trasa EN → widok wspólny dla obu języków
import { EprCheckView, eprCheckMeta } from '@/views/EprCheck';

const L = 'en' as const;
export const metadata = eprCheckMeta(L);

export default function Page() {
  return <EprCheckView locale={L} />;
}
