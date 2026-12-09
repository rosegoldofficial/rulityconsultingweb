import misc from '@/content/_misc_raw.json';
import { PageHero } from '@/components/page/PageHero';
import { CtaBand } from '@/components/page/CtaBand';
import { Reveal } from '@/components/motion/Reveal';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/icons/Icon';
import { renderMarkdown } from '@/lib/markdown';
import { COMPANY, SITE_URL } from '@/lib/site';
import { jsonLd, pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Kariera – dołącz do Rulity Consulting',
  description: 'Otwarte rekrutacje w Rulity Consulting w Poznaniu: prawnik / aplikant radcowski lub adwokacki oraz asystent działu prawnego.',
  path: '/kariera/',
  canonicalSource: 'https://rulity.pl/kariera/',
});

type Job = { title: string; tags: string[]; body: string };

function parseJobs(): Job[] {
  const md = (misc as Record<string, { body: string }>).kariera.body;
  const parts = md.split(/\n### /).slice(1);
  return parts.map((p) => {
    const [title, ...rest] = p.split('\n');
    let body = rest.join('\n');
    const tagLine = body.match(/###### ([^\n]+,[^\n]+)/);
    body = body.replace(/###### [^\n]*\n?/g, '').replace(/\[Wyślij e-mail\]\(mailto:[^)]+\)\s*/g, '');
    return { title: title.trim(), tags: tagLine ? tagLine[1].split(',').map((t) => t.trim()) : [], body: body.trim() };
  });
}

export default function CareerPage() {
  const jobs = parseJobs();
  const ld = jobs.map((j) => ({ '@context': 'https://schema.org', '@type': 'JobPosting', title: j.title, description: j.body.slice(0, 500), datePosted: '2026-12-03', employmentType: 'FULL_TIME', hiringOrganization: { '@type': 'Organization', name: COMPANY.legalName, sameAs: SITE_URL }, jobLocation: { '@type': 'Place', address: { '@type': 'PostalAddress', streetAddress: COMPANY.street, addressLocality: COMPANY.city, postalCode: COMPANY.postal, addressCountry: 'PL' } } }));
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(ld)} />
      <PageHero crumbs={[{ name: 'Kariera', path: '/kariera/' }]} kicker="Kariera" title="Dołącz *do nas.*" lead="Jesteśmy firmą doradczą zajmującą się e-commerce o międzynarodowym zasięgu. Oferujemy rozwój zawodowy specjalistom i studentom, którzy szukają swojego miejsca na rynku usług doradczych." />
      <section className="py-24" data-section="jobs">
        <div className="mx-auto max-w-[1100px] space-y-5 px-6">
          <p className="kicker text-blue">Otwarte rekrutacje · {jobs.length}</p>
          {jobs.map((j) => (
            <Reveal key={j.title}>
              <details className="group rounded-[28px] border border-ice bg-white open:shadow-[0_30px_70px_-40px_rgb(26_60_88/0.5)]" data-faq={j.title}>
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 p-7 [&::-webkit-details-marker]:hidden">
                  <div>
                    <p className="text-2xl font-bold text-ink">{j.title}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {j.tags.map((t) => (
                        <span key={t} className="rounded-full bg-paper px-3 py-1 text-xs font-medium text-ink">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                  <span className="grid size-12 shrink-0 place-items-center rounded-full bg-ink text-white transition-transform group-open:rotate-45">+</span>
                </summary>
                <div className="border-t border-ice px-7 pb-8 pt-6">
                  <div className="prose-rulity" dangerouslySetInnerHTML={{ __html: renderMarkdown(j.body) }} />
                  <div className="mt-8">
                    <Button href={`mailto:${COMPANY.email}?subject=${encodeURIComponent(j.title)}`} track="job_apply">
                      Aplikuj: wyślij CV
                    </Button>
                  </div>
                </div>
              </details>
            </Reveal>
          ))}
          <div className="flex items-center gap-4 rounded-[24px] bg-paper p-6 text-ink">
            <Icon name="email" size={32} />
            <p>
              Nie widzisz oferty dla siebie? Wyślij CV na <a className="font-semibold text-blue" href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a> z dopiskiem „Aplikacja otwarta”.
            </p>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
