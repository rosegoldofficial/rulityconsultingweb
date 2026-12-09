// Wygenerowane: trasa EN → widok wspólny dla obu języków
import { ServiceDetail, serviceMeta, serviceParams } from '@/views/Services';

const L = 'en' as const;
type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return serviceParams(L);
}
export async function generateMetadata({ params }: Params) {
  const p = await params;
  return serviceMeta(L, p.slug);
}
export default async function Page({ params }: Params) {
  const p = await params;
  return <ServiceDetail locale={L} slug={p.slug} />;
}
