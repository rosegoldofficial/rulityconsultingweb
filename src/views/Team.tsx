import { PageHero } from '@/components/page/PageHero';
import { CtaBand } from '@/components/page/CtaBand';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Stagger, StaggerItem } from '@/components/motion/Reveal';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/icons/Icon';
import { Sygnet } from '@/components/ui/Logo';
import { getTeam } from '@/lib/content';
import { asset, tel } from '@/lib/site';
import { pageMeta } from '@/lib/seo';
import { href, type Locale } from '@/i18n/config';
import { ui } from '@/i18n/ui';

export function teamMeta(locale: Locale) {
  const p = ui(locale).pages.team;
  return pageMeta({ title: p.title, description: p.desc, path: href(locale, 'team'), locale });
}

export function TeamView({ locale }: { locale: Locale }) {
  const t = ui(locale);
  const p = t.pages.team;
  return (
    <>
      <PageHero locale={locale} crumbs={[{ name: p.kicker, path: href(locale, 'team') }]} kicker={p.kicker} title={p.h1} lead={p.lead} />
      <section className="py-24" data-section="team">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
          <Stagger className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {getTeam(locale).map((m) => (
              <StaggerItem key={m.slug} className="spotlight group relative overflow-hidden rounded-[28px] bg-paper hover:bg-white hover:shadow-[0_24px_60px_-36px_rgb(26_60_88/0.45)]">
                <div className="bg-ink-gradient relative aspect-[5/4] overflow-hidden">
                  {m.photo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={asset(m.photo)} alt={m.name} className="absolute inset-0 size-full object-cover" />
                  ) : (
                    <>
                      <div className="grid-lines absolute inset-0 opacity-70" aria-hidden />
                      <Sygnet variant="white" className="absolute -bottom-10 -right-6 h-56 w-auto rotate-[14.88deg] opacity-10 transition-transform duration-700 group-hover:rotate-[20deg]" />
                      <span className="absolute left-7 top-7 grid size-24 place-items-center rounded-full border border-white/15 bg-white/10 font-serif text-4xl text-white backdrop-blur">{m.initials}</span>
                      <span className="absolute bottom-6 left-7 text-xs text-kicker">{t.section.photoPlaceholder}</span>
                    </>
                  )}
                  {m.example && <span className="absolute right-5 top-5 rounded-full bg-gold px-3 py-1 text-xs font-semibold text-white">{t.section.exampleBadge}</span>}
                </div>
                <div className="p-7">
                  <p className="text-xl font-bold text-ink">{m.name}</p>
                  <p className="text-sm font-medium text-blue">{m.role}</p>
                  <p className="mt-4 text-sm leading-relaxed text-muted">{m.body}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {(m.tags ?? []).map((tag) => (
                      <span key={tag} className="rounded-full bg-paper px-3 py-1 text-xs font-medium text-ink">{tag}</span>
                    ))}
                  </div>
                  {(m.email || m.phone) && (
                    <div className="mt-6 space-y-1.5 border-t border-ice pt-5 text-sm">
                      {m.phone && (
                        <a href={tel(m.phone)} className="flex items-center gap-2 text-ink hover:text-blue">
                          <Icon name="telefon" size={18} /> {m.phone}
                        </a>
                      )}
                      {m.email && (
                        <a href={`mailto:${m.email}`} className="flex items-center gap-2 text-ink hover:text-blue">
                          <Icon name="email" size={18} /> {m.email}
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
      <section className="bg-paper-gradient py-24" data-section="values">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
          <SectionHeading kicker={p.valuesKicker} title={p.valuesTitle} aside={<Button href={href(locale, 'careers')} variant="ghost">{p.join}</Button>} />
          <Stagger className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {p.values.map((v) => (
              <StaggerItem key={v.t} className="rounded-[24px] bg-white hover:shadow-[0_24px_60px_-36px_rgb(26_60_88/0.45)] p-7">
                <Icon name={v.icon} size={44} className="text-ink" />
                <p className="mt-6 text-lg font-bold text-ink">{v.t}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">{v.d}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
      <CtaBand locale={locale} />
    </>
  );
}
