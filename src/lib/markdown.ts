import { marked } from 'marked';
import { BASE_PATH } from './site';
import { localizeContentHref, type Locale } from '@/i18n/config';

marked.setOptions({ gfm: true, breaks: false });

/** Markdown → HTML: tłumaczenie adresów wewnętrznych, basePath, linki zewnętrzne w nowej karcie, lazy-loading obrazów. */
const orphans = (html: string) => html.replace(/>([^<]+)</g, (_m, t: string) => '>' + t.replace(/(^|[\s(„"])([aiouwzAIOUWZ]) /g, '$1$2\u00a0') + '<');

export function renderMarkdown(md: string, locale: Locale = 'pl'): string {
  let html = marked.parse(md, { async: false }) as string;
  html = html
    .replace(/href="(\/[^"]*)"/g, (_m, p: string) => `href="${BASE_PATH}${localizeContentHref(p, locale)}"`)
    .replace(/src="\/(?!\/)/g, `src="${BASE_PATH}/`)
    .replace(/<a href="(https?:\/\/(?!rulityconsulting\.pl)[^"]+)"/g, '<a href="$1" target="_blank" rel="noopener"')
    .replace(/<img /g, '<img loading="lazy" decoding="async" ')
    .replace(/<a href="[^"]*">\s*<\/a>/g, '');
  return orphans(normalizeHeadings(html));
}

/**
 * Porządkuje poziomy nagłówków treści (H1 strony jest w hero): pierwszy nagłówek to H2,
 * a każdy kolejny schodzi maksymalnie o jeden poziom (np. ## → #### staje się H2 → H3).
 * Teksty z rulity.pl często przeskakują poziomy, co psuje dostępność i strukturę dla Google.
 */
function normalizeHeadings(html: string): string {
  const stack: { orig: number; out: number }[] = [];
  return html.replace(/<(\/?)h([1-6])([^>]*)>/g, (_m, close: string, lvl: string, attrs: string) => {
    const orig = Number(lvl);
    if (close) {
      const top = stack[stack.length - 1];
      return `</h${top ? top.out : 2}>`;
    }
    while (stack.length && stack[stack.length - 1].orig >= orig) stack.pop();
    const out = stack.length ? Math.min(stack[stack.length - 1].out + 1, 6) : 2;
    stack.push({ orig, out });
    return `<h${out}${attrs}>`;
  });
}

export function toc(md: string): { id: string; text: string }[] {
  return [...md.matchAll(/^## (.+)$/gm)].map((m) => ({ id: slugify(m[1]), text: m[1].replace(/\*\*/g, '') }));
}

export function slugify(s: string) {
  return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ł/g, 'l').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

export function withHeadingIds(html: string): string {
  const decode = (t: string) => t.replace(/&amp;/g, '&').replace(/&#39;|&#x27;|&apos;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
  return html.replace(/<h2>(.*?)<\/h2>/g, (_m, inner: string) => `<h2 id="${slugify(decode(inner.replace(/<[^>]+>/g, '')))}">${inner}</h2>`);
}
