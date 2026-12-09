// Wygenerowane: trasa EN → widok wspólny dla obu języków
import { PillarView, pillarMeta, pillarParams } from '@/views/Offer';

const L = 'en' as const;
type Params = { params: Promise<{ pillar: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return pillarParams(L);
}
export async function generateMetadata({ params }: Params) {
  const p = await params;
  return pillarMeta(L, p.pillar);
}
export default async function Page({ params }: Params) {
  const p = await params;
  return <PillarView locale={L} slug={p.pillar} />;
}
