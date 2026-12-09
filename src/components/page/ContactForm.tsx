'use client';
import Link from 'next/link';
import { useState } from 'react';
import { track } from '@/lib/tracking';
import { Icon } from '../icons/Icon';

const TOPICS = ['Rejestracja EPR', 'Regulamin sklepu', 'Ochrona marki / marketplace', 'Umowy', 'Znak towarowy', 'Ekspansja zagraniczna', 'Windykacja', 'Pakiet stałej obsługi', 'Inny temat'];

/**
 * Formularz kontaktowy – na razie bez wysyłki (podłączenie do CRM na końcu projektu).
 * Mierzy już form_start i form_submit_attempt w dataLayer.
 */
export function ContactForm() {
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
      <p className="kicker text-blue">Formularz</p>
      <h2 className="display mt-3 text-3xl text-ink">Opisz krótko swoją sprawę</h2>
      <fieldset className="mt-8">
        <legend className="text-sm font-semibold text-ink">Czego dotyczy zapytanie?</legend>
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
          { n: 'name', l: 'Imię i nazwisko', t: 'text', a: 'name' },
          { n: 'company', l: 'Firma', t: 'text', a: 'organization' },
          { n: 'email', l: 'E-mail', t: 'email', a: 'email' },
          { n: 'phone', l: 'Telefon', t: 'tel', a: 'tel' },
        ].map((f) => (
          <label key={f.n} className="block">
            <span className="text-sm font-semibold text-ink">{f.l}</span>
            <input name={f.n} type={f.t} autoComplete={f.a} className="mt-2 w-full rounded-2xl border border-ice bg-paper/50 px-4 py-3.5 text-ink outline-none transition-colors focus:border-blue focus:bg-white" />
          </label>
        ))}
      </div>
      <label className="mt-4 block">
        <span className="text-sm font-semibold text-ink">Wiadomość</span>
        <textarea name="message" rows={5} className="mt-2 w-full resize-y rounded-2xl border border-ice bg-paper/50 px-4 py-3.5 text-ink outline-none transition-colors focus:border-blue focus:bg-white" placeholder="Na jakich rynkach sprzedajesz i z czym potrzebujesz pomocy?" />
      </label>
      {/* Zgody 1:1 jak w formularzu na rulity.pl/kontakt/ */}
      <label className="mt-5 flex items-start gap-3 text-sm text-muted">
        <input type="checkbox" required className="mt-1 size-4 accent-[var(--color-blue)]" />
        <span>
          Zapoznałem/am się i akceptuję postanowienia{' '}
          <Link href="/regulamin/" className="text-blue underline">
            Regulaminu
          </Link>
          .
        </span>
      </label>
      <label className="mt-3 flex items-start gap-3 text-sm text-muted">
        <input type="checkbox" required className="mt-1 size-4 accent-[var(--color-blue)]" />
        <span>
          Zapoznałem/am się z{' '}
          <Link href="/polityka-prywatnosci/" className="text-blue underline">
            Polityką prywatności
          </Link>
          .
        </span>
      </label>
      <button type="submit" className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-blue px-6 py-4 font-semibold text-white transition-colors hover:bg-blue-600 sm:w-auto">
        Wyślij wiadomość
      </button>
      {sent && (
        <p className="mt-5 flex items-center gap-3 rounded-2xl bg-paper p-4 text-sm text-ink" role="status">
          <Icon name="informacja" size={22} /> Formularz zostanie podłączony w kolejnym etapie. Do tego czasu zadzwoń lub napisz na biuro@rulity.pl.
        </p>
      )}
    </form>
  );
}
