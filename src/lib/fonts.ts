import localFont from 'next/font/local';

// next/font: preload + metryczne dopasowanie czcionki zastępczej (brak przeskoku układu przy podmianie fontu).
export const archivo = localFont({
  src: [
    { path: '../../public/fonts/Archivo-Regular.woff2', weight: '400' },
    { path: '../../public/fonts/Archivo-Medium.woff2', weight: '500' },
    { path: '../../public/fonts/Archivo-SemiBold.woff2', weight: '600' },
    { path: '../../public/fonts/Archivo-Bold.woff2', weight: '700' },
  ],
  variable: '--font-archivo',
  display: 'swap',
  fallback: ['ui-sans-serif', 'system-ui', 'sans-serif'],
});

export const sourceSerif = localFont({
  src: [
    { path: '../../public/fonts/SourceSerif4-Medium.woff2', weight: '500' },
    { path: '../../public/fonts/SourceSerif4-SemiBold.woff2', weight: '600' },
  ],
  variable: '--font-source-serif',
  display: 'swap',
  adjustFontFallback: 'Times New Roman',
  fallback: ['Georgia', 'serif'],
});
