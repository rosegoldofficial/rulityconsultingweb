'use client';
import { useEffect, useRef, useState } from 'react';
import { track } from '@/lib/tracking';
import { LINKS } from '@/lib/site';
import { useLocale } from '@/i18n/useLocale';
import { ui } from '@/i18n/ui';

/**
 * Formularz kontaktowy = formularz „www-form” z CRM Rulity (ten sam co na rulity.pl/kontakt/).
 * Zgłoszenie trafia prosto do CRM (lead + szansa sprzedaży + powiadomienie e-mail zespołu).
 * CRM nie przyjmuje wysyłek z innych domen (brak CORS), dlatego osadzamy go jako widżet.
 * Pomiar: form_view (widżet widoczny) i form_start (pierwsze kliknięcie w formularz).
 */
export function ContactForm() {
  const locale = useLocale();
  const t = ui(locale).form;
  const ref = useRef<HTMLIFrameElement>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let started = false;
    const onBlur = () => {
      // Kliknięcie w iframe zabiera fokus oknu – tak wiemy, że ktoś zaczął wypełniać formularz.
      if (!started && document.activeElement === ref.current) {
        started = true;
        track('form_start', { form_name: 'contact', form_provider: 'rulity_crm' });
      }
    };
    window.addEventListener('blur', onBlur);
    return () => window.removeEventListener('blur', onBlur);
  }, []);

  return (
    <div className="rounded-[28px] border border-ice bg-white p-6 shadow-[0_30px_70px_-40px_rgb(26_60_88/0.5)] sm:p-8 lg:p-10" data-section="contact_form">
      <p className="kicker text-blue">{t.kicker}</p>
      <h2 className="display mt-3 text-3xl text-ink">{t.title}</h2>
      <p className="mt-3 text-sm leading-relaxed text-muted">{t.lead}</p>
      <div className="relative mt-6 -mx-2">
        {!loaded && (
          <div className="absolute inset-0 grid place-items-center rounded-2xl bg-paper/60 text-sm text-muted" aria-hidden>
            <span className="h-1 w-24 animate-[shimmer_1.4s_linear_infinite] rounded-full bg-[linear-gradient(90deg,transparent,var(--color-blue),transparent)] bg-[length:200%_100%]" />
          </div>
        )}
        <iframe
          ref={ref}
          src={LINKS.crmForm}
          title={t.iframeTitle}
          loading="lazy"
          onLoad={() => {
            setLoaded(true);
            track('form_view', { form_name: 'contact', form_provider: 'rulity_crm' });
          }}
          className="block h-[960px] w-full border-0 sm:h-[700px]"
        />
      </div>
    </div>
  );
}
