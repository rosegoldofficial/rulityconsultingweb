import 'server-only';
import type { CountryPage } from './content';
import type { Locale } from '@/i18n/config';

/**
 * Karta kraju i matryca EPR – budowane automatycznie z treści przewodnika (sekcje „Instytucje nadzorcze”,
 * „Progi zwolnienia”, „Konsekwencje” itd.). Wymaga weryfikacji przez zespół EPR (oznaczenie na stronie).
 */
export type CardField = { key: string; label: string; text: string };
export type Stream = 'packaging' | 'weee' | 'batteries' | 'textiles' | 'furniture';

const FIELDS: { key: string; label: Record<Locale, string>; re: RegExp }[] = [
  { key: 'news', label: { pl: 'Co nowego', en: 'What’s new' }, re: /nowości|updates/i },
  { key: 'authority', label: { pl: 'Kto nadzoruje', en: 'Who supervises' }, re: /instytucje nadzorcze|właściwy organ|supervisory|competent authority/i },
  { key: 'ar', label: { pl: 'Upoważniony przedstawiciel', en: 'Authorised representative' }, re: /upoważniony przedstawiciel|authori[sz]ed representative/i },
  { key: 'thresholds', label: { pl: 'Progi i zwolnienia', en: 'Thresholds and exemptions' }, re: /progi|strumienie odpadów i|thresholds|waste streams and/i },
  { key: 'labelling', label: { pl: 'Oznakowanie', en: 'Labelling' }, re: /oznakowani|label/i },
  { key: 'penalties', label: { pl: 'Kary i ryzyka', en: 'Penalties and risks' }, re: /konsekwencje|consequences/i },
];

const clean = (t: string) =>
  t
    .replace(/!\[[^\]]*]\([^)]*\)/g, '')
    .replace(/\[([^\]]+)]\([^)]*\)/g, '$1')
    .replace(/[*_`#>]/g, '')
    .replace(/\s+/g, ' ')
    .trim();

function firstSentences(text: string, max = 260) {
  const parts = text.match(/[^.!?]+[.!?]+(\s|$)/g) ?? [text];
  let out = '';
  for (const p of parts) {
    if ((out + p).length > max && out) break;
    out += p;
  }
  out = out.trim();
  return out.length > max + 40 ? `${out.slice(0, max).replace(/\s\S*$/, '')}…` : out;
}

/** Sekcje przewodnika: nagłówek #### → treść do następnego nagłówka. */
function sections(md: string) {
  const out: { title: string; body: string }[] = [];
  const re = /^#{2,4}\s+(.+)$/gm;
  const heads = [...md.matchAll(re)];
  heads.forEach((h, i) => {
    const start = (h.index ?? 0) + h[0].length;
    const end = i + 1 < heads.length ? heads[i + 1].index : md.length;
    out.push({ title: clean(h[1]), body: md.slice(start, end) });
  });
  return out;
}

export function countryCard(item: CountryPage, locale: Locale): CardField[] {
  const secs = sections(item.body);
  const fields: CardField[] = [];
  for (const f of FIELDS) {
    const s = secs.find((x) => f.re.test(x.title));
    if (!s) continue;
    const paras = s.body.split(/\n\s*\n/).map((p) => p.trim()).filter((p) => p && !p.startsWith('!['));
    if (!paras.length) continue;
    let text = clean(paras[0]);
    if (/^- /.test(paras[0])) text = paras[0].split('\n').slice(0, 3).map((l) => clean(l.replace(/^-\s*/, ''))).join('; ');
    else if (text.length < 80 && paras[1]) text = `${text} ${/^- /.test(paras[1]) ? paras[1].split('\n').slice(0, 3).map((l) => clean(l.replace(/^-\s*/, ''))).join('; ') : clean(paras[1])}`;
    const value = firstSentences(text);
    if (value.length > 20) fields.push({ key: f.key, label: f.label[locale], text: value });
  }
  return fields;
}

/**
 * Kraje z działającym osobnym systemem EPR (stan na grudzień 2026, do weryfikacji przez zespół EPR).
 * Opakowania, WEEE i baterie są obowiązkiem w całej UE. Edytuj te listy, gdy kolejne kraje uruchomią systemy.
 */
export const TEXTILE_EPR = ['francja', 'holandia', 'wegry'];
export const FURNITURE_EPR = ['francja'];

export function countryStreams(item: CountryPage): Stream[] {
  const s: Stream[] = ['packaging', 'weee', 'batteries'];
  if (TEXTILE_EPR.includes(item.slug)) s.push('textiles');
  if (FURNITURE_EPR.includes(item.slug)) s.push('furniture');
  return s;
}

/** Strumienie dla kraju (po slugu) – suma wykryć z wersji PL i EN przewodnika. */
export function streamsBySlug(pl: CountryPage[], en: CountryPage[]): Record<string, Stream[]> {
  const out: Record<string, Stream[]> = {};
  for (const c of pl) {
    const e = en.find((x) => x.slug === c.slug);
    out[c.slug] = [...new Set([...countryStreams(c), ...(e ? countryStreams(e) : [])])];
  }
  return out;
}

export const STREAM_LABEL: Record<Stream, Record<Locale, string>> = {
  packaging: { pl: 'Opakowania', en: 'Packaging' },
  weee: { pl: 'Elektronika (WEEE)', en: 'Electronics (WEEE)' },
  batteries: { pl: 'Baterie', en: 'Batteries' },
  textiles: { pl: 'Tekstylia', en: 'Textiles' },
  furniture: { pl: 'Meble', en: 'Furniture' },
};
export const STREAM_ICON: Record<Stream, string> = { packaging: 'opakowania', weee: 'elektrosmieci', batteries: 'baterie', textiles: 'tekstylia', furniture: 'meble' };
