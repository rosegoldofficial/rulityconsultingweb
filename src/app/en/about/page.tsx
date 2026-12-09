// Wygenerowane: trasa EN → widok wspólny dla obu języków
import { AboutView, aboutMeta } from '@/views/About';

const L = 'en' as const;
export const metadata = aboutMeta(L);

export default function Page() {
  return <AboutView locale={L} />;
}
