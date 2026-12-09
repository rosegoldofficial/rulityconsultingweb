import { LegalPage } from '@/components/page/LegalPage';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({ title: 'Polityka prywatności', path: '/polityka-prywatnosci/', canonicalSource: 'https://rulity.pl/polityka-prywatnosci/' });
export default function Page() {
  return <LegalPage k="polityka-prywatnosci" title="Polityka prywatności" path="/polityka-prywatnosci/" />;
}
