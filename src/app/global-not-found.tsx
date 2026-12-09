import { archivo, sourceSerif } from '@/lib/fonts';
import './globals.css';
import type { Metadata } from 'next';
import { BASE_PATH } from '@/lib/site';

export const metadata: Metadata = { title: '404 – Rulity Consulting', description: 'Nie znaleziono strony. Page not found.', robots: { index: false, follow: true } };

/** Strona 404 dla obu języków (adresy, których nie ma w serwisie). */
export default function GlobalNotFound() {
  return (
    <html lang="pl" className={`${archivo.variable} ${sourceSerif.variable}`}>
      <body className="bg-ink-gradient grid min-h-screen place-items-center px-6 text-white">
        <div className="max-w-xl text-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${BASE_PATH}/brand/logo-white.svg`} alt="Rulity Consulting" className="mx-auto h-12 w-auto" />
          <p className="kicker mt-14 text-kicker">404</p>
          <h1 className="display mt-4 text-5xl">Tej strony tu nie ma.</h1>
          <p className="mt-4 text-ice">This page doesn’t exist.</p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <a href={`${BASE_PATH}/`} className="rounded-full bg-white px-6 py-3 font-semibold text-ink">Strona główna</a>
            <a href={`${BASE_PATH}/en/`} className="rounded-full border border-white/30 px-6 py-3 font-semibold text-white">Home (EN)</a>
          </div>
        </div>
      </body>
    </html>
  );
}
