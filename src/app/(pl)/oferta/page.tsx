// Wygenerowane: trasa PL → widok wspólny dla obu języków
import { OfferView, offerMeta } from '@/views/Offer';

const L = 'pl' as const;
export const metadata = offerMeta(L);

export default function Page() {
  return <OfferView locale={L} />;
}
