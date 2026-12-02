import React from 'react';
import { getTranslations } from 'next-intl/server';
import { Metadata } from 'next';
import { buildLocalizedMetadata } from '@/lib/seo';
import WebPageSchema from '@/components/seo/WebPageSchema';
import BreadcrumbSchema from '@/components/seo/BreadcrumbSchema';
import FAQSchema from '@/components/seo/FAQSchema';
import VisualBreadcrumb from '@/components/ui/VisualBreadcrumb';
import ContactSection from '@/components/sections/ContactSection';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'ContactPage' });

  return buildLocalizedMetadata({
    locale,
    path: '/contact',
    title: t('metaTitle'),
    description: t('metaDescription'),
  });
}

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const [t, breadcrumbT] = await Promise.all([
    getTranslations({ locale, namespace: 'ContactPage' }),
    getTranslations({ locale, namespace: 'Breadcrumb' }),
  ]);

  const faqs = [
    { question: t('faqs.privacy.q'), answer: t('faqs.privacy.a') },
    { question: t('faqs.frozen.q'), answer: t('faqs.frozen.a') },
    { question: t('faqs.free.q'), answer: t('faqs.free.a') },
    { question: t('faqs.request.q'), answer: t('faqs.request.a') },
  ];

  const breadcrumbItems = [
    { name: breadcrumbT('home'), href: '/' },
    { name: t('breadcrumbLabel'), href: '/contact' },
  ];

  return (
    <>
      <WebPageSchema
        title={t('metaTitle')}
        description={t('metaDescription')}
        path="/contact"
        locale={locale}
        breadcrumb={breadcrumbItems}
      />
      <BreadcrumbSchema locale={locale} items={breadcrumbItems} />
      <FAQSchema faqs={faqs} />

      <div className="w-full min-h-screen bg-slate-50 dark:bg-gray-950 py-6 sm:py-10 px-4 sm:px-6 lg:px-8">
        <VisualBreadcrumb items={breadcrumbItems} className="mb-4 sm:mb-8" />
        <ContactSection />
      </div>
    </>
  );
}
