// Wygenerowane: trasa PL → widok wspólny dla obu języków
import HomeView, { meta } from '@/views/Home';

const L = 'pl' as const;
export const metadata = meta(L);

export default function Page() {
  return <HomeView locale={L} />;
}
