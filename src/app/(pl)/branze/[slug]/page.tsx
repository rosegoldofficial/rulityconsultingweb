// Wygenerowane: trasa PL → widok wspólny dla obu języków
import { IndustryView, industryMeta, industryParams } from '@/views/Industries';

const L = 'pl' as const;
type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return industryParams(L);
}
export async function generateMetadata({ params }: Params) {
  const p = await params;
  return industryMeta(L, p.slug);
}
export default async function Page({ params }: Params) {
  const p = await params;
  return <IndustryView locale={L} slug={p.slug} />;
}
