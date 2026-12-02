import {defineRouting} from 'next-intl/routing';
import {createNavigation} from 'next-intl/navigation';

export const locales = ['en', 'es', 'fr', 'zh', 'pt', 'id', 'ru', 'de', 'tr', 'ar'] as const;
export type AppLocale = (typeof locales)[number];
export const indexedLocales = locales;
export const rtlLocales = ['ar'] as const;
export const defaultLocale: AppLocale = 'en';

export interface LocaleMetadata {
  code: AppLocale;
  shortLabel: string;
  nativeName: string;
  englishName: string;
  intlTag: string;
  ogLocale: string;
  dir: 'ltr' | 'rtl';
}

export const LOCALE_CONFIG: Record<AppLocale, LocaleMetadata> = {
  en: {
    code: 'en',
    shortLabel: 'EN',
    nativeName: 'English',
    englishName: 'English',
    intlTag: 'en-US',
    ogLocale: 'en_US',
    dir: 'ltr',
  },
  es: {
    code: 'es',
    shortLabel: 'ES',
    nativeName: 'Español',
    englishName: 'Spanish',
    intlTag: 'es-ES',
    ogLocale: 'es_ES',
    dir: 'ltr',
  },
  fr: {
    code: 'fr',
    shortLabel: 'FR',
    nativeName: 'Français',
    englishName: 'French',
    intlTag: 'fr-FR',
    ogLocale: 'fr_FR',
    dir: 'ltr',
  },
  zh: {
    code: 'zh',
    shortLabel: 'ZH',
    nativeName: '简体中文',
    englishName: 'Chinese (Simplified)',
    intlTag: 'zh-CN',
    ogLocale: 'zh_CN',
    dir: 'ltr',
  },
  pt: {
    code: 'pt',
    shortLabel: 'PT',
    nativeName: 'Português',
    englishName: 'Portuguese',
    intlTag: 'pt-BR',
    ogLocale: 'pt_BR',
    dir: 'ltr',
  },
  id: {
    code: 'id',
    shortLabel: 'ID',
    nativeName: 'Bahasa Indonesia',
    englishName: 'Indonesian',
    intlTag: 'id-ID',
    ogLocale: 'id_ID',
    dir: 'ltr',
  },
  ru: {
    code: 'ru',
    shortLabel: 'RU',
    nativeName: 'Русский',
    englishName: 'Russian',
    intlTag: 'ru-RU',
    ogLocale: 'ru_RU',
    dir: 'ltr',
  },
  de: {
    code: 'de',
    shortLabel: 'DE',
    nativeName: 'Deutsch',
    englishName: 'German',
    intlTag: 'de-DE',
    ogLocale: 'de_DE',
    dir: 'ltr',
  },
  tr: {
    code: 'tr',
    shortLabel: 'TR',
    nativeName: 'Türkçe',
    englishName: 'Turkish',
    intlTag: 'tr-TR',
    ogLocale: 'tr_TR',
    dir: 'ltr',
  },
  ar: {
    code: 'ar',
    shortLabel: 'AR',
    nativeName: 'العربية',
    englishName: 'Arabic',
    intlTag: 'ar',
    ogLocale: 'ar_AR',
    dir: 'rtl',
  },
};

export function isValidLocale(locale: string): locale is AppLocale {
  return (locales as readonly string[]).includes(locale);
}

export function getLocaleMetadata(locale: string): LocaleMetadata {
  return isValidLocale(locale) ? LOCALE_CONFIG[locale] : LOCALE_CONFIG[defaultLocale];
}

export function isRtlLocale(locale: string): boolean {
  return getLocaleMetadata(locale).dir === 'rtl';
}

export function getDirection(locale: string): 'ltr' | 'rtl' {
  return getLocaleMetadata(locale).dir;
}

export function stripLocalePrefix(pathname: string): string {
  const normalized = pathname.startsWith('/') ? pathname : `/${pathname}`;
  const segments = normalized.split('/');
  const firstSegment = segments[1];
  if (firstSegment && isValidLocale(firstSegment)) {
    const rest = `/${segments.slice(2).join('/')}`;
    return rest === '/' ? '/' : rest.replace(/\/+$/, '') || '/';
  }
  return normalized === '/' ? '/' : normalized.replace(/\/+$/, '') || '/';
}

export const routing = defineRouting({
  locales,
  defaultLocale,
  localePrefix: 'as-needed',
  alternateLinks: false,
  localeDetection: false,
});

export const {Link, redirect, usePathname, useRouter} =
  createNavigation(routing);
