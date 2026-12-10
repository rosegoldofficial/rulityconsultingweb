'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { href, type Locale } from '@/i18n/config';
import { ui } from '@/i18n/ui';
import { COMPANY, tel } from '@/lib/site';
import { Icon } from '../icons/Icon';

/**
 * Stały pasek „Zadzwoń / Umów konsultację” na telefonie.
 * Pojawia się po przewinięciu hero, chowa się nad stopką i na stronie kontaktu.
 */
export function MobileCta({ locale }: { locale: Locale }) {
  const t = ui(locale);
  const pathname = usePathname();
  const [show, setShow] = useState(false);
  const contact = href(locale, 'contact');
  const path = pathname?.replace(/\/?$/, '/') ?? '';
  const onContact = path.endsWith(contact) || /\/epr\/(sprawdz-obowiazki|check-obligations)\/$/.test(path);

  useEffect(() => {
    let footerVisible = false;
    const footer = document.querySelector('footer');
    const io = footer ? new IntersectionObserver(([e]) => { footerVisible = e.isIntersecting; update(); }) : null;
    if (footer && io) io.observe(footer);
    function update() {
      setShow(window.scrollY > 520 && !footerVisible);
    }
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => {
      window.removeEventListener('scroll', update);
      io?.disconnect();
    };
  }, [pathname]);

  if (onContact) return null;
  return (
    <div
      aria-hidden={!show}
      className={`fixed inset-x-3 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] z-40 grid grid-cols-[auto_1fr] gap-2 rounded-full border border-ink/10 bg-white/90 p-1.5 shadow-[0_20px_50px_-15px_rgb(26_60_88/0.5)] backdrop-blur-md transition-all duration-500 ease-[var(--ease-out-expo)] lg:hidden ${show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-[140%] opacity-0'}`}
    >
      <a href={tel(COMPANY.mainPhone)} data-track="mobile_bar_call" tabIndex={show ? 0 : -1} className="inline-flex items-center gap-2 rounded-full border border-ink/15 px-4 py-3 text-sm font-semibold text-ink">
        <Icon name="telefon" size={18} /> {locale === 'pl' ? 'Zadzwoń' : 'Call'}
      </a>
      <Link href={contact} data-track="mobile_bar_consultation" tabIndex={show ? 0 : -1} className="inline-flex items-center justify-center gap-2 rounded-full bg-blue px-4 py-3 text-sm font-semibold text-white">
        {t.cta.book}
      </Link>
    </div>
  );
}
