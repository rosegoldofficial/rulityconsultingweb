// Wygenerowane: trasa EN → widok wspólny dla obu języków
import { CareersView, careersMeta } from '@/views/Careers';

const L = 'en' as const;
export const metadata = careersMeta(L);

export default function Page() {
  return <CareersView locale={L} />;
}
