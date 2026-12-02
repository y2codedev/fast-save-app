'use client';

import { Link as SiteLink } from '@/i18n/routing';
import { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { Cookie, X, Check, ShieldCheck, ExternalLink } from 'lucide-react';
import {
  COOKIE_CONSENT_EVENT,
  COOKIE_CONSENT_KEY,
  COOKIE_CONSENT_OPEN_EVENT,
} from '@/lib/advertising';

export default function CookieConsent() {
  const t = useTranslations('CookieConsent');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    try {
      const consent = localStorage.getItem(COOKIE_CONSENT_KEY);
      if (!consent) {
        timer = setTimeout(() => setVisible(true), 1200);
      }
    } catch {
      setVisible(true);
    }

    const handleReopen = () => setVisible(true);
    window.addEventListener(COOKIE_CONSENT_OPEN_EVENT, handleReopen);

    return () => {
      if (timer) clearTimeout(timer);
      window.removeEventListener(COOKIE_CONSENT_OPEN_EVENT, handleReopen);
    };
  }, []);

  const accept = () => {
    try {
      localStorage.setItem(COOKIE_CONSENT_KEY, 'accepted');
      window.dispatchEvent(new Event(COOKIE_CONSENT_EVENT));
    } catch {}
    setVisible(false);
  };

  const decline = () => {
    try {
      localStorage.setItem(COOKIE_CONSENT_KEY, 'declined');
      window.dispatchEvent(new Event(COOKIE_CONSENT_EVENT));
    } catch {}
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-label={t('ariaLabel')}
      className="fixed bottom-0 inset-x-0 z-[9999] p-3 sm:p-4 animate-in slide-in-from-bottom-2 duration-300"
    >
      <div className="max-w-5xl mx-auto bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-2xl shadow-black/10 dark:shadow-black/40 p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-900/40 flex items-center justify-center">
          <Cookie className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
        </div>

        <div className="flex-1 min-w-0 space-y-1 text-start">
          <p className="text-sm font-semibold text-gray-900 dark:text-white flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" />
            {t('title')}
          </p>
          <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
            {t('description')}{' '}
            <SiteLink
              href="/privacy"
              className="text-indigo-600 dark:text-indigo-400 underline hover:text-indigo-700 font-medium"
            >
              {t('privacyPolicy')}
            </SiteLink>
            {' · '}
            <a
              href="https://myadcenter.google.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-indigo-600 dark:text-indigo-400 underline hover:text-indigo-700 inline-flex items-center gap-0.5"
            >
              {t('adSettings')} <ExternalLink className="w-3 h-3" />
            </a>
          </p>
        </div>

        <div className="flex items-center gap-2 flex-shrink-0 self-stretch sm:self-auto">
          <button
            type="button"
            onClick={decline}
            className="px-3 py-2 text-xs font-semibold text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-all inline-flex items-center gap-1.5"
          >
            <X className="w-3.5 h-3.5" />
            {t('decline')}
          </button>
          <button
            type="button"
            onClick={accept}
            className="px-4 py-2 text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-all shadow-sm hover:shadow-md inline-flex items-center gap-1.5"
          >
            <Check className="w-3.5 h-3.5" />
            {t('acceptAll')}
          </button>
        </div>
      </div>
    </div>
  );
}
