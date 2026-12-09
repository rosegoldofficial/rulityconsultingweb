import { PageHero } from '@/components/page/PageHero';
import { CtaBand } from '@/components/page/CtaBand';
import { Reveal } from '@/components/motion/Reveal';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/icons/Icon';
import { getJobs } from '@/lib/content';
import { renderMarkdown } from '@/lib/markdown';
import { COMPANY, SITE_URL } from '@/lib/site';
import { jsonLd, pageMeta } from '@/lib/seo';
import { href, type Locale } from '@/i18n/config';
import { ui } from '@/i18n/ui';

export function careersMeta(locale: Locale) {
  const p = ui(locale).pages.careers;
  return pageMeta({ title: p.title, description: p.desc, path: href(locale, 'careers'), locale });
}

export function CareersView({ locale }: { locale: Locale }) {
  const t = ui(locale);
  const p = t.pages.careers;
  const jobs = getJobs(locale);
  const ld = jobs.map((j) => ({ '@context': 'https://schema.org', '@type': 'JobPosting', title: j.title, description: j.body.slice(0, 500), datePosted: j.date, employmentType: 'FULL_TIME', hiringOrganization: { '@type': 'Organization', name: COMPANY.legalName, sameAs: SITE_URL }, jobLocation: { '@type': 'Place', address: { '@type': 'PostalAddress', streetAddress: COMPANY.street, addressLocality: COMPANY.city, postalCode: COMPANY.postal, addressCountry: 'PL' } } }));
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(ld)} />
      <PageHero locale={locale} crumbs={[{ name: p.kicker, path: href(locale, 'careers') }]} kicker={p.kicker} title={p.h1} lead={p.lead} />
      <section className="py-24" data-section="jobs">
        <div className="mx-auto max-w-[1100px] space-y-5 px-6">
          <p className="kicker text-blue">{t.section.openRoles} · {jobs.length}</p>
          {jobs.map((j) => (
            <Reveal key={j.slug}>
              <details className="group rounded-[28px] border border-ice bg-white open:shadow-[0_30px_70px_-40px_rgb(26_60_88/0.5)]" data-faq={j.title}>
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 p-7 [&::-webkit-details-marker]:hidden">
                  <div>
                    <p className="text-2xl font-bold text-ink">{j.title}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {(j.tags ?? []).map((tag) => (
                        <span key={tag} className="rounded-full bg-paper px-3 py-1 text-xs font-medium text-ink">{tag}</span>
                      ))}
                    </div>
                  </div>
                  <span className="grid size-12 shrink-0 place-items-center rounded-full bg-ink text-white transition-transform group-open:rotate-45">+</span>
                </summary>
                <div className="border-t border-ice px-7 pb-8 pt-6">
                  <div className="prose-rulity" dangerouslySetInnerHTML={{ __html: renderMarkdown(j.body, locale) }} />
                  <div className="mt-8">
                    <Button href={`mailto:${COMPANY.email}?subject=${encodeURIComponent(j.title)}`} track="job_apply">{t.section.apply}</Button>
                  </div>
                </div>
              </details>
            </Reveal>
          ))}
          <div className="flex items-center gap-4 rounded-[24px] bg-paper p-6 text-ink">
            <Icon name="email" size={32} />
            <p>{t.section.openApplication(COMPANY.email)}</p>
          </div>
        </div>
      </section>
      <CtaBand locale={locale} />
    </>
  );
}
