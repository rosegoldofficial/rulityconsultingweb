// Wygenerowane: trasa PL → widok wspólny dla obu języków
import { ContactView, contactMeta } from '@/views/Contact';

const L = 'pl' as const;
export const metadata = contactMeta(L);

export default function Page() {
  return <ContactView locale={L} />;
}
