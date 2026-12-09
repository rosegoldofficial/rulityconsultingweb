// Wygenerowane: trasa PL → widok wspólny dla obu języków
import { CountryHubView, countryHubMeta } from '@/views/Countries';

const L = 'pl' as const;
export const metadata = countryHubMeta('regulamin', L);

export default function Page() {
  return <CountryHubView kind="regulamin" locale={L} />;
}
