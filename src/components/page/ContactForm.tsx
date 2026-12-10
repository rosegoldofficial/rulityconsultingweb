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
          // szkielet formularza (kształt pól CRM) zamiast paska ładowania
          <div className="absolute inset-0 z-10 space-y-5 rounded-xl bg-white px-2 pt-2 sm:px-16" aria-hidden>
            {[0, 1].map((i) => (
              <div key={i}>
                <div className="skeleton h-3 w-28 rounded" />
                <div className="skeleton mt-3 h-10 rounded-lg" />
              </div>
            ))}
            <div className="grid grid-cols-2 gap-4">
              {[0, 1].map((i) => (
                <div key={i}>
                  <div className="skeleton h-3 w-20 rounded" />
                  <div className="skeleton mt-3 h-10 rounded-lg" />
                </div>
              ))}
            </div>
            <div>
              <div className="skeleton h-3 w-36 rounded" />
              <div className="skeleton mt-3 h-24 rounded-lg" />
            </div>
            {[0, 1].map((i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="skeleton size-4 rounded" />
                <div className="skeleton h-3 w-64 max-w-[70%] rounded" />
              </div>
            ))}
            <div className="skeleton mx-auto h-11 w-36 rounded-full" />
          </div>
        )}
        <iframe
          ref={ref}
          src={LINKS.crmForm}
          title={t.iframeTitle}
          loading="lazy"
          onLoad={() => {
            setTimeout(() => setLoaded(true), 500);
            track('form_view', { form_name: 'contact', form_provider: 'rulity_crm' });
          }}
          className="block h-[960px] w-full border-0 sm:h-[700px]"
        />
      </div>
    </div>
  );
}
