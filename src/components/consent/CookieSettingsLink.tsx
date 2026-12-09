'use client';
import { openCookieSettings } from '@/lib/consent';

export function CookieSettingsLink({ className = '', children = 'Ustawienia cookies' }: { className?: string; children?: React.ReactNode }) {
  return (
    <button type="button" onClick={openCookieSettings} className={className} data-track="open_cookie_settings">
      {children}
    </button>
  );
}
