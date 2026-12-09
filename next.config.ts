import type { NextConfig } from 'next';

// GitHub Pages serwuje stronę pod /<repo>/ – ścieżkę bazową podajemy w zmiennej.
// Na docelowej domenie (rulityconsulting.pl) zostawiamy ją pustą.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  basePath: basePath || undefined,
  images: { unoptimized: true },
  reactStrictMode: true,
  experimental: { globalNotFound: true },
};

export default nextConfig;
