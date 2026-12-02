'use client';

import { useEffect, useState } from 'react';
import { Globe, Check } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react';
import {
  locales,
  LOCALE_CONFIG,
  getLocaleMetadata,
  Link,
  usePathname,
} from '@/i18n/routing';

export default function LanguageSwitcher() {
  const pathname = usePathname();
  const locale = useLocale();
  const t = useTranslations('LanguageSwitcher');
  const [querySuffix, setQuerySuffix] = useState('');

  useEffect(() => {
    setQuerySuffix(typeof window !== 'undefined' ? window.location.search : '');
  }, [pathname]);

  const currentLang = getLocaleMetadata(locale);
  const targetHref = `${pathname}${querySuffix}`;

  const persistPreference = (code: string) => {
    try {
      document.cookie = `NEXT_LOCALE=${code}; path=/; max-age=31536000; SameSite=Lax`;
    } catch {}
  };

  return (
    <div className="relative inline-block text-start">
      <Menu>
        <MenuButton
          aria-label={t('selectLanguage', { current: currentLang.nativeName })}
          className="inline-flex items-center justify-center gap-1.5 w-full px-3 py-2 sm:py-2.5 text-sm font-bold text-gray-700 dark:text-gray-200 bg-gray-100 dark:bg-gray-800 rounded-xl hover:bg-gray-200 dark:hover:bg-gray-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 transition-colors border border-gray-200 dark:border-gray-700"
        >
          <Globe className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" aria-hidden="true" />
          <span>{currentLang.shortLabel}</span>
        </MenuButton>

        <MenuItems
          transition
          className="absolute end-0 z-50 mt-2 w-52 ltr:origin-top-right rtl:origin-top-left rounded-xl bg-white dark:bg-gray-800 shadow-lg ring-1 ring-black/5 dark:ring-white/10 focus:outline-none transition duration-100 ease-out data-[closed]:scale-95 data-[closed]:opacity-0"
        >
          <div className="p-1.5 max-h-72 overflow-y-auto custom-scrollbar">
            {locales.map((code) => {
              const lang = LOCALE_CONFIG[code];
              const isSelected = code === locale;
              return (
                <MenuItem key={code}>
                  <Link
                    href={targetHref}
                    locale={code}
                    lang={code}
                    hrefLang={code}
                    onClick={() => persistPreference(code)}
                    aria-current={isSelected ? 'true' : undefined}
                    className={`data-[focus]:bg-indigo-50 dark:data-[focus]:bg-indigo-900/30 data-[focus]:text-indigo-700 dark:data-[focus]:text-indigo-300 flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-sm transition-colors ${
                      isSelected
                        ? 'bg-indigo-50/80 dark:bg-indigo-900/25 text-indigo-700 dark:text-indigo-300 font-bold'
                        : 'text-gray-700 dark:text-gray-200 font-medium'
                    }`}
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      <span className="inline-flex items-center justify-center w-7 h-5 text-[11px] font-bold rounded bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 shrink-0">
                        {lang.shortLabel}
                      </span>
                      <span className="truncate">{lang.nativeName}</span>
                    </span>
                    {isSelected && <Check className="w-4 h-4 shrink-0" aria-hidden="true" />}
                  </Link>
                </MenuItem>
              );
            })}
          </div>
        </MenuItems>
      </Menu>
    </div>
  );
}
