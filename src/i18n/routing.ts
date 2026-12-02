import {defineRouting} from 'next-intl/routing';
import {createNavigation} from 'next-intl/navigation';

export const locales = ['en', 'es', 'fr', 'zh', 'pt', 'id', 'ru', 'de', 'tr', 'ar'] as const;
// Additional languages remain accessible while editorial review is pending.
export const indexedLocales = ['en'] as const;
export const defaultLocale = 'en';

export const routing = defineRouting({
  locales,
  defaultLocale,
  localePrefix: 'as-needed',
  alternateLinks: false,
  localeDetection: false,
});

export const {Link, redirect, usePathname, useRouter} =
  createNavigation(routing);
