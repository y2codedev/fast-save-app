import React from 'react';
import { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { buildLocalizedMetadata } from '@/lib/seo';
import { formatDate } from '@/lib/formatters';
import WebPageSchema from '@/components/seo/WebPageSchema';
import BreadcrumbSchema from '@/components/seo/BreadcrumbSchema';
import VisualBreadcrumb from '@/components/ui/VisualBreadcrumb';
import CookieSettingsTrigger from '@/components/ui/CookieSettingsTrigger';
import { Link } from '@/i18n/routing';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'LegalPages.privacy' });

  return buildLocalizedMetadata({
    locale,
    path: '/privacy',
    title: t('metaTitle'),
    description: t('metaDescription'),
  });
}

export default async function PrivacyPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const [t, breadcrumbT] = await Promise.all([
    getTranslations({ locale, namespace: 'LegalPages.privacy' }),
    getTranslations({ locale, namespace: 'Breadcrumb' }),
  ]);

  const formattedDate = formatDate('2026-09-25', locale) || '2026-09-25';
  const breadcrumbItems = [
    { name: breadcrumbT('home'), href: '/' },
    { name: t('breadcrumbLabel'), href: '/privacy' },
  ];

  const strongTag = { strong: (chunks: React.ReactNode) => <strong>{chunks}</strong> };
  const codeTag = { code: (chunks: React.ReactNode) => <code dir="ltr">{chunks}</code> };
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
        path="/privacy"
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

          {/* Main Privacy Policy Article */}
          <article className="bg-white dark:bg-gray-900 rounded-3xl p-6 sm:p-12 border border-gray-200 dark:border-gray-800 space-y-10 text-gray-700 dark:text-gray-300 text-sm sm:text-base leading-relaxed shadow-xs">
            {/* 1. Information We Collect */}
            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                {t('s1.title')}
              </h2>
              <p>{t('s1.p1')}</p>
              <p>{t('s1.p2')}</p>
            </section>

            {/* 2. Information Users Provide Directly */}
            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                {t('s2.title')}
              </h2>
              <p>{t('s2.p1')}</p>
              <ul className="list-disc ps-6 space-y-1.5">
                <li>
                  {t.rich('s2.li1', { ...strongTag, ...emailTag })}
                </li>
                <li>
                  {t.rich('s2.li2', strongTag)}
                </li>
              </ul>
              <p>{t('s2.p2')}</p>
            </section>

            {/* 3. Technical & Device Information */}
            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                {t('s3.title')}
              </h2>
              <p>{t('s3.p1')}</p>
              <ul className="list-disc ps-6 space-y-1.5">
                <li>{t('s3.li1')}</li>
                <li>{t('s3.li2')}</li>
                <li>{t('s3.li3')}</li>
                <li>{t('s3.li4')}</li>
                <li>{t('s3.li5')}</li>
              </ul>
            </section>

            {/* 4. File Processing & Document Privacy */}
            <section className="space-y-3 p-5 rounded-2xl bg-indigo-50/50 dark:bg-indigo-950/20 border border-indigo-100 dark:border-indigo-900/30">
              <h2 className="text-xl sm:text-2xl font-bold text-indigo-950 dark:text-indigo-200">
                {t('s4.title')}
              </h2>
              <p className="text-indigo-950/90 dark:text-indigo-200/90">
                {t.rich('s4.p1', strongTag)}
              </p>
              <p className="text-sm font-medium">
                {t.rich('s4.p2', {
                  guideLink: (chunks) => (
                    <Link href="/file-privacy-security" className="text-indigo-600 dark:text-indigo-400 underline font-bold">
                      {chunks}
                    </Link>
                  ),
                })}
              </p>
            </section>

            {/* 5. Cookies and Similar Technologies */}
            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                {t('s5.title')}
              </h2>
              <p>{t.rich('s5.p1', codeTag)}</p>
              <ul className="list-disc ps-6 space-y-1.5">
                <li>{t.rich('s5.li1', { ...strongTag, ...codeTag })}</li>
                <li>{t.rich('s5.li2', strongTag)}</li>
              </ul>
              <div className="pt-1">
                <CookieSettingsTrigger />
              </div>
            </section>

            {/* 6. Analytics (Google Analytics) */}
            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                {t('s6.title')}
              </h2>
              <p>{t.rich('s6.p1', codeTag)}</p>
              <p>
                {t.rich('s6.p2', {
                  gaOptOut: (chunks) => (
                    <a
                      href="https://tools.google.com/dlpage/gaoptout"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-indigo-600 dark:text-indigo-400 underline"
                    >
                      {chunks}
                    </a>
                  ),
                })}
              </p>
            </section>

            {/* 7. Advertising & Google AdSense */}
            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                {t('s7.title')}
              </h2>
              <p>{t.rich('s7.p1', codeTag)}</p>
              <p>{t('s7.p2')}</p>
              <p>
                {t.rich('s7.p3', {
                  adCenterLink: (chunks) => (
                    <a
                      href="https://myadcenter.google.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-indigo-600 dark:text-indigo-400 underline font-medium"
                    >
                      {chunks}
                    </a>
                  ),
                  partnerSitesLink: (chunks) => (
                    <a
                      href="https://policies.google.com/technologies/partner-sites"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-indigo-600 dark:text-indigo-400 underline font-medium"
                    >
                      {chunks}
                    </a>
                  ),
                })}
              </p>
            </section>

            {/* 8. Third-Party Services */}
            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                {t('s8.title')}
              </h2>
              <p>{t('s8.p1')}</p>
              <ul className="list-disc ps-6 space-y-1.5">
                <li>{t.rich('s8.li1', strongTag)}</li>
              </ul>
            </section>

            {/* 9. Data Retention */}
            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                {t('s9.title')}
              </h2>
              <p>{t('s9.p1')}</p>
              <ul className="list-disc ps-6 space-y-1.5">
                <li>{t.rich('s9.li1', strongTag)}</li>
                <li>{t.rich('s9.li2', strongTag)}</li>
                <li>{t.rich('s9.li3', strongTag)}</li>
              </ul>
            </section>

            {/* 10. Data Security */}
            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                {t('s10.title')}
              </h2>
              <p>{t('s10.p1')}</p>
              <ul className="list-disc ps-6 space-y-1.5">
                <li>{t.rich('s10.li1', strongTag)}</li>
                <li>{t.rich('s10.li2', strongTag)}</li>
              </ul>
              <p>{t('s10.p2')}</p>
            </section>

            {/* 11. User Privacy Choices & Rights */}
            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                {t('s11.title')}
              </h2>
              <p>{t('s11.p1')}</p>
              <ul className="list-disc ps-6 space-y-1.5">
                <li>{t.rich('s11.li1', strongTag)}</li>
                <li>{t.rich('s11.li2', { ...strongTag, ...emailTag })}</li>
                <li>
                  {t.rich('s11.li3', {
                    ...strongTag,
                    aboutAdsLink: (chunks) => (
                      <a
                        href="https://optout.aboutads.info"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-indigo-600 dark:text-indigo-400 underline"
                      >
                        {chunks}
                      </a>
                    ),
                  })}
                </li>
              </ul>
              <div className="pt-1">
                <CookieSettingsTrigger />
              </div>
            </section>

            {/* 12. Children's Privacy */}
            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                {t('s12.title')}
              </h2>
              <p>{t.rich('s12.p1', emailTag)}</p>
            </section>

            {/* 13. Changes to This Privacy Policy */}
            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                {t('s13.title')}
              </h2>
              <p>{t('s13.p1')}</p>
            </section>

            {/* 14. Contact Information */}
            <section className="space-y-3 pt-4 border-t border-gray-100 dark:border-gray-800">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                {t('s14.title')}
              </h2>
              <p>{t('s14.p1')}</p>
              <div className="p-4 rounded-2xl bg-gray-50 dark:bg-gray-800/60 border border-gray-200 dark:border-gray-700/60 text-sm space-y-1">
                <div>
                  <strong>{t('s14.emailLabel')}:</strong>{' '}
                  <a href="mailto:support@y2code.com" className="text-indigo-600 dark:text-indigo-400 underline font-medium">
                    support@y2code.com
                  </a>
                </div>
                <div>
                  <strong>{t('s14.onlineLabel')}:</strong>{' '}
                  <Link href="/contact" className="text-indigo-600 dark:text-indigo-400 underline font-medium">
                    {t('s14.contactLinkText')}
                  </Link>
                </div>
                <div>
                  <strong>{t('s14.termsLabel')}:</strong>{' '}
                  <Link href="/terms" className="text-indigo-600 dark:text-indigo-400 underline font-medium">
                    {t('s14.termsLinkText')}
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
