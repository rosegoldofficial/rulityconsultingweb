// Wygenerowane: trasa EN → widok wspólny dla obu języków
import { CountryView, countryMeta, countryParams } from '@/views/Countries';

const L = 'en' as const;
type Params = { params: Promise<{ kraj: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return countryParams('epr', L);
}
export async function generateMetadata({ params }: Params) {
  const p = await params;
  return countryMeta('epr', L, p.kraj);
}
export default async function Page({ params }: Params) {
  const p = await params;
  return <CountryView kind="epr" locale={L} slug={p.kraj} />;
}
