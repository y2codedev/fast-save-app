import React from 'react';
import { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { buildLocalizedMetadata } from '@/lib/seo';
import { formatDate } from '@/lib/formatters';
import VisualBreadcrumb from '@/components/ui/VisualBreadcrumb';
import WebPageSchema from '@/components/seo/WebPageSchema';
import BreadcrumbSchema from '@/components/seo/BreadcrumbSchema';
import { Link } from '@/i18n/routing';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'LegalPages.terms' });

  return buildLocalizedMetadata({
    locale,
    path: '/terms',
    title: t('metaTitle'),
    description: t('metaDescription'),
  });
}

export default async function TermsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const [t, breadcrumbT] = await Promise.all([
    getTranslations({ locale, namespace: 'LegalPages.terms' }),
    getTranslations({ locale, namespace: 'Breadcrumb' }),
  ]);

  const formattedDate = formatDate('2026-09-25', locale) || '2026-09-25';
  const breadcrumbItems = [
    { name: breadcrumbT('home'), href: '/' },
    { name: t('breadcrumbLabel'), href: '/terms' },
  ];

  const strongTag = { strong: (chunks: React.ReactNode) => <strong>{chunks}</strong> };
  const emailTag = {
    emailLink: (chunks: React.ReactNode) => (
      <a href="mailto:support@y2code.com" className="text-indigo-600 dark:text-indigo-400 underline font-medium">
        {chunks}
      </a>
    ),
  };

  return (
    <>
      <WebPageSchema
        title={t('metaTitle')}
        description={t('metaDescription')}
        path="/terms"
        locale={locale}
        dateModified="2026-09-25"
        breadcrumb={breadcrumbItems}
      />
      <BreadcrumbSchema locale={locale} items={breadcrumbItems} />

      <div className="w-full min-h-screen bg-slate-50 dark:bg-gray-950 py-6 sm:py-10 px-4 sm:px-6 lg:px-8 text-start">
        <VisualBreadcrumb items={breadcrumbItems} className="mb-4 sm:mb-8" />
        <div className="max-w-4xl mx-auto space-y-10">
          {/* Header */}
          <header className="text-center space-y-3">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 dark:text-white tracking-tight">
              {t('h1')}
            </h1>
            <p className="text-gray-500 dark:text-gray-400 text-sm sm:text-base">
              {t('lastUpdatedLine', { date: formattedDate })}
            </p>
          </header>

          {/* Intro Card */}
          <div className="bg-white dark:bg-gray-900 rounded-3xl p-6 sm:p-10 border border-gray-200 dark:border-gray-800 space-y-4 text-gray-700 dark:text-gray-300 text-sm sm:text-base leading-relaxed shadow-xs">
            <p>{t('intro1')}</p>
            <p>{t('intro2')}</p>
          </div>

          {/* Main Terms Article */}
          <article className="bg-white dark:bg-gray-900 rounded-3xl p-6 sm:p-12 border border-gray-200 dark:border-gray-800 space-y-10 text-gray-700 dark:text-gray-300 text-sm sm:text-base leading-relaxed shadow-xs">
            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">{t('s1.title')}</h2>
              <p>{t('s1.p1')}</p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">{t('s2.title')}</h2>
              <p>{t('s2.p1')}</p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">{t('s3.title')}</h2>
              <p>{t('s3.p1')}</p>
              <ul className="list-disc ps-6 space-y-1.5">
                <li>{t('s3.li1')}</li>
                <li>{t('s3.li2')}</li>
                <li>{t('s3.li3')}</li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">{t('s4.title')}</h2>
              <p>{t('s4.p1')}</p>
              <ul className="list-disc ps-6 space-y-1.5">
                <li>{t('s4.li1')}</li>
                <li>{t('s4.li2')}</li>
                <li>{t('s4.li3')}</li>
                <li>{t('s4.li4')}</li>
                <li>{t('s4.li5')}</li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">{t('s5.title')}</h2>
              <p>{t.rich('s5.p1', strongTag)}</p>
              <p>{t('s5.p2')}</p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">{t('s6.title')}</h2>
              <p>{t('s6.p1')}</p>
              <p>{t('s6.p2')}</p>
            </section>

            <section className="space-y-3 p-5 rounded-2xl bg-amber-50/50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800/40">
              <h2 className="text-xl sm:text-2xl font-bold text-amber-950 dark:text-amber-200">{t('s7.title')}</h2>
              <p className="text-amber-950/90 dark:text-amber-200/90">{t('s7.p1')}</p>
              <ul className="list-disc ps-6 space-y-1.5 text-amber-950/90 dark:text-amber-200/90">
                <li>{t.rich('s7.li1', strongTag)}</li>
                <li>{t.rich('s7.li2', strongTag)}</li>
                <li>{t.rich('s7.li3', strongTag)}</li>
                <li>{t.rich('s7.li4', { ...strongTag, ...emailTag })}</li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">{t('s8.title')}</h2>
              <p>{t('s8.p1')}</p>
              <p>{t('s8.p2')}</p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">{t('s9.title')}</h2>
              <p>{t('s9.p1')}</p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">{t('s10.title')}</h2>
              <p>{t('s10.p1')}</p>
              <p>{t('s10.p2')}</p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">{t('s11.title')}</h2>
              <p>{t('s11.p1')}</p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">{t('s12.title')}</h2>
              <p>{t('s12.p1')}</p>
              <p>{t('s12.p2')}</p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">{t('s13.title')}</h2>
              <p>{t('s13.p1')}</p>
              <p>{t('s13.p2')}</p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">{t('s14.title')}</h2>
              <p>{t('s14.p1')}</p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">{t('s15.title')}</h2>
              <p>{t('s15.p1')}</p>
            </section>

            <section className="space-y-3 pt-4 border-t border-gray-100 dark:border-gray-800">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">{t('s16.title')}</h2>
              <p>{t('s16.p1')}</p>
              <div className="p-4 rounded-2xl bg-gray-50 dark:bg-gray-800/60 border border-gray-200 dark:border-gray-700/60 text-sm space-y-1">
                <div>
                  <strong>{t('s16.emailLabel')}:</strong>{' '}
                  <a href="mailto:support@y2code.com" className="text-indigo-600 dark:text-indigo-400 underline font-medium">
                    support@y2code.com
                  </a>
                </div>
                <div>
                  <strong>{t('s16.privacyLabel')}:</strong>{' '}
                  <Link href="/privacy" className="text-indigo-600 dark:text-indigo-400 underline font-medium">
                    {t('s16.privacyLinkText')}
                  </Link>
                </div>
                <div>
                  <strong>{t('s16.securityLabel')}:</strong>{' '}
                  <Link href="/file-privacy-security" className="text-indigo-600 dark:text-indigo-400 underline font-medium">
                    {t('s16.securityLinkText')}
                  </Link>
                </div>
              </div>
            </section>
          </article>
        </div>
      </div>
    </>
  );
}
