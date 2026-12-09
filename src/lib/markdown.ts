import { marked } from 'marked';
import { BASE_PATH } from './site';

marked.setOptions({ gfm: true, breaks: false });

/** Markdown → HTML z poprawkami: basePath w linkach wewnętrznych, linki zewnętrzne w nowej karcie, lazy-loading obrazów. */
export function renderMarkdown(md: string): string {
  let html = marked.parse(md, { async: false }) as string;
  html = html
    .replace(/href="\/(?!\/)/g, `href="${BASE_PATH}/`)
    .replace(/src="\/(?!\/)/g, `src="${BASE_PATH}/`)
    .replace(/<a href="(https?:\/\/(?!rulityconsulting\.pl)[^"]+)"/g, '<a href="$1" target="_blank" rel="noopener"')
    .replace(/<img /g, '<img loading="lazy" decoding="async" ')
    .replace(/<a href="[^"]*">\s*<\/a>/g, '');
  return html;
}

/** Spis treści z nagłówków H2. */
export function toc(md: string): { id: string; text: string }[] {
  return [...md.matchAll(/^## (.+)$/gm)].map((m) => ({ id: slugify(m[1]), text: m[1].replace(/\*\*/g, '') }));
}

export function slugify(s: string) {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/ł/g, 'l')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

/** Dodaje id do H2, żeby działał spis treści. */
export function withHeadingIds(html: string): string {
  return html.replace(/<h2>(.*?)<\/h2>/g, (_m, inner: string) => `<h2 id="${slugify(inner.replace(/<[^>]+>/g, ''))}">${inner}</h2>`);
}
