'use client';
import { useState } from 'react';
import { track } from '@/lib/tracking';
import { toast } from '../ui/Toaster';

/** Udostępnianie artykułu: LinkedIn, e-mail, kopiuj link (bez zewnętrznych skryptów i cookies). */
export function ShareButtons({ title, label, copyLabel, copiedLabel }: { title: string; label: string; copyLabel: string; copiedLabel: string }) {
  const [copied, setCopied] = useState(false);
  const url = () => window.location.href.split('#')[0];
  const cls = 'inline-flex h-10 items-center gap-2 rounded-full border border-ice px-4 text-sm font-semibold text-ink transition-colors hover:border-ink/25';
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="mr-1 text-sm text-muted">{label}</span>
      <button type="button" className={cls} onClick={() => { track('share', { method: 'linkedin' }); window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url())}`, '_blank', 'noopener,width=600,height=640'); }}>
        LinkedIn
      </button>
      <button type="button" className={cls} onClick={() => { track('share', { method: 'email' }); window.location.href = `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(url())}`; }}>
        E-mail
      </button>
      <button
        type="button"
        className={cls}
        onClick={async () => {
          track('share', { method: 'copy_link' });
          try {
            await navigator.clipboard.writeText(url());
            setCopied(true);
            toast(copiedLabel === 'Skopiowano' ? 'Link skopiowany do schowka' : 'Link copied to clipboard');
            setTimeout(() => setCopied(false), 2000);
          } catch {}
        }}
      >
        <span aria-live="polite" key={String(copied)} className="swap-in">{copied ? `✓ ${copiedLabel}` : copyLabel}</span>
      </button>
    </div>
  );
}
