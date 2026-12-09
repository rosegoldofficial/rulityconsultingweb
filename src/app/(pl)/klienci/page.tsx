// Wygenerowane: trasa PL → widok wspólny dla obu języków
import { ClientsView, clientsMeta } from '@/views/Clients';

const L = 'pl' as const;
export const metadata = clientsMeta(L);

export default function Page() {
  return <ClientsView locale={L} />;
}
