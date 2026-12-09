// Wygenerowane: trasa EN → widok wspólny dla obu języków
import { ClientsView, clientsMeta } from '@/views/Clients';

const L = 'en' as const;
export const metadata = clientsMeta(L);

export default function Page() {
  return <ClientsView locale={L} />;
}
