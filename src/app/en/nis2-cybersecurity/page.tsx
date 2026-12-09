// Wygenerowane: trasa EN → widok wspólny dla obu języków
import { Nis2View, nis2Meta } from '@/views/Nis2';

const L = 'en' as const;
export const metadata = nis2Meta(L);

export default function Page() {
  return <Nis2View locale={L} />;
}
