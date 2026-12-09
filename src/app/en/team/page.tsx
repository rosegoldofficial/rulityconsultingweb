// Wygenerowane: trasa EN → widok wspólny dla obu języków
import { TeamView, teamMeta } from '@/views/Team';

const L = 'en' as const;
export const metadata = teamMeta(L);

export default function Page() {
  return <TeamView locale={L} />;
}
