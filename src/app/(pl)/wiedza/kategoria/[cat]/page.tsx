// Wygenerowane: trasa PL → widok wspólny dla obu języków
import { notFound } from 'next/navigation';
import { InsightsView, categoryKey, categoryMeta, categoryParamsFor } from '@/views/Insights';

const L = 'pl' as const;
export const dynamicParams = false;
export const generateStaticParams = () => categoryParamsFor(L);
export async function generateMetadata({ params }: { params: Promise<{ cat: string }> }) {
  return categoryMeta(L, (await params).cat);
}

export default async function Page({ params }: { params: Promise<{ cat: string }> }) {
  const key = categoryKey(L, (await params).cat);
  if (!key) notFound();
  return <InsightsView locale={L} category={key} />;
}
