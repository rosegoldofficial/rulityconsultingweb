// Wygenerowane: trasa PL → widok wspólny dla obu języków
import { TeamView, teamMeta } from '@/views/Team';

const L = 'pl' as const;
export const metadata = teamMeta(L);

export default function Page() {
  return <TeamView locale={L} />;
}
