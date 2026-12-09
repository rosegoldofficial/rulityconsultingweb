import { notFound } from 'next/navigation';
import { CountryDetail } from '@/components/page/CountryPages';
import { EPR, REGULAMINY } from '@/lib/content';
import { pageMeta } from '@/lib/seo';

export const dynamicParams = false;
export function generateStaticParams() {
  return REGULAMINY.map((c) => ({ kraj: c.slug }));
}
export async function generateMetadata({ params }: { params: Promise<{ kraj: string }> }) {
  const { kraj } = await params;
  const c = REGULAMINY.find((x) => x.slug === kraj);
  if (!c) return {};
  return pageMeta({ title: `Regulamin sklepu internetowego – ${c.country}`, description: c.description, path: `/regulamin-sklepu/${c.slug}/`, canonicalSource: c.source });
}
export default async function Page({ params }: { params: Promise<{ kraj: string }> }) {
  const { kraj } = await params;
  const c = REGULAMINY.find((x) => x.slug === kraj);
  if (!c) notFound();
  return <CountryDetail kind="regulamin" item={c} all={REGULAMINY} otherExists={EPR.some((r) => r.slug === c.slug)} />;
}
