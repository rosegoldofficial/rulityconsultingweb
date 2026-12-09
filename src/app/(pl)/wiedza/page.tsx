// Wygenerowane: trasa PL → widok wspólny dla obu języków
import { InsightsView, insightsMeta } from '@/views/Insights';

const L = 'pl' as const;
export const metadata = insightsMeta(L);

export default function Page() {
  return <InsightsView locale={L} />;
}
