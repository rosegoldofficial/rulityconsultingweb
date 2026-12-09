import { PageHero } from '@/components/page/PageHero';
import { CtaBand } from '@/components/page/CtaBand';
import { EprChecker } from '@/components/tools/EprChecker';
import { getEpr } from '@/lib/content';
import { pageMeta } from '@/lib/seo';
import { href, EPR_CHECK_SLUG, type Locale } from '@/i18n/config';
import { ui } from '@/i18n/ui';

export const eprCheckPath = (locale: Locale) => href(locale, 'epr', EPR_CHECK_SLUG[locale]);
export const checkerCountries = (locale: Locale) => getEpr(locale).map((c) => ({ slug: c.slug, name: c.country, flag: c.flag, iso: c.iso }));

export function eprCheckMeta(locale: Locale) {
  return pageMeta({
    title: locale === 'pl' ? 'Sprawdź obowiązki EPR w UE – bezpłatne narzędzie' : 'Check your EPR obligations in the EU – free tool',
    description: locale === 'pl' ? 'Odpowiedz na 3 pytania i sprawdź, jakie obowiązki EPR (opakowania, elektronika, baterie, tekstylia) mogą dotyczyć Twojej sprzedaży w 27 krajach UE.' : 'Answer 3 questions to see which EPR obligations (packaging, electronics, batteries, textiles) may apply to your sales in 27 EU countries.',
    path: eprCheckPath(locale),
    locale,
  });
}

export function EprCheckView({ locale }: { locale: Locale }) {
  const pl = locale === 'pl';
  return (
    <>
      <PageHero
        locale={locale}
        crumbs={[{ name: ui(locale).pages.epr.crumb, path: href(locale, 'epr') }, { name: pl ? 'Sprawdź obowiązki' : 'Check obligations', path: eprCheckPath(locale) }]}
        kicker={pl ? 'Narzędzie · 3 pytania · 1 minuta' : 'Tool · 3 questions · 1 minute'}
        title={pl ? 'Sprawdź, jakie *obowiązki EPR* Cię dotyczą.' : 'Check which *EPR obligations* apply to you.'}
        lead={pl ? 'Wybierz kraje, produkty i kanał sprzedaży. Pokażemy, co trzeba sprawdzić w każdym kraju, i podlinkujemy przewodnik.' : 'Choose countries, products and sales channel. We will show what to check in each country and link the guide.'}
      />
      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-[1100px] px-6 lg:px-10">
          <EprChecker countries={checkerCountries(locale)} locale={locale} />
        </div>
      </section>
      <CtaBand locale={locale} />
    </>
  );
}
