// Wygenerowane: trasa EN → widok wspólny dla obu języków
import { OfferView, offerMeta } from '@/views/Offer';

const L = 'en' as const;
export const metadata = offerMeta(L);

export default function Page() {
  return <OfferView locale={L} />;
}
