import 'server-only';
import { ARTICLE_CATEGORIES, getAbout, getCalendar, getIndustries, getArticles, getEpr, getHome, getPillars, getReferences, getRegulaminy, getServices } from './content';
import { EPR_CHECK_SLUG, href, LOCALES, type Locale } from '@/i18n/config';
import { ui } from '@/i18n/ui';

/** Wpis obrazka do udostępniania (Open Graph) – jeden na podstronę i język. */
export type OgEntry = { path: string; locale: Locale; kicker: string; title: string; flag?: string | null };

const strip = (t: string) => t.replace(/\*/g, '').replace(/\n/g, ' ').trim();

let cache: Map<string, OgEntry> | null = null;

/** Wszystkie podstrony, dla których przy budowaniu powstaje obrazek /og/…/og.png. */
export function ogEntries(): Map<string, OgEntry> {
  if (cache) return cache;
  const out = new Map<string, OgEntry>();
  const add = (e: OgEntry) => out.set(e.path, e);
  for (const l of LOCALES) {
    const t = ui(l);
    const pg = t.pages;
    const pl = l === 'pl';
    add({ path: href(l, 'home'), locale: l, kicker: pl ? 'Kancelaria prawna dla e-commerce' : 'Law firm for e-commerce', title: strip(getHome(l).hero.title) });
    add({ path: href(l, 'services'), locale: l, kicker: pg.services.kicker, title: strip(pg.services.h1) });
    add({ path: href(l, 'offer'), locale: l, kicker: pg.offer.kicker, title: strip(pg.offer.h1) });
    add({ path: href(l, 'epr'), locale: l, kicker: 'EPR', title: strip(pg.epr.h1) });
    add({ path: href(l, 'terms'), locale: l, kicker: pl ? 'Regulaminy sklepów' : 'Store terms', title: strip(pg.terms.h1) });
    add({ path: href(l, 'clients'), locale: l, kicker: pg.clients.kicker, title: strip(pg.clients.h1) });
    add({ path: href(l, 'team'), locale: l, kicker: pg.team.kicker, title: strip(pg.team.h1) });
    add({ path: href(l, 'careers'), locale: l, kicker: pg.careers.kicker, title: strip(pg.careers.h1) });
    add({ path: href(l, 'insights'), locale: l, kicker: pg.insights.kicker, title: strip(pg.insights.h1) });
    add({ path: href(l, 'partners'), locale: l, kicker: pg.partners.kicker, title: strip(pg.partners.h1) });
    add({ path: href(l, 'contact'), locale: l, kicker: pg.contact.kicker, title: strip(pg.contact.h1) });
    add({ path: href(l, 'about'), locale: l, kicker: getAbout(l).kicker, title: strip(getAbout(l).title) });
    add({ path: href(l, 'epr', EPR_CHECK_SLUG[l]), locale: l, kicker: pl ? 'Bezpłatne narzędzie' : 'Free tool', title: pl ? 'Sprawdź, jakie obowiązki EPR Cię dotyczą' : 'Check which EPR obligations apply to you' });
    add({ path: href(l, 'industries'), locale: l, kicker: pl ? 'Branże' : 'Industries', title: pl ? 'Prawo dopasowane do Twojej branży' : 'Law tailored to your industry' });
    for (const i of getIndustries(l)) add({ path: href(l, 'industries', i.slug), locale: l, kicker: pl ? 'Branża' : 'Industry', title: i.name });
    add({ path: href(l, 'calendar'), locale: l, kicker: pl ? 'Alerty prawne' : 'Legal alerts', title: getCalendar(l).title });
    add({ path: href(l, 'nis2'), locale: l, kicker: 'NIS2', title: pl ? 'NIS2 i cyberbezpieczeństwo dla firm' : 'NIS2 and cybersecurity for businesses' });
    for (const p of getPillars(l)) add({ path: href(l, 'offer', p.slug), locale: l, kicker: pl ? `Obszar ${p.number}` : `Practice area ${p.number}`, title: p.name });
    const pillarName = Object.fromEntries(getPillars(l).map((p) => [p.key, p.name]));
    for (const s of getServices(l)) add({ path: href(l, 'services', s.slug), locale: l, kicker: pillarName[s.pillar] ?? pg.services.kicker, title: s.name });
    for (const c of getEpr(l)) add({ path: href(l, 'epr', c.slug), locale: l, kicker: pl ? `Rejestracja EPR · ${c.country}` : `EPR registration · ${c.country}`, title: c.title, flag: c.flag });
    for (const c of getRegulaminy(l)) add({ path: href(l, 'terms', c.slug), locale: l, kicker: pl ? `Regulamin sklepu · ${c.country}` : `Store terms · ${c.country}`, title: c.title, flag: c.flag });
    for (const c of ARTICLE_CATEGORIES) add({ path: href(l, 'insights', pl ? 'kategoria' : 'category', c.slug[l]), locale: l, kicker: pg.insights.kicker, title: pg.insights.topics[c.key] });
    for (const a of getArticles(l)) add({ path: href(l, 'insights', a.slug), locale: l, kicker: pg.insights.kicker, title: a.title });
    for (const r of getReferences(l)) add({ path: href(l, 'clients', r.slug), locale: l, kicker: pl ? 'Rekomendacja' : 'Reference', title: r.company });
  }
  cache = out;
  return out;
}

/** Ścieżka obrazka OG dla podstrony (bez basePath); domyślny obrazek strony głównej, jeśli brak wpisu. */
export function ogImagePath(path: string, locale: Locale): string {
  const p = ogEntries().has(path) ? path : locale === 'en' ? '/en/' : '/';
  return `/og${p}og.png`;
}
