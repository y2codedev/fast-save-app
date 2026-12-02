'use client';

import React from 'react';
import { useTranslations } from 'next-intl';
import { COOKIE_CONSENT_OPEN_EVENT } from '@/lib/advertising';

export default function CookieSettingsTrigger({ className = '' }: { className?: string }) {
  const t = useTranslations('Footer');

  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new CustomEvent(COOKIE_CONSENT_OPEN_EVENT))}
      className={
        className ||
        'inline-flex items-center px-3 py-1.5 rounded-lg border border-indigo-200 dark:border-indigo-700 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 text-xs font-semibold hover:bg-indigo-100 dark:hover:bg-indigo-900/50 transition-colors'
      }
    >
      {t('cookieSettings')}
    </button>
  );
}
