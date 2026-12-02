'use client';

import { Link } from '@/i18n/routing';
import { Shield, FileText, Lock } from 'lucide-react';
import { useTranslations } from 'next-intl';

export default function LegalDisclaimer() {
  const t = useTranslations('LegalDisclaimer');

  const legalLinks = [
    { href: '/terms', key: 'terms' },
    { href: '/privacy', key: 'privacy' },
    { href: '/file-privacy-security', key: 'security' },
    { href: '/contact', key: 'contact' },
  ] as const;

  return (
    <div className="relative py-20 bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-800 text-start">
      <div className="mx-auto max-w-7xl px-4">
        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20 dark:border-gray-700/50 overflow-hidden">
          <div className="bg-gradient-to-r from-purple-600 to-blue-600 px-8 py-6">
            <div className="flex items-center gap-3">
              <Shield className="h-8 w-8 text-white shrink-0" aria-hidden="true" />
              <h2 className="text-2xl font-bold text-white">{t('headerTitle')}</h2>
            </div>
          </div>

          <div className="p-8 lg:p-12">
            <div className="grid lg:grid-cols-2 gap-12 items-start">
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <FileText className="h-6 w-6 text-purple-600 mt-1 flex-shrink-0" aria-hidden="true" />
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                      {t('disclaimerTitle')}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                      {t('disclaimerBody')}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Lock className="h-6 w-6 text-blue-600 mt-1 flex-shrink-0" aria-hidden="true" />
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                      {t('copyrightTitle')}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                      {t('copyrightBody')}
                    </p>
                  </div>
                </div>

                <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-xl p-4">
                  <p className="text-yellow-800 dark:text-yellow-200 text-sm">
                    <strong>{t('noteLabel')}</strong> {t('noteBody')}
                  </p>
                </div>
              </div>

              <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-6">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-4">
                  {t('docsTitle')}
                </h4>
                <div className="space-y-3">
                  {legalLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="block p-3 rounded-lg hover:bg-white dark:hover:bg-gray-600 transition-colors duration-200 border border-transparent hover:border-gray-200 dark:hover:border-gray-600"
                    >
                      <div className="font-medium text-gray-900 dark:text-white">
                        {t(`links.${link.key}.label`)}
                      </div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">
                        {t(`links.${link.key}.description`)}
                      </div>
                    </Link>
                  ))}
                </div>

                <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-600">
                  <p className="text-sm text-gray-600 dark:text-gray-400 text-center">
                    {t('agreementNotice')}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
