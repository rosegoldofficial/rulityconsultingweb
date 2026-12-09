import fs from 'node:fs';
import path from 'node:path';
import { CountryHub } from '@/components/page/CountryPages';
import { REGULAMINY } from '@/lib/content';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Regulamin sklepu internetowego w Europie – 30 rynków',
  description: 'Regulaminy sklepów internetowych dla 30 krajów Europy, zgodne z lokalnym prawem konsumenckim, przepisami handlu elektronicznego i RODO.',
  path: '/regulamin-sklepu/',
  canonicalSource: 'https://rulity.pl/rozwiazania/regulamin-sklepu-internetowego-w-europie/',
});

export default function Hub() {
  const hubMd = fs.readFileSync(path.join(process.cwd(), 'src/content/_regulamin-sklepu_hub.md'), 'utf8');
  return <CountryHub kind="regulamin" items={REGULAMINY} hubMd={hubMd} intro={{ title: 'Regulamin sklepu *na każdy rynek.*', lead: 'Prawo konsumenckie różni się między krajami: inne są terminy, pouczenia i wymogi informacyjne. Przygotowujemy dokumenty pod konkretny rynek, w lokalnym języku.' }} />;
}
