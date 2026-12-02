import React from 'react';
import { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { buildLocalizedMetadata } from '@/lib/seo';
import VisualBreadcrumb from '@/components/ui/VisualBreadcrumb';
import WebPageSchema from '@/components/seo/WebPageSchema';
import BreadcrumbSchema from '@/components/seo/BreadcrumbSchema';
import { Link } from '@/i18n/routing';
import {
  ShieldCheckIcon,
  CpuChipIcon,
  ServerStackIcon,
  LockClosedIcon,
  CheckCircleIcon,
  XCircleIcon,
  EnvelopeIcon,
  DocumentTextIcon,
  PhotoIcon,
  FilmIcon,
  FolderIcon,
  ArrowPathIcon,
  QuestionMarkCircleIcon,
  ExclamationTriangleIcon,
} from '@heroicons/react/24/outline';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'LegalPages.filePrivacy' });

  return buildLocalizedMetadata({
    locale,
    path: '/file-privacy-security',
    title: t('metaTitle'),
    description: t('metaDescription'),
  });
}

export default async function FilePrivacySecurityPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const [t, breadcrumbT] = await Promise.all([
    getTranslations({ locale, namespace: 'LegalPages.filePrivacy' }),
    getTranslations({ locale, namespace: 'Breadcrumb' }),
  ]);

  const breadcrumbItems = [
    { name: breadcrumbT('home'), href: '/' },
    { name: t('breadcrumbLabel'), href: '/file-privacy-security' },
  ];

  const strongTag = { strong: (chunks: React.ReactNode) => <strong>{chunks}</strong> };
  const codeTag = { code: (chunks: React.ReactNode) => <code dir="ltr">{chunks}</code> };

  const processingMatrix = [
    {
      category: t('matrix.rows.pdf.category'),
      examples: t('matrix.rows.pdf.examples'),
      location: t('matrix.rows.pdf.location'),
      uploaded: false,
      retention: t('matrix.rows.pdf.retention'),
      tech: t('matrix.rows.pdf.tech'),
    },
    {
      category: t('matrix.rows.image.category'),
      examples: t('matrix.rows.image.examples'),
      location: t('matrix.rows.image.location'),
      uploaded: false,
      retention: t('matrix.rows.image.retention'),
      tech: t('matrix.rows.image.tech'),
    },
    {
      category: t('matrix.rows.video.category'),
      examples: t('matrix.rows.video.examples'),
      location: t('matrix.rows.video.location'),
      uploaded: false,
      retention: t('matrix.rows.video.retention'),
      tech: t('matrix.rows.video.tech'),
    },
    {
      category: t('matrix.rows.archive.category'),
      examples: t('matrix.rows.archive.examples'),
      location: t('matrix.rows.archive.location'),
      uploaded: false,
      retention: t('matrix.rows.archive.retention'),
      tech: t('matrix.rows.archive.tech'),
    },
  ];

  const faqs = [
    { question: t('faqs.f1.q'), answer: t('faqs.f1.a') },
    { question: t('faqs.f2.q'), answer: t('faqs.f2.a') },
    { question: t('faqs.f3.q'), answer: t('faqs.f3.a') },
    { question: t('faqs.f4.q'), answer: t('faqs.f4.a') },
    { question: t('faqs.f5.q'), answer: t('faqs.f5.a') },
  ];

  return (
    <>
      <WebPageSchema
        title={t('metaTitle')}
        description={t('metaDescription')}
        path="/file-privacy-security"
        locale={locale}
        dateModified="2026-09-25"
        breadcrumb={breadcrumbItems}
      />
      <BreadcrumbSchema locale={locale} items={breadcrumbItems} />

      <div className="w-full min-h-screen bg-slate-50 dark:bg-gray-950 py-6 sm:py-10 px-4 sm:px-6 lg:px-8 text-start">
        <VisualBreadcrumb items={breadcrumbItems} className="mb-4 sm:mb-8" />
        <div className="max-w-5xl mx-auto space-y-12">
          {/* Hero Header */}
          <header className="text-center space-y-4 max-w-3xl mx-auto">
            <div className="inline-flex items-center justify-center p-3 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 rounded-2xl shadow-xs mb-2">
              <ShieldCheckIcon className="w-10 h-10" aria-hidden="true" />
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 dark:text-white tracking-tight">
              {t('h1')}
            </h1>
            <p className="text-base sm:text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
              {t('subtitle')}
            </p>
          </header>

          {/* Core Principle Callout */}
          <div className="bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 rounded-3xl p-6 sm:p-8 space-y-3">
            <div className="flex items-center gap-2.5 text-emerald-800 dark:text-emerald-300 font-bold text-lg">
              <LockClosedIcon className="w-6 h-6 text-emerald-600 dark:text-emerald-400 flex-shrink-0" aria-hidden="true" />
              <h2>{t('principleTitle')}</h2>
            </div>
            <p className="text-emerald-900/90 dark:text-emerald-200/90 text-sm sm:text-base leading-relaxed">
              {t.rich('principleDesc', strongTag)}
            </p>
          </div>

          {/* Section 1: How File Processing Works */}
          <section className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-200 dark:border-gray-800 p-6 sm:p-8 space-y-4 shadow-xs">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2.5">
              <CpuChipIcon className="w-6 h-6 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
              <span>{t('howTitle')}</span>
            </h2>
            <div className="text-sm sm:text-base text-gray-700 dark:text-gray-300 space-y-3 leading-relaxed">
              <p>{t('howIntro')}</p>
              <ol className="list-decimal ps-6 space-y-2">
                <li>{t.rich('howSteps.s1', strongTag)}</li>
                <li>{t.rich('howSteps.s2', strongTag)}</li>
                <li>{t.rich('howSteps.s3', { ...strongTag, ...codeTag })}</li>
              </ol>
            </div>
          </section>

          {/* Section 2: Tool Processing Architecture Matrix */}
          <section className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-200 dark:border-gray-800 p-6 sm:p-8 space-y-6 shadow-xs">
            <div className="space-y-1">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2.5">
                <DocumentTextIcon className="w-6 h-6 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
                <span>{t('matrix.title')}</span>
              </h2>
              <p className="text-sm text-gray-600 dark:text-gray-400">{t('matrix.subtitle')}</p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-start text-sm">
                <thead>
                  <tr className="border-b border-gray-200 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-800/50 text-gray-700 dark:text-gray-300">
                    <th className="py-3.5 px-4 font-semibold">{t('matrix.headers.category')}</th>
                    <th className="py-3.5 px-4 font-semibold">{t('matrix.headers.location')}</th>
                    <th className="py-3.5 px-4 font-semibold">{t('matrix.headers.uploaded')}</th>
                    <th className="py-3.5 px-4 font-semibold">{t('matrix.headers.retention')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                  {processingMatrix.map((row, idx) => (
                    <tr key={idx} className="hover:bg-gray-50/60 dark:hover:bg-gray-800/40 transition-colors">
                      <td className="py-4 px-4 font-medium text-gray-900 dark:text-white">
                        <div>{row.category}</div>
                        <div className="text-xs text-gray-500 dark:text-gray-400 font-normal mt-0.5">{row.examples}</div>
                      </td>
                      <td className="py-4 px-4 text-gray-700 dark:text-gray-300">
                        <span className="font-semibold">{row.location}</span>
                        <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{row.tech}</div>
                      </td>
                      <td className="py-4 px-4">
                        {row.uploaded ? (
                          <span className="inline-flex items-center gap-1 text-amber-600 dark:text-amber-400 font-medium">
                            <CheckCircleIcon className="w-4 h-4" aria-hidden="true" /> {t('matrix.yesBadge')}
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-medium">
                            <XCircleIcon className="w-4 h-4" aria-hidden="true" /> {t('matrix.noUploadBadge')}
                          </span>
                        )}
                      </td>
                      <td className="py-4 px-4 text-gray-600 dark:text-gray-400 text-xs sm:text-sm">
                        {row.retention}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Section 3: Deep Dive into Technologies */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white dark:bg-gray-900 rounded-3xl p-6 sm:p-8 border border-gray-200 dark:border-gray-800 space-y-3 shadow-xs">
              <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-2xl flex items-center justify-center">
                <DocumentTextIcon className="w-6 h-6" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">{t('techCards.pdf.title')}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                {t.rich('techCards.pdf.body', {
                  ...codeTag,
                  pdfLink: (chunks) => (
                    <Link href="/pdf-tools" className="text-indigo-600 dark:text-indigo-400 underline font-medium">
                      {chunks}
                    </Link>
                  ),
                })}
              </p>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-2 list-disc list-inside">
                <li>{t('techCards.pdf.b1')}</li>
                <li>{t('techCards.pdf.b2')}</li>
                <li>{t('techCards.pdf.b3')}</li>
              </ul>
            </div>

            <div className="bg-white dark:bg-gray-900 rounded-3xl p-6 sm:p-8 border border-gray-200 dark:border-gray-800 space-y-3 shadow-xs">
              <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-2xl flex items-center justify-center">
                <PhotoIcon className="w-6 h-6" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">{t('techCards.image.title')}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                {t.rich('techCards.image.body', {
                  compressorLink: (chunks) => (
                    <Link href="/image-compressor" className="text-indigo-600 dark:text-indigo-400 underline font-medium">
                      {chunks}
                    </Link>
                  ),
                })}
              </p>
            </div>

            <div className="bg-white dark:bg-gray-900 rounded-3xl p-6 sm:p-8 border border-gray-200 dark:border-gray-800 space-y-3 shadow-xs">
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-2xl flex items-center justify-center">
                <FilmIcon className="w-6 h-6" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">{t('techCards.video.title')}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                {t.rich('techCards.video.body', {
                  videoLink: (chunks) => (
                    <Link href="/video-tools" className="text-indigo-600 dark:text-indigo-400 underline font-medium">
                      {chunks}
                    </Link>
                  ),
                })}
              </p>
            </div>

            <div className="bg-white dark:bg-gray-900 rounded-3xl p-6 sm:p-8 border border-gray-200 dark:border-gray-800 space-y-3 shadow-xs">
              <div className="w-12 h-12 bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 rounded-2xl flex items-center justify-center">
                <FolderIcon className="w-6 h-6" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">{t('techCards.archive.title')}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                {t.rich('techCards.archive.body', {
                  archiveLink: (chunks) => (
                    <Link href="/archive-tools" className="text-indigo-600 dark:text-indigo-400 underline font-medium">
                      {chunks}
                    </Link>
                  ),
                })}
              </p>
            </div>
          </section>

          {/* Section 4: Supporting code and model downloads */}
          <section className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-200 dark:border-gray-800 p-6 sm:p-8 space-y-4 shadow-xs">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2.5">
              <ServerStackIcon className="w-6 h-6 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
              <span>{t('assetsTitle')}</span>
            </h2>
            <div className="text-sm sm:text-base text-gray-700 dark:text-gray-300 space-y-3 leading-relaxed">
              <p>{t('assetsIntro')}</p>
              <ul className="list-disc ps-6 space-y-2">
                <li>{t('assetsBullets.b1')}</li>
                <li>{t('assetsBullets.b2')}</li>
                <li>{t('assetsBullets.b3')}</li>
              </ul>
            </div>
          </section>

          {/* Section 5: Practical Walkthrough Examples */}
          <section className="space-y-6">
            <div className="space-y-1">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2.5">
                <ArrowPathIcon className="w-6 h-6 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
                <span>{t('walkthroughTitle')}</span>
              </h2>
              <p className="text-sm text-gray-600 dark:text-gray-400">{t('walkthroughSubtitle')}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Example 1: PDF */}
              <div className="bg-white dark:bg-gray-900 rounded-3xl p-6 sm:p-8 border border-gray-200 dark:border-gray-800 space-y-4 shadow-xs">
                <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-bold">
                  <DocumentTextIcon className="w-5 h-5" aria-hidden="true" />
                  <span>{t('walkthroughs.pdf.title')}</span>
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400 space-y-2.5">
                  <p>{t.rich('walkthroughs.pdf.s1', { ...strongTag, ...codeTag })}</p>
                  <p>{t.rich('walkthroughs.pdf.s2', { ...strongTag, ...codeTag })}</p>
                  <p>{t.rich('walkthroughs.pdf.s3', { ...strongTag, ...codeTag })}</p>
                  <p>{t.rich('walkthroughs.pdf.s4', { ...strongTag, ...codeTag })}</p>
                </div>
              </div>

              {/* Example 2: Image */}
              <div className="bg-white dark:bg-gray-900 rounded-3xl p-6 sm:p-8 border border-gray-200 dark:border-gray-800 space-y-4 shadow-xs">
                <div className="flex items-center gap-2 text-purple-600 dark:text-purple-400 font-bold">
                  <PhotoIcon className="w-5 h-5" aria-hidden="true" />
                  <span>{t('walkthroughs.image.title')}</span>
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400 space-y-2.5">
                  <p>{t.rich('walkthroughs.image.s1', strongTag)}</p>
                  <p>{t.rich('walkthroughs.image.s2', { ...strongTag, ...codeTag })}</p>
                  <p>{t.rich('walkthroughs.image.s3', { ...strongTag, ...codeTag })}</p>
                  <p>{t.rich('walkthroughs.image.s4', strongTag)}</p>
                </div>
              </div>
            </div>
          </section>

          {/* Section 6: Security Boundaries & Hardware Considerations */}
          <section className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-200 dark:border-gray-800 p-6 sm:p-8 space-y-4 shadow-xs">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2.5">
              <ExclamationTriangleIcon className="w-6 h-6 text-amber-500" aria-hidden="true" />
              <span>{t('limitsTitle')}</span>
            </h2>
            <div className="text-sm sm:text-base text-gray-700 dark:text-gray-300 space-y-3 leading-relaxed">
              <p>{t('limitsIntro')}</p>
              <ul className="list-disc ps-6 space-y-2">
                <li>{t.rich('limitsItems.ram', strongTag)}</li>
                <li>{t.rich('limitsItems.cpu', strongTag)}</li>
                <li>{t.rich('limitsItems.sandbox', strongTag)}</li>
              </ul>
            </div>
          </section>

          {/* Section 7: File Privacy FAQ */}
          <section className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-200 dark:border-gray-800 p-6 sm:p-8 space-y-6 shadow-xs">
            <div className="space-y-1">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2.5">
                <QuestionMarkCircleIcon className="w-6 h-6 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
                <span>{t('faqTitle')}</span>
              </h2>
              <p className="text-sm text-gray-600 dark:text-gray-400">{t('faqSubtitle')}</p>
            </div>

            <div className="divide-y divide-gray-100 dark:divide-gray-800">
              {faqs.map((faq, idx) => (
                <div key={idx} className="py-5 first:pt-0 last:pb-0 space-y-2">
                  <h3 className="font-bold text-base text-gray-900 dark:text-white">{faq.question}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Cross-Linking & Contact Footer */}
          <section className="bg-gradient-to-br from-indigo-900 to-violet-950 text-white rounded-3xl p-8 sm:p-10 space-y-6 shadow-lg">
            <div className="space-y-2">
              <h2 className="text-2xl font-bold">{t('footerTitle')}</h2>
              <p className="text-indigo-200 text-sm sm:text-base leading-relaxed max-w-2xl">
                {t('footerDesc')}
              </p>
            </div>

            <div className="flex flex-wrap gap-4 pt-1">
              <Link
                href="/privacy"
                className="inline-flex items-center gap-2 bg-white text-indigo-900 font-bold px-5 py-2.5 rounded-full hover:bg-indigo-50 transition-colors text-sm shadow-xs"
              >
                <span>{t('links.privacy')}</span>
              </Link>
              <Link
                href="/terms"
                className="inline-flex items-center gap-2 bg-indigo-800/80 text-white font-bold px-5 py-2.5 rounded-full hover:bg-indigo-700/80 transition-colors text-sm border border-indigo-700/60"
              >
                <span>{t('links.terms')}</span>
              </Link>
              <a
                href="mailto:support@y2code.com"
                className="inline-flex items-center gap-2 bg-transparent text-indigo-200 font-medium px-4 py-2.5 rounded-full hover:text-white transition-colors text-sm"
              >
                <EnvelopeIcon className="w-4 h-4" aria-hidden="true" />
                <span>{t('links.emailPrefix')}: support@y2code.com</span>
              </a>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
