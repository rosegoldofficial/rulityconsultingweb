import { PageHero } from '@/components/page/PageHero';
import { CtaBand } from '@/components/page/CtaBand';
import { Stagger, StaggerItem } from '@/components/motion/Reveal';
import { ArrowUpRight } from '@/components/icons/Icon';
import { getPartners, isDark } from '@/lib/content';
import { asset } from '@/lib/site';
import { pageMeta } from '@/lib/seo';
import { href, type Locale } from '@/i18n/config';
import { ui } from '@/i18n/ui';

export function partnersMeta(locale: Locale) {
  const p = ui(locale).pages.partners;
  return pageMeta({ title: p.title, description: p.desc, path: href(locale, 'partners'), locale, canonicalSource: locale === 'pl' ? 'https://rulity.pl/partnerstwa/' : 'https://rulity.pl/en/partnerstwa/' });
}

export function PartnersView({ locale }: { locale: Locale }) {
  const t = ui(locale);
  const p = t.pages.partners;
  const all = getPartners(locale);
  const cats = [...new Set(all.map((x) => x.category))];
  return (
    <>
      <PageHero locale={locale} crumbs={[{ name: p.title, path: href(locale, 'partners') }]} kicker={p.kicker} title={p.h1} lead={p.lead(all.length)} />
      <section className="py-24" data-section="partners">
        <div className="mx-auto max-w-[1320px] space-y-16 px-6 lg:px-10">
          {cats.map((c) => (
            <div key={c}>
              <p className="kicker flex items-center gap-3 text-blue">
                <span className="size-[7px] rounded-[2px] bg-current" />
                {c}
              </p>
              <Stagger className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {all.filter((x) => x.category === c).map((x) => {
                  const inner = (
                    <>
                      <div className="grid h-24 place-items-center rounded-2xl px-5" style={{ background: x.tile || '#ffffff' }}>
                        {x.logo ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={asset(x.logo)} alt={x.name} className={`max-h-12 w-auto max-w-[180px] object-contain ${isDark(x.tile) ? '' : 'mix-blend-multiply'}`} loading="lazy" />
                        ) : (
                          <span className="text-2xl font-bold text-ink">{x.name}</span>
                        )}
                      </div>
                      <p className="mt-5 font-bold text-ink">{x.name}</p>
                      <p className="mt-2 text-sm leading-relaxed text-muted">{x.description}</p>
                      {x.href && (
                        <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-blue">
                          {t.section.partnerSite} <ArrowUpRight size={14} />
                        </span>
                      )}
                    </>
                  );
                  return (
                    <StaggerItem key={x.slug} className="h-full">
                      {x.href ? (
                        <a href={x.href} target="_blank" rel="noopener" className="spotlight block h-full rounded-[24px] bg-paper hover:bg-white hover:shadow-[0_24px_60px_-36px_rgb(26_60_88/0.45)] p-7 transition-all hover:-translate-y-1">{inner}</a>
                      ) : (
                        <div className="h-full rounded-[24px] bg-paper hover:bg-white hover:shadow-[0_24px_60px_-36px_rgb(26_60_88/0.45)] p-7">{inner}</div>
                      )}
                    </StaggerItem>
                  );
                })}
              </Stagger>
            </div>
          ))}
        </div>
      </section>
      <CtaBand locale={locale} />
    </>
  );
}
