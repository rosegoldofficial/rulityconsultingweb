import { marked } from 'marked';
import { BASE_PATH } from './site';
import { localizeContentHref, type Locale } from '@/i18n/config';

marked.setOptions({ gfm: true, breaks: false });

/** Markdown → HTML: tłumaczenie adresów wewnętrznych, basePath, linki zewnętrzne w nowej karcie, lazy-loading obrazów. */
export function renderMarkdown(md: string, locale: Locale = 'pl'): string {
  let html = marked.parse(md, { async: false }) as string;
  html = html
    .replace(/href="(\/[^"]*)"/g, (_m, p: string) => `href="${BASE_PATH}${localizeContentHref(p, locale)}"`)
    .replace(/src="\/(?!\/)/g, `src="${BASE_PATH}/`)
    .replace(/<a href="(https?:\/\/(?!rulityconsulting\.pl)[^"]+)"/g, '<a href="$1" target="_blank" rel="noopener"')
    .replace(/<img /g, '<img loading="lazy" decoding="async" ')
    .replace(/<a href="[^"]*">\s*<\/a>/g, '');
  return html;
}

export function toc(md: string): { id: string; text: string }[] {
  return [...md.matchAll(/^## (.+)$/gm)].map((m) => ({ id: slugify(m[1]), text: m[1].replace(/\*\*/g, '') }));
}

export function slugify(s: string) {
  return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ł/g, 'l').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

export function withHeadingIds(html: string): string {
  return html.replace(/<h2>(.*?)<\/h2>/g, (_m, inner: string) => `<h2 id="${slugify(inner.replace(/<[^>]+>/g, ''))}">${inner}</h2>`);
}
