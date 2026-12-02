import WebPageSchema from '@/components/seo/WebPageSchema';
import BreadcrumbSchema from '@/components/seo/BreadcrumbSchema';
import VisualBreadcrumb from '@/components/ui/VisualBreadcrumb';
import { Metadata } from 'next';
import React from 'react';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/routing';
import { buildLocalizedMetadata } from '@/lib/seo';
import AllToolsHub from '@/components/sections/AllToolsHub';
import { ArrowRightIcon } from '@heroicons/react/24/outline';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'SitemapPage' });

  return buildLocalizedMetadata({
    locale,
    path: '/sitemap',
    title: t('metaTitle'),
    description: t('metaDescription'),
    noindex: true,
  });
}

export default async function SitemapPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const [t, breadcrumbT] = await Promise.all([
    getTranslations({ locale, namespace: 'SitemapPage' }),
    getTranslations({ locale, namespace: 'Breadcrumb' }),
  ]);

  const staticPages = [
    { name: t('staticPages.home.name'), path: '/', desc: t('staticPages.home.desc') },
    { name: t('staticPages.security.name'), path: '/file-privacy-security', desc: t('staticPages.security.desc') },
    { name: t('staticPages.about.name'), path: '/about', desc: t('staticPages.about.desc') },
    { name: t('staticPages.contact.name'), path: '/contact', desc: t('staticPages.contact.desc') },
    { name: t('staticPages.privacy.name'), path: '/privacy', desc: t('staticPages.privacy.desc') },
    { name: t('staticPages.terms.name'), path: '/terms', desc: t('staticPages.terms.desc') },
  ];

  const breadcrumbItems = [
    { name: breadcrumbT('home'), href: '/' },
    { name: t('breadcrumbLabel'), href: '/sitemap' },
  ];

  return (
    <>
      <WebPageSchema
        title={t('metaTitle')}
        description={t('metaDescription')}
        path="/sitemap"
        locale={locale}
        breadcrumb={breadcrumbItems}
      />
      <BreadcrumbSchema locale={locale} items={breadcrumbItems} />

      <div className="w-full min-h-screen bg-slate-50 dark:bg-gray-950 py-6 sm:py-10 px-4 sm:px-6 lg:px-8 text-start">
        <div className="max-w-7xl mx-auto space-y-10 sm:space-y-12">
          <VisualBreadcrumb items={breadcrumbItems} />

          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 dark:text-white tracking-tight">
              {t('h1')}
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
              {t('subtitle')}
            </p>
          </div>

          {/* Interactive All Tools Discovery Hub */}
          <AllToolsHub />

          {/* General & Legal Pages Section */}
          <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-sm border border-gray-200 dark:border-gray-800 p-6 sm:p-10 space-y-6">
            <div className="border-b border-gray-100 dark:border-gray-800 pb-4">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                {t('docsTitle')}
              </h2>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                {t('docsSubtitle')}
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {staticPages.map((page) => (
                <Link
                  key={page.path}
                  href={page.path}
                  className="group flex flex-col justify-between p-5 rounded-2xl border border-gray-100 dark:border-gray-800 hover:border-indigo-500/40 hover:bg-indigo-50/20 dark:hover:bg-indigo-900/10 transition-all duration-200"
                >
                  <div>
                    <div className="font-bold text-gray-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                      {page.name}
                    </div>
                    <div className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-1.5 leading-relaxed">
                      {page.desc}
                    </div>
                  </div>
                  <div className="mt-4 text-xs font-semibold text-indigo-600 dark:text-indigo-400 flex items-center gap-1 ltr:group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform">
                    <span>{t('readPage')}</span>
                    <ArrowRightIcon className="w-3.5 h-3.5 rtl:rotate-180" aria-hidden="true" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
