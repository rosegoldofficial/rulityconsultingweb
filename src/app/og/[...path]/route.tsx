import fs from 'node:fs';
import path from 'node:path';
import { ImageResponse } from 'next/og';
import { ogEntries } from '@/lib/og-registry';

export const dynamic = 'force-static';
export const dynamicParams = false;

const read = (p: string) => fs.readFileSync(path.join(process.cwd(), p));
const svgUri = (p: string) => `data:image/svg+xml;base64,${read(p).toString('base64')}`;

/** Każda podstrona dostaje własny obrazek do udostępniania: /og/<ścieżka>/og.png (1200×630). */
export function generateStaticParams() {
  return [...ogEntries().keys()].map((p) => ({ path: [...p.split('/').filter(Boolean), 'og.png'] }));
}

export async function GET(_req: Request, ctx: { params: Promise<{ path: string[] }> }) {
  const { path: segs } = await ctx.params;
  const key = `/${segs.slice(0, -1).join('/')}${segs.length > 1 ? '/' : ''}`;
  const e = ogEntries().get(key)!;
  const len = e.title.length;
  const size = len > 90 ? 52 : len > 60 ? 62 : len > 35 ? 74 : 88;
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '64px 72px', background: 'linear-gradient(135deg, #12304a 0%, #1a3c58 45%, #214c70 100%)', color: '#fff', fontFamily: 'Archivo', position: 'relative' }}>
        {/* siatka i sygnet w tle */}
        <div style={{ position: 'absolute', inset: 0, display: 'flex', backgroundImage: 'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)', backgroundSize: '80px 80px' }} />
        <div style={{ position: 'absolute', left: -160, top: 140, width: 520, height: 520, borderRadius: 9999, background: 'rgba(37,99,235,0.35)', filter: 'blur(120px)', display: 'flex' }} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={svgUri('public/brand/sygnet-white.svg')} width={560} height={562} alt="" style={{ position: 'absolute', right: -120, top: -60, opacity: 0.07, transform: 'rotate(14.88deg)' }} />
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={svgUri("public/brand/logo-white.svg")} width={233} height={64} alt="" />
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 22, color: '#d7e6f3' }}>
            {e.flag && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={svgUri(`public/flags/${e.flag}.svg`)} width={40} height={40} alt="" />
            )}
            {e.locale === 'pl' ? 'PL' : 'EN'}
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', maxWidth: 980 }}>
          <div style={{ fontSize: 24, letterSpacing: 5, textTransform: 'uppercase', color: '#93b9f5', fontWeight: 600 }}>{e.kicker}</div>
          <div style={{ marginTop: 22, fontFamily: 'Source Serif', fontSize: size, lineHeight: 1.08, letterSpacing: -1 }}>{e.title}</div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 24, color: '#d7e6f3' }}>
          <span>rulityconsulting.pl</span>
          <span style={{ display: 'flex', height: 6, width: 120, borderRadius: 9999, background: '#2563eb' }} />
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: 'Archivo', data: read('assets/og/Archivo-Regular.ttf'), weight: 400 },
        { name: 'Archivo', data: read('assets/og/Archivo-SemiBold.ttf'), weight: 600 },
        { name: 'Source Serif', data: read('assets/og/SourceSerif4-Medium.ttf'), weight: 500 },
      ],
    },
  );
}
