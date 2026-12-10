import Link from 'next/link';
import { COMPANY, CONTACT_PERSON, SOCIAL, tel } from '@/lib/site';
import { getPillars } from '@/lib/content';
import { href, type Locale } from '@/i18n/config';
import { ui } from '@/i18n/ui';
import { Logo, Sygnet } from '../ui/Logo';
import { Icon, ArrowUpRight } from '../icons/Icon';
import { CookieSettingsLink } from '../consent/CookieSettingsLink';

const SOCIAL_ICON: Record<string, React.ReactNode> = {
  LinkedIn: <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05C20.6 8.65 21 11.2 21 14.5V21h-4v-5.8c0-1.4-.03-3.2-1.95-3.2-1.95 0-2.25 1.52-2.25 3.1V21H9z" />,
  Facebook: <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.87.24-1.46 1.49-1.46h1.6V4.46A21 21 0 0 0 14.27 4.3c-2.3 0-3.87 1.4-3.87 3.98v2.22H7.8v3h2.6V21z" />,
};

export function Footer({ locale }: { locale: Locale }) {
  const t = ui(locale);
  const f = t.footer;
  const cols = [
    {
      title: f.services,
      links: [
        ...getPillars(locale).map((p) => ({ label: p.name, href: href(locale, 'offer', p.slug) })),
        { label: t.nav.mega.eprTitle, href: href(locale, 'epr') },
        { label: t.nav.mega.termsTitle, href: href(locale, 'terms') },
        { label: t.nav.mega.nis2Title, href: href(locale, 'nis2') },
        { label: locale === 'pl' ? 'Branże' : 'Industries', href: href(locale, 'industries') },
        { label: locale === 'pl' ? 'Kalendarz przepisów' : 'Regulatory calendar', href: href(locale, 'calendar') },
        { label: f.allServices, href: href(locale, 'services') },
      ],
    },
    {
      title: f.firm,
      links: [
        { label: f.packages, href: href(locale, 'offer') },
        { label: t.nav.about, href: href(locale, 'about') },
        { label: f.clients, href: href(locale, 'clients') },
        { label: t.nav.team, href: href(locale, 'team') },
        { label: f.partners, href: href(locale, 'partners') },
        { label: t.nav.careers, href: href(locale, 'careers') },
        { label: f.insights, href: href(locale, 'insights') },
        { label: t.nav.contact, href: href(locale, 'contact') },
      ],
    },
  ];
  return (
    <footer className="bg-ink-hero grain relative overflow-hidden text-white" data-section="footer">
      <div className="grid-lines pointer-events-none absolute inset-0 opacity-50" />
      <Sygnet variant="white" className="pointer-events-none absolute -right-24 -top-10 h-[560px] w-auto rotate-[14.88deg] opacity-[0.035]" />
      <div className="relative mx-auto max-w-[1320px] px-6 pt-24 lg:px-10">
        <div className="grid gap-14 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Logo variant="white" className="h-11 w-auto" />
            <p className="mt-6 max-w-sm text-ice">{f.about}</p>
            <div className="mt-6 flex gap-2">
              {SOCIAL.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener" aria-label={s.label} className="grid size-11 place-items-center rounded-full border border-white/15 text-white transition-colors hover:border-white/50 hover:bg-white/10">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                    {SOCIAL_ICON[s.label]}
                  </svg>
                </a>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={href(locale, 'contact')} data-track="footer_cta" className="group inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-ink transition-colors hover:bg-kicker">
                {t.cta.bookConsultation} <ArrowUpRight size={16} className="transition-transform group-hover:rotate-45" />
              </Link>
            </div>
          </div>
          {cols.map((col) => (
            <div key={col.title}>
              <p className="kicker text-kicker">{col.title}</p>
              <ul className="mt-6 space-y-3">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="link-underline inline-block py-1.5 text-ice transition-colors hover:text-white">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <p className="kicker text-kicker">{f.contact}</p>
            <ul className="mt-6 space-y-4 text-ice">
              {COMPANY.phones.map((p) => (
                <li key={p}>
                  <a href={tel(p)} className="flex items-center gap-3 text-white hover:text-kicker" data-track="footer_phone">
                    <Icon name="telefon" size={20} fill="rgb(147 185 245 / 0.45)" />
                    {p}
                  </a>
                </li>
              ))}
              <li>
                <a href={`mailto:${COMPANY.email}`} className="flex items-center gap-3 text-white hover:text-kicker" data-track="footer_email">
                  <Icon name="email" size={20} fill="rgb(147 185 245 / 0.45)" />
                  {COMPANY.email}
                </a>
              </li>
              <li className="flex gap-3">
                <Icon name="kraj" size={20} fill="rgb(147 185 245 / 0.45)" className="mt-0.5 shrink-0 text-white" />
                <span>
                  {COMPANY.street}
                  <br />
                  {COMPANY.postal} {COMPANY.city}
                  {locale === 'en' && ', Poland'}
                </span>
              </li>
            </ul>
            <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.04] p-5">
              <p className="text-xs uppercase tracking-[0.14em] text-kicker">{f.manager}</p>
              <p className="mt-2 font-semibold">{CONTACT_PERSON.name}</p>
              <p className="text-sm text-ice">{CONTACT_PERSON.role[locale]}</p>
              <a href={`mailto:${CONTACT_PERSON.email}`} className="mt-2 block text-sm text-white hover:text-kicker">
                {CONTACT_PERSON.email}
              </a>
            </div>
          </div>
        </div>
        <div aria-hidden className="mt-24 select-none overflow-hidden">
          {/* SVG z textLength: napis zawsze wypełnia dokładnie szerokość kontenera, niezależnie od ekranu */}
          <svg viewBox="0 0 1000 128" className="block h-auto w-full" preserveAspectRatio="xMidYMid meet">
            <text x="2" y="100" textLength="996" lengthAdjust="spacing" className="font-serif" fontSize="122" fontWeight="500" fill="rgb(255 255 255 / 0.07)">
              Rulity Consulting
            </text>
          </svg>
        </div>
        <div className="flex flex-col gap-6 border-t border-white/10 py-8 text-xs text-ice/80 md:flex-row md:items-center md:justify-between">
          <p className="max-w-3xl leading-relaxed">
            {COMPANY.legalName} · {COMPANY.street}, {COMPANY.postal} {COMPANY.city} · KRS {COMPANY.krs} · NIP {COMPANY.nip} · REGON {COMPANY.regon} · {COMPANY.court} · {f.capital} {COMPANY.capital}
          </p>
          <div className="flex shrink-0 flex-wrap gap-x-5 gap-y-2">
            <Link href={href(locale, 'privacy')} className="hover:text-white">{f.privacy}</Link>
            <Link href={href(locale, 'cookies')} className="hover:text-white">{f.cookies}</Link>
            <CookieSettingsLink className="hover:text-white">{f.cookieSettings}</CookieSettingsLink>
            <Link href={href(locale, 'siteTerms')} className="hover:text-white">{f.terms}</Link>
            <span>© {new Date().getFullYear()} Rulity Consulting</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
