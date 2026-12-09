import fs from 'node:fs';
import path from 'node:path';
import { CountryHub } from '@/components/page/CountryPages';
import { EPR } from '@/lib/content';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Rejestracja EPR w Europie – 27 krajów UE',
  description: 'Rejestracja EPR dla e-commerce w 27 krajach UE: opakowania, elektronika, baterie. Rejestracja, raportowanie, upoważniony przedstawiciel i opłaty.',
  path: '/epr/',
  canonicalSource: 'https://rulity.pl/rozwiazania/rejestracja-epr-w-europie/',
});

export default function EprHub() {
  const hubMd = fs.readFileSync(path.join(process.cwd(), 'src/content/_epr_hub.md'), 'utf8');
  return <CountryHub kind="epr" items={EPR} hubMd={hubMd} intro={{ title: 'Rejestracja EPR *w całej Unii.*', lead: 'Rozszerzona odpowiedzialność producenta obejmuje opakowania, elektronikę i baterie. Rejestrujemy, raportujemy i pilnujemy terminów w każdym kraju, w którym sprzedajesz.' }} />;
}
