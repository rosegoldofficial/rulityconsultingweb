import type { Metadata, Viewport } from 'next';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { SmoothScroll } from '@/components/motion/SmoothScroll';
import { ScrollProgress } from '@/components/motion/ScrollProgress';
import { CookieBanner } from '@/components/consent/CookieBanner';
import { Tracker } from '@/components/consent/Tracker';
import { consentHeadScript } from '@/components/consent/headScript';
import { ORG_LD, jsonLd } from '@/lib/seo';
import { BASE_PATH, INDEXABLE, SITE_URL } from '@/lib/site';
import { TRACKING } from '@/lib/tracking';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: 'Rulity Consulting – kancelaria prawna dla e-commerce', template: '%s | Rulity Consulting' },
  description: 'Kancelaria prawna dla e-commerce. Rejestracje EPR w 27 krajach UE, regulaminy sklepów na 30 rynków, ochrona marki na marketplace, umowy i obsługa biznesu.',
  applicationName: 'Rulity Consulting',
  icons: { icon: `${BASE_PATH}/brand/sygnet.svg` },
  robots: INDEXABLE ? undefined : { index: false, follow: false },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: '#1a3c58',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pl">
      <head>
        <script dangerouslySetInnerHTML={{ __html: consentHeadScript() }} />
        <link rel="preload" href={`${BASE_PATH}/brand/logo-white.svg`} as="image" />
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(ORG_LD)} />
      </head>
      <body className="min-h-screen bg-white">
        {TRACKING.gtm && (
          <noscript>
            <iframe src={`https://www.googletagmanager.com/ns.html?id=${TRACKING.gtm}`} height="0" width="0" style={{ display: 'none', visibility: 'hidden' }} title="gtm" />
          </noscript>
        )}
        <a href="#tresc" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-white focus:px-4 focus:py-2">
          Przejdź do treści
        </a>
        <ScrollProgress />
        <SmoothScroll />
        <Header />
        <main id="tresc">{children}</main>
        <Footer />
        <CookieBanner />
        <Tracker />
      </body>
    </html>
  );
}
