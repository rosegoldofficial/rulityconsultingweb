import { LegalPage } from '@/components/page/LegalPage';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({ title: 'Regulamin serwisu', path: '/regulamin/', canonicalSource: 'https://rulity.pl/regulamin/' });
export default function Page() {
  return <LegalPage k="regulamin" title="Regulamin" path="/regulamin/" />;
}
