'use client';
import { usePathname } from 'next/navigation';
import { localeFromPath, type Locale } from './config';

/** Język bieżącej strony w komponentach klienckich (na podstawie adresu). */
export function useLocale(): Locale {
  return localeFromPath(usePathname() ?? '/');
}
