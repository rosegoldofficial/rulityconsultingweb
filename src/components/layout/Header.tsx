'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { COMPANY, tel } from '@/lib/site';
import { href, switchPath, type Locale, EPR_CHECK_SLUG } from '@/i18n/config';
import { ui } from '@/i18n/ui';
import { Logo } from '../ui/Logo';
import { Icon, ArrowUpRight } from '../icons/Icon';
import { Magnetic } from '../motion/Magnetic';

export type NavPillar = { key: 'ecommerce' | 'crossborder' | 'biznes'; name: string; slug: string; icon: string };

function buildNav(locale: Locale, pillars: NavPillar[]) {
  const t = ui(locale).nav;
  return [
    {
      label: t.services,
      href: href(locale, 'services'),
      children: [
        ...pillars.map((p) => ({ label: p.name, href: href(locale, 'offer', p.slug), desc: t.mega.pillarDesc[p.key], icon: p.icon })),
        { label: t.mega.eprTitle, href: href(locale, 'epr'), desc: t.mega.eprDesc, icon: 'recykling' },
        { label: locale === 'pl' ? 'Sprawdź obowiązki EPR' : 'Check EPR obligations', href: href(locale, 'epr', EPR_CHECK_SLUG[locale]), desc: locale === 'pl' ? 'Bezpłatne narzędzie: 3 pytania, 1 minuta' : 'Free tool: 3 questions, 1 minute', icon: 'checklista' },
        { label: t.mega.termsTitle, href: href(locale, 'terms'), desc: t.mega.termsDesc, icon: 'przepisy' },
        { label: t.mega.nis2Title, href: href(locale, 'nis2'), desc: t.mega.nis2Desc, icon: 'bezpieczenstwo' },
      ],
    },
    { label: t.packages, href: href(locale, 'offer') },
    { label: t.clients, href: href(locale, 'clients') },
    { label: t.about, href: href(locale, 'about') },
    { label: t.insights, href: href(locale, 'insights') },
    { label: t.careers, href: href(locale, 'careers') },
  ];
}

export function Header({ locale, pillars }: { locale: Locale; pillars: NavPillar[] }) {
  const pathname = usePathname();
  const t = ui(locale);
  const NAV = buildNav(locale, pillars);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const other: Locale = locale === 'pl' ? 'en' : 'pl';

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      setHidden(y > 420 && y > last + 4);
      if (y < last - 4) setHidden(false);
      last = y;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(null);
    setMobile(false);
  }, [pathname]);

  useEffect(() => {
    document.documentElement.style.overflow = mobile ? 'hidden' : '';
  }, [mobile]);

  const light = mobile || !scrolled;
  const home = href(locale, 'home');
  const otherHref = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}${switchPath(pathname, other)}`;

  const langCls = 'grid h-10 min-w-10 place-items-center rounded-full border px-2.5 text-xs font-bold tracking-[0.08em] transition-colors';

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 transition-transform duration-500 ease-[var(--ease-out-expo)] ${hidden && !open ? '-translate-y-full' : 'translate-y-0'}`} onMouseLeave={() => setOpen(null)}>
        <div
          className={`mx-auto mt-3 flex max-w-[1320px] items-center justify-between gap-6 rounded-full px-4 py-2.5 transition-all duration-500 sm:mx-4 lg:mx-auto lg:px-6 ${
            light ? 'bg-transparent' : 'mx-3 border border-ink/10 bg-white/80 shadow-[0_12px_40px_-20px_rgb(26_60_88/0.35)] backdrop-blur-xl'
          }`}
        >
          <Link href={home} className="relative z-10 shrink-0" aria-label={`Rulity Consulting – ${t.home}`}>
            <Logo variant={light ? 'white' : 'color'} className="h-9 w-auto sm:h-10" />
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label={t.nav.mainMenu}>
            {NAV.map((item) => {
              const active = pathname.startsWith(item.href) || (item.children?.some((c) => pathname.startsWith(c.href)) ?? false);
              return (
                <div key={item.href} className="relative" onMouseEnter={() => setOpen(item.children ? item.label : null)}>
                  <Link
                    href={item.href}
                    className={`relative flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[0.92rem] font-medium transition-colors xl:px-4 ${light ? 'text-white/85 hover:text-white' : 'text-ink/75 hover:text-ink'} ${active ? (light ? 'text-white' : 'text-ink') : ''}`}
                    aria-expanded={item.children ? open === item.label : undefined}
                    onFocus={() => setOpen(item.children ? item.label : null)}
                  >
                    {item.label}
                    {item.children && (
                      <svg width="10" height="10" viewBox="0 0 10 10" className={`transition-transform ${open === item.label ? 'rotate-180' : ''}`} aria-hidden>
                        <path d="M2 4l3 3 3-3" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" />
                      </svg>
                    )}
                    {active && <motion.span layoutId="nav-dot" className={`absolute -bottom-0.5 left-1/2 size-1 -translate-x-1/2 rounded-full ${light ? 'bg-kicker' : 'bg-blue'}`} />}
                  </Link>
                </div>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <a href={tel(COMPANY.mainPhone)} data-track="header_phone" className={`hidden items-center gap-2 rounded-full px-3 py-2 text-sm font-medium 2xl:flex ${light ? 'text-white/85 hover:text-white' : 'text-ink/75 hover:text-ink'}`}>
              <Icon name="telefon" size={18} fill={light ? 'rgb(147 185 245 / 0.5)' : undefined} />
              {COMPANY.mainPhone}
            </a>
            <a href={otherHref} hrefLang={other} lang={other} title={t.otherLangLabel} aria-label={t.otherLangLabel} data-track={`lang_switch_${other}`} className={`${langCls} hidden sm:grid ${light ? 'border-white/25 text-white hover:border-white/60' : 'border-ink/15 text-ink hover:border-ink/40'}`}>
              {t.otherLang}
            </a>
            <div className="hidden sm:block">
              <Magnetic strength={0.2}>
                <Link href={href(locale, 'contact')} data-track="header_cta" className={`group inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${light ? 'bg-white text-ink hover:bg-paper' : 'bg-ink text-white hover:bg-blue'}`}>
                  {t.cta.consultation}
                  <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:rotate-45" />
                </Link>
              </Magnetic>
            </div>
            <button
              type="button"
              className={`relative grid size-11 place-items-center rounded-full lg:hidden ${light ? 'text-white' : 'text-ink'}`}
              aria-label={mobile ? t.nav.closeMenu : t.nav.openMenu}
              aria-expanded={mobile}
              onClick={() => setMobile((v) => !v)}
            >
              <span className={`absolute h-[1.5px] w-5 bg-current transition-transform duration-300 ${mobile ? 'rotate-45' : '-translate-y-1'}`} />
              <span className={`absolute h-[1.5px] w-5 bg-current transition-transform duration-300 ${mobile ? '-rotate-45' : 'translate-y-1'}`} />
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -8, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -8, filter: 'blur(6px)' }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="mx-auto mt-2 hidden max-w-[1320px] px-4 lg:block"
            >
              <div className="grid grid-cols-[1.2fr_2fr] overflow-hidden rounded-[28px] border border-ink/10 bg-white shadow-[0_30px_80px_-30px_rgb(26_60_88/0.45)]">
                <div className="bg-ink-gradient relative overflow-hidden p-8 text-white">
                  <div className="grid-lines absolute inset-0 opacity-60" />
                  <p className="kicker relative text-kicker">{t.nav.services}</p>
                  <p className="display relative mt-4 text-3xl">{t.nav.mega.panelTitle}</p>
                  <Link href={href(locale, 'services')} className="relative mt-8 inline-flex items-center gap-2 text-sm font-semibold text-white">
                    {t.nav.mega.all} <ArrowUpRight size={16} />
                  </Link>
                </div>
                <div className="grid grid-cols-2 gap-1 p-3">
                  {NAV.find((n) => n.label === open)?.children?.map((c) => (
                    <Link key={c.href} href={c.href} className="spotlight group flex gap-4 rounded-2xl p-4 transition-colors hover:bg-paper">
                      <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-paper text-ink transition-colors group-hover:bg-white">
                        <Icon name={c.icon ?? 'informacja'} size={24} />
                      </span>
                      <span>
                        <span className="block font-semibold text-ink">{c.label}</span>
                        <span className="mt-0.5 block text-sm text-muted">{c.desc}</span>
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <AnimatePresence>
        {mobile && (
          <motion.div
            className="bg-ink-gradient fixed inset-0 z-40 overflow-y-auto px-6 pb-10 pt-28 text-white lg:hidden"
            initial={{ clipPath: 'circle(0% at 92% 6%)' }}
            animate={{ clipPath: 'circle(150% at 92% 6%)' }}
            exit={{ clipPath: 'circle(0% at 92% 6%)' }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            <nav className="flex flex-col" aria-label={t.nav.mobileMenu}>
              {[{ label: t.home, href: home }, ...NAV, { label: t.nav.contact, href: href(locale, 'contact') }].map((item, i) => (
                <motion.div key={item.href} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + i * 0.05 }}>
                  <Link href={item.href} className="display flex items-center justify-between border-b border-white/10 py-4 text-3xl">
                    {item.label}
                    <ArrowUpRight size={20} className="text-kicker" />
                  </Link>
                  {'children' in item && item.children && (
                    <div className="grid grid-cols-1 gap-1 py-3">
                      {item.children.map((c) => (
                        <Link key={c.href} href={c.href} className="flex items-center gap-3 py-1.5 text-ice">
                          <Icon name={c.icon ?? 'informacja'} size={20} fill="rgb(147 185 245 / 0.45)" className="text-white" />
                          {c.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </motion.div>
              ))}
            </nav>
            <div className="mt-10 flex items-center justify-between gap-4">
              <div className="space-y-2 text-ice">
                <a href={tel(COMPANY.mainPhone)} className="block text-xl font-semibold text-white">
                  {COMPANY.mainPhone}
                </a>
                <a href={`mailto:${COMPANY.email}`} className="block">
                  {COMPANY.email}
                </a>
              </div>
              <a href={otherHref} hrefLang={other} lang={other} className={`${langCls} border-white/30 text-white`}>
                {t.otherLang}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
