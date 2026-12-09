import { Shell, shellMetadata, shellViewport } from '@/views/Shell';

export const metadata = shellMetadata('en');
export const viewport = shellViewport;

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Shell locale="en">{children}</Shell>;
}
