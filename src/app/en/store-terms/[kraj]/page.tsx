// Wygenerowane: trasa EN → widok wspólny dla obu języków
import { CountryView, countryMeta, countryParams } from '@/views/Countries';

const L = 'en' as const;
type Params = { params: Promise<{ kraj: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return countryParams('regulamin', L);
}
export async function generateMetadata({ params }: Params) {
  const p = await params;
  return countryMeta('regulamin', L, p.kraj);
}
export default async function Page({ params }: Params) {
  const p = await params;
  return <CountryView kind="regulamin" locale={L} slug={p.kraj} />;
}
