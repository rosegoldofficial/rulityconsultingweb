import Link from 'next/link';
import { CONTACT_PERSON, COMPANY, tel } from '@/lib/site';
import { href, type Locale } from '@/i18n/config';
import { ui } from '@/i18n/ui';
import { Icon, ArrowUpRight } from '../icons/Icon';

/** Boczny panel kontaktowy na podstronach z treścią (sticky). */
export function ContactAside({ topic, locale }: { topic?: string; locale: Locale }) {
  const t = ui(locale);
  return (
    <div className="bg-ink-gradient relative overflow-hidden rounded-[28px] p-7 text-white" data-section="aside_contact">
      <div className="grid-lines absolute inset-0 opacity-60" aria-hidden />
      <p className="kicker relative text-kicker">{t.section.asideKicker}</p>
      <p className="display relative mt-3 text-2xl leading-tight">{t.section.asideTitle(topic)}</p>
      <p className="relative mt-3 text-sm text-ice">{t.section.asideText}</p>
      <Link href={href(locale, 'contact')} data-track="aside_cta" className="group relative mt-6 flex items-center justify-between rounded-full bg-white px-5 py-3 text-sm font-semibold text-ink transition-colors hover:bg-kicker">
        {t.cta.book} <ArrowUpRight size={16} className="transition-transform group-hover:rotate-45" />
      </Link>
      <div className="relative mt-6 space-y-2 border-t border-white/10 pt-5 text-sm">
        <a href={tel(COMPANY.mainPhone)} className="flex items-center gap-3 hover:text-kicker">
          <Icon name="telefon" size={18} fill="rgb(147 185 245 / 0.45)" /> {COMPANY.mainPhone}
        </a>
        <a href={`mailto:${COMPANY.email}`} className="flex items-center gap-3 hover:text-kicker">
          <Icon name="email" size={18} fill="rgb(147 185 245 / 0.45)" /> {COMPANY.email}
        </a>
        <p className="pt-2 text-xs text-ice/80">
          {CONTACT_PERSON.name}, {CONTACT_PERSON.role[locale].toLowerCase()}
        </p>
      </div>
    </div>
  );
}
