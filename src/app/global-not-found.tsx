import { archivo, sourceSerif } from '@/lib/fonts';
import './globals.css';
import type { Metadata } from 'next';
import { BASE_PATH } from '@/lib/site';

export const metadata: Metadata = { title: '404 – Rulity Consulting', description: 'Nie znaleziono strony. Page not found.', robots: { index: false, follow: true } };

const PARAGRAPHS = [
  'Strona, której szukasz, nie istnieje, nigdy nie istniała albo przeprowadziła się bez zgłoszenia zmiany adresu.',
  'Strona nie posiada numeru EPR. Sprawdziliśmy we wszystkich 27 krajach UE, także w Luksemburgu, na wszelki wypadek.',
  'Przeszukaliśmy również drobny druk regulaminu. Znaleźliśmy tam wyłącznie inne drobne druki.',
  'Odpowiedzialność za literówkę w adresie ponosi… umówmy się, że nikt. Sprawę uznaje się za polubownie zakończoną.',
];

/**
 * Strona 404 dla obu języków (adresy, których nie ma w serwisie).
 * Stylizowana na urzędowy protokół kancelarii – z przymrużeniem oka.
 */
export default function GlobalNotFound() {
  return (
    <html lang="pl" className={`${archivo.variable} ${sourceSerif.variable}`}>
      <body className="bg-ink-hero relative min-h-dvh overflow-x-clip px-5 py-10 text-white md:py-16">
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
          <span className="display absolute -right-10 top-1/2 -translate-y-1/2 select-none text-[clamp(14rem,38vw,34rem)] leading-none text-white/[0.04]">404</span>
        </div>

        <main className="relative mx-auto max-w-2xl">
          <a href={`${BASE_PATH}/`} className="inline-block">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`${BASE_PATH}/brand/logo-white.svg`} alt="Rulity Consulting" className="h-10 w-auto" />
          </a>

          <article className="nf-doc relative mt-10 overflow-hidden rounded-[28px] bg-white p-7 text-ink shadow-[0_40px_100px_-40px_rgb(0_0_0/0.6)] md:p-12">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-ice pb-5 text-sm text-muted">
              <span>Poznań, dziś, o tej godzinie</span>
              <span className="tabular">Sygn. akt: 404/NIE-MA/2026</span>
            </div>

            <h1 className="display mt-8 text-[clamp(2rem,6vw,3.2rem)] leading-[1.05]">
              Protokół zaginięcia <span className="text-blue">strony</span>
            </h1>
            <p className="mt-4 text-muted">Po przeprowadzeniu czynności wyjaśniających stwierdza się, co następuje:</p>

            <ol className="mt-8 space-y-5">
              {PARAGRAPHS.map((t, i) => (
                <li key={i} className="nf-par grid grid-cols-[2.5rem_1fr] gap-2 leading-relaxed" style={{ animationDelay: `${0.25 + i * 0.12}s` }}>
                  <span className="font-serif text-lg text-blue">§&nbsp;{i + 1}.</span>
                  <span>{t}</span>
                </li>
              ))}
            </ol>

            <div className="mt-10 flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="font-serif text-2xl italic text-ink/80">R. Consulting</p>
                <p className="mt-1 text-sm text-muted">Dział Odnajdywania Zaginionych Stron</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a href={`${BASE_PATH}/`} className="rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue">
                  Wróć na stronę główną
                </a>
                <a href={`${BASE_PATH}/kontakt/`} className="rounded-full border border-ink/15 px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-paper">
                  Zgłoś zaginięcie
                </a>
              </div>
            </div>

            <div aria-hidden className="nf-stamp pointer-events-none absolute bottom-36 right-4 w-max whitespace-nowrap md:bottom-auto md:right-10 md:top-20">
              <div className="rounded-xl border-[3px] border-blue/70 px-4 py-2 text-center font-bold leading-tight text-blue/70">
                <span className="block text-[0.65rem] tracking-[0.2em]">KANCELARIA RULITY</span>
                <span className="block text-lg md:text-xl">NIE ODNALEZIONO</span>
                <span className="block text-[0.65rem] tracking-[0.2em]">404 · BEZ ODWOŁANIA</span>
              </div>
            </div>
          </article>

          <p className="mt-8 text-center text-sm text-ice/80">
            Pierwsza konsultacja jest bezpłatna. Szukanie zaginionych stron również.
          </p>

          <p lang="en" className="mt-10 border-t border-white/10 pt-6 text-center text-sm text-ice/70">
            Page not found. Our lawyers searched everywhere, even the fine print.{' '}
            <a href={`${BASE_PATH}/en/`} className="font-semibold text-white underline decoration-white/30 underline-offset-4 hover:decoration-white">
              Go to the English homepage
            </a>
          </p>
        </main>
      </body>
    </html>
  );
}
