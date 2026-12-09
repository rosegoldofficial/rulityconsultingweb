'use client';
import Link from 'next/link';
import { useState } from 'react';
import { track } from '@/lib/tracking';
import { Icon } from '../icons/Icon';
import { useLocale } from '@/i18n/useLocale';
import { href } from '@/i18n/config';
import { ui } from '@/i18n/ui';


/**
 * Formularz kontaktowy – na razie bez wysyłki (podłączenie do CRM na końcu projektu).
 * Mierzy już form_start i form_submit_attempt w dataLayer.
 */
export function ContactForm() {
  const locale = useLocale();
  const t = ui(locale).form;
  const TOPICS = t.topics;
  const [started, setStarted] = useState(false);
  const [sent, setSent] = useState(false);
  const [topics, setTopics] = useState<string[]>([]);
  const onFocus = () => {
    if (!started) {
      setStarted(true);
      track('form_start', { form_name: 'contact' });
    }
  };
  return (
    <form
      className="rounded-[28px] border border-ice bg-white p-8 shadow-[0_30px_70px_-40px_rgb(26_60_88/0.5)] lg:p-10"
      onFocus={onFocus}
      onSubmit={(e) => {
        e.preventDefault();
        track('form_submit_attempt', { form_name: 'contact', form_topics: topics.join('|') });
        setSent(true);
      }}
      data-section="contact_form"
    >
      <p className="kicker text-blue">{t.kicker}</p>
      <h2 className="display mt-3 text-3xl text-ink">{t.title}</h2>
      <fieldset className="mt-8">
        <legend className="text-sm font-semibold text-ink">{t.topicsLabel}</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {TOPICS.map((t) => {
            const on = topics.includes(t);
            return (
              <button type="button" key={t} onClick={() => setTopics((s) => (on ? s.filter((x) => x !== t) : [...s, t]))} aria-pressed={on} className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${on ? 'border-blue bg-blue text-white' : 'border-ice text-ink hover:border-ink/30'}`}>
                {t}
              </button>
            );
          })}
        </div>
      </fieldset>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {[
          { n: 'name', l: t.name, t: 'text', a: 'name' },
          { n: 'company', l: t.company, t: 'text', a: 'organization' },
          { n: 'email', l: t.email, t: 'email', a: 'email' },
          { n: 'phone', l: t.phone, t: 'tel', a: 'tel' },
        ].map((f) => (
          <label key={f.n} className="block">
            <span className="text-sm font-semibold text-ink">{f.l}</span>
            <input name={f.n} type={f.t} autoComplete={f.a} className="mt-2 w-full rounded-2xl border border-ice bg-paper/50 px-4 py-3.5 text-ink outline-none transition-colors focus:border-blue focus:bg-white" />
          </label>
        ))}
      </div>
      <label className="mt-4 block">
        <span className="text-sm font-semibold text-ink">{t.message}</span>
        <textarea name="message" rows={5} className="mt-2 w-full resize-y rounded-2xl border border-ice bg-paper/50 px-4 py-3.5 text-ink outline-none transition-colors focus:border-blue focus:bg-white" placeholder={t.placeholder} />
      </label>
      {/* Zgody 1:1 jak w formularzu na rulity.pl/kontakt/ */}
      <label className="mt-5 flex items-start gap-3 text-sm text-muted">
        <input type="checkbox" required className="mt-1 size-4 accent-[var(--color-blue)]" />
        <span>
          {t.consentTerms[0]}
          <Link href={href(locale, 'siteTerms')} className="text-blue underline">
            {t.consentTerms[1]}
          </Link>
          {t.consentTerms[2]}
        </span>
      </label>
      <label className="mt-3 flex items-start gap-3 text-sm text-muted">
        <input type="checkbox" required className="mt-1 size-4 accent-[var(--color-blue)]" />
        <span>
          {t.consentPrivacy[0]}
          <Link href={href(locale, 'privacy')} className="text-blue underline">
            {t.consentPrivacy[1]}
          </Link>
          {t.consentPrivacy[2]}
        </span>
      </label>
      <button type="submit" className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-blue px-6 py-4 font-semibold text-white transition-colors hover:bg-blue-600 sm:w-auto">
        {t.submit}
      </button>
      {sent && (
        <p className="mt-5 flex items-center gap-3 rounded-2xl bg-paper p-4 text-sm text-ink" role="status">
          <Icon name="informacja" size={22} /> {t.notConnected}
        </p>
      )}
    </form>
  );
}
