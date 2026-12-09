// Wygenerowane: trasa EN → widok wspólny dla obu języków
import { ReferenceView, referenceMeta, referenceParams } from '@/views/Clients';

const L = 'en' as const;
type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return referenceParams(L);
}
export async function generateMetadata({ params }: Params) {
  const p = await params;
  return referenceMeta(L, p.slug);
}
export default async function Page({ params }: Params) {
  const p = await params;
  return <ReferenceView locale={L} slug={p.slug} />;
}
