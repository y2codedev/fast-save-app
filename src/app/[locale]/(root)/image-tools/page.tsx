import React from 'react';
import { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { buildLocalizedMetadata, CATEGORY_TOOLS } from '@/lib/seo';
import CategoryHubTemplate from '@/components/sections/CategoryHubTemplate';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'CategoryHubs.image' });

  return buildLocalizedMetadata({
    locale,
    path: '/image-tools',
    title: t('metaTitle'),
    description: t('metaDescription'),
  });
}

export default async function ImageToolsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;

  return (
    <CategoryHubTemplate
      hubKey="image"
      path="/image-tools"
      locale={locale}
      theme="blue"
      heroIcon="photo"
      toolPathsForSchema={CATEGORY_TOOLS.image.map((t) => t.path)}
      faqKeys={['f1', 'f2', 'f3', 'f4', 'f5', 'f6']}
      sections={[
        {
          id: 'compress-images-hub',
          titleKey: 'compress',
          icon: 'sparkles',
          gridClass: 'grid grid-cols-1 md:grid-cols-2 gap-6',
          badgeStyle: 'accent',
          ctaKey: 'compressImage',
          items: [{ path: '/image-compressor', badgeKey: 'flagshipTool' }],
        },
        {
          id: 'convert-image-formats',
          titleKey: 'convert',
          icon: 'arrows',
          gridClass: 'grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6',
          badgeStyle: 'neutral',
          ctaKey: 'convertImage',
          items: [
            { path: '/photo', badgeKey: 'batchSupport' },
            { path: '/pdf-to-jpg', badgeKey: 'highRes' },
          ],
        },
        {
          id: 'edit-images-hub',
          titleKey: 'edit',
          icon: 'adjustments',
          gridClass: 'grid grid-cols-1 md:grid-cols-2 gap-6',
          badgeStyle: 'accent',
          ctaKey: 'openEditor',
          items: [
            { path: '/resize-image', badgeKey: 'popular' },
            { path: '/image-editor', badgeKey: 'fullSuite' },
          ],
        },
        {
          id: 'bg-removal-hub',
          titleKey: 'bg',
          icon: 'scissors',
          gridClass: 'grid grid-cols-1 md:grid-cols-2 gap-6',
          badgeStyle: 'accent',
          ctaKey: 'removeBackground',
          items: [{ path: '/bg-remover', badgeKey: 'aiPowered' }],
        },
        {
          id: 'image-pdf-hub',
          titleKey: 'pdf',
          icon: 'duplicate',
          gridClass: 'grid grid-cols-1 md:grid-cols-2 gap-6',
          badgeStyle: 'accent',
          ctaKey: 'createPdfFromImages',
          items: [{ path: '/image-to-pdf', badgeKey: 'documentReady' }],
        },
      ]}
    />
  );
}
