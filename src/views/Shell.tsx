import { archivo, sourceSerif } from '@/lib/fonts';
import { MobileCta } from '@/components/layout/MobileCta';
import { Toaster } from '@/components/ui/Toaster';
import { RevealObserver } from '@/components/motion/RevealObserver';
import { IconSprite } from '@/components/icons/IconSprite';
import { BackToTop } from '@/components/layout/BackToTop';
import type { Metadata, Viewport } from 'next';
import '@/app/globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { SmoothScroll } from '@/components/motion/SmoothScroll';
import { ScrollProgress } from '@/components/motion/ScrollProgress';
import { CookieBanner } from '@/components/consent/CookieBanner';
import { Tracker } from '@/components/consent/Tracker';
import { consentHeadScript } from '@/components/consent/headScript';
import { getIndustries, getPillars } from '@/lib/content';
import { jsonLd, orgLd } from '@/lib/seo';
import { BASE_PATH, INDEXABLE, SITE_URL } from '@/lib/site';
import { TRACKING } from '@/lib/tracking';
import { HTML_LANG, type Locale } from '@/i18n/config';
import { ui } from '@/i18n/ui';

export function shellMetadata(locale: Locale): Metadata {
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: locale === 'pl' ? 'Rulity Consulting – kancelaria prawna dla e-commerce' : 'Rulity Consulting – law firm for e-commerce', template: '%s | Rulity Consulting' },
    applicationName: 'Rulity Consulting',
    icons: {
      icon: [
        { url: `${BASE_PATH}/favicon.ico`, sizes: '48x48' },
        { url: `${BASE_PATH}/icon.svg`, type: 'image/svg+xml' },
        { url: `${BASE_PATH}/icon-32.png`, sizes: '32x32', type: 'image/png' },
      ],
      apple: [{ url: `${BASE_PATH}/apple-touch-icon.png`, sizes: '180x180' }],
    },
    manifest: `${BASE_PATH}/manifest.webmanifest`,
    robots: INDEXABLE ? undefined : { index: false, follow: false },
    formatDetection: { telephone: false },
  };
}

export const shellViewport: Viewport = { themeColor: '#1a3c58', width: 'device-width', initialScale: 1, viewportFit: 'cover' };

/** Wspólny szkielet strony (html, nagłówek, stopka, zgody, pomiar) dla obu języków. */
export function Shell({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  const pillars = getPillars(locale).map((p) => ({ key: p.key, name: p.name, slug: p.slug, icon: p.icon }));
  return (
    <html lang={HTML_LANG[locale]} className={`${archivo.variable} ${sourceSerif.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <script dangerouslySetInnerHTML={{ __html: consentHeadScript() }} />
        {/* Intro z sygnetem: tylko pierwsza wizyta w sesji, bez ograniczonego ruchu; nie blokuje treści (rysuje się nad nią, ~0,9 s) */}
        <script dangerouslySetInnerHTML={{ __html: "try{if(!sessionStorage.getItem('rc-intro')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('rc-intro');sessionStorage.setItem('rc-intro','1');setTimeout(function(){document.documentElement.classList.remove('rc-intro')},1400)}}catch(e){}" }} />
        <link rel="preload" href={`${BASE_PATH}/brand/logo-white.svg`} as="image" />
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(orgLd(locale))} />
      </head>
      <body className="min-h-dvh bg-white">
        {TRACKING.gtm && (
          <noscript>
            <iframe src={`https://www.googletagmanager.com/ns.html?id=${TRACKING.gtm}`} height="0" width="0" style={{ display: 'none', visibility: 'hidden' }} title="gtm" />
          </noscript>
        )}
        <a href="#tresc" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-white focus:px-4 focus:py-2">
          {ui(locale).skip}
        </a>
        <div className="intro-curtain" aria-hidden>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${BASE_PATH}/brand/sygnet-white.svg`} alt="" width={88} height={88} />
        </div>
        <IconSprite />
        <ScrollProgress />
        <RevealObserver />
        <SmoothScroll />
        <Header locale={locale} pillars={pillars} industries={getIndustries(locale).map((i) => ({ slug: i.slug, name: i.name, icon: i.icon }))} />
        <MobileCta locale={locale} />
        <BackToTop />
        <main id="tresc">{children}</main>
        <Footer locale={locale} />
        <CookieBanner />
        <Toaster />
        <Tracker />
      </body>
    </html>
  );
}
