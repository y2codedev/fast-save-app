import React from 'react';
import { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { buildLocalizedMetadata, CATEGORY_TOOLS } from '@/lib/seo';
import CategoryHubTemplate from '@/components/sections/CategoryHubTemplate';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'CategoryHubs.pdf' });

  return buildLocalizedMetadata({
    locale,
    path: '/pdf-tools',
    title: t('metaTitle'),
    description: t('metaDescription'),
  });
}

export default async function PdfToolsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;

  return (
    <CategoryHubTemplate
      hubKey="pdf"
      path="/pdf-tools"
      locale={locale}
      theme="red"
      heroIcon="document"
      toolPathsForSchema={CATEGORY_TOOLS.pdf.map((t) => t.path)}
      faqKeys={['f1', 'f2', 'f3', 'f4', 'f5', 'f6', 'f7', 'f8']}
      sections={[
        {
          id: 'popular-pdf-tools',
          titleKey: 'popular',
          icon: 'sparkles',
          gridClass: 'grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6',
          badgeStyle: 'accent',
          ctaKey: 'openTool',
          items: [
            { path: '/merge-pdf', badgeKey: 'mostPopular' },
            { path: '/pdf-to-jpg', badgeKey: 'fast' },
            { path: '/image-to-pdf', badgeKey: 'essential' },
            { path: '/pdf-to-docx', badgeKey: 'highAccuracy' },
            { path: '/protect-pdf', badgeKey: 'secure' },
            { path: '/unlock-pdf', badgeKey: 'instant' },
          ],
        },
        {
          id: 'convert-pdf-files',
          titleKey: 'convert',
          icon: 'arrows',
          gridClass: 'grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6',
          badgeStyle: 'neutral',
          ctaKey: 'convertNow',
          items: [
            { path: '/pdf-to-jpg' },
            { path: '/image-to-pdf' },
            { path: '/pdf-to-docx' },
            { path: '/word-to-pdf' },
            { path: '/md-converter' },
            { path: '/pdf-to-html' },
            { path: '/word-to-html' },
          ],
        },
        {
          id: 'manage-pdf-files',
          titleKey: 'manage',
          icon: 'folder',
          gridClass: 'grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6',
          badgeStyle: 'neutral',
          ctaKey: 'manageDocument',
          items: [
            { path: '/merge-pdf', badgeKey: 'availableNow' },
            { path: '/split-pdf', badgeKey: 'availableNow' },
          ],
        },
        {
          id: 'protect-pdf-documents',
          titleKey: 'protect',
          icon: 'lock',
          gridClass: 'grid grid-cols-1 sm:grid-cols-2 gap-6',
          badgeStyle: 'neutral',
          ctaKey: 'configureSecurity',
          items: [{ path: '/protect-pdf' }, { path: '/unlock-pdf' }],
        },
      ]}
    />
  );
}
