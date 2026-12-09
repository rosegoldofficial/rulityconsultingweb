// Wygenerowane: trasa EN → widok wspólny dla obu języków
import { ArticleView, articleMeta, articleParams } from '@/views/Insights';

const L = 'en' as const;
type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return articleParams(L);
}
export async function generateMetadata({ params }: Params) {
  const p = await params;
  return articleMeta(L, p.slug);
}
export default async function Page({ params }: Params) {
  const p = await params;
  return <ArticleView locale={L} slug={p.slug} />;
}
