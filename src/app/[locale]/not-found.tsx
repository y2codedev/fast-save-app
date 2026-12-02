'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import { ArrowLeft } from 'lucide-react';

export default function LocaleNotFound() {
  const t = useTranslations('NotFound');

  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center bg-slate-50 dark:bg-gray-900 p-4 transition-colors duration-300">
      <div className="max-w-md w-full space-y-6 text-center">
        <div className="space-y-3">
          <h1 className="text-6xl md:text-7xl font-extrabold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            404
          </h1>
          <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 dark:text-gray-100">
            {t('title')}
          </h2>
          <p className="md:text-base text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
            {t('description')}
          </p>
        </div>

        <div className="pt-2">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-semibold shadow-md transition-all"
          >
            <ArrowLeft className="w-4 h-4 rtl:rotate-180" />
            <span>{t('returnHome')}</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
