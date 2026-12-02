import React from 'react';
import { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { buildLocalizedMetadata, CATEGORY_TOOLS } from '@/lib/seo';
import CategoryHubTemplate from '@/components/sections/CategoryHubTemplate';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'CategoryHubs.video' });

  return buildLocalizedMetadata({
    locale,
    path: '/video-tools',
    title: t('metaTitle'),
    description: t('metaDescription'),
  });
}

export default async function VideoToolsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;

  return (
    <CategoryHubTemplate
      hubKey="video"
      path="/video-tools"
      locale={locale}
      theme="purple"
      heroIcon="film"
      toolPathsForSchema={CATEGORY_TOOLS.video.map((t) => t.path)}
      faqKeys={['f1', 'f2', 'f3', 'f4', 'f5']}
      sections={[
        {
          id: 'compress-videos-hub',
          titleKey: 'compress',
          icon: 'sparkles',
          gridClass: 'grid grid-cols-1 md:grid-cols-2 gap-6',
          badgeStyle: 'accent',
          ctaKey: 'compressVideo',
          items: [{ path: '/video-compressor', badgeKey: 'flagshipTool' }],
        },
        {
          id: 'edit-videos-hub',
          titleKey: 'edit',
          icon: 'scissors',
          gridClass: 'grid grid-cols-1 sm:grid-cols-2 gap-6',
          badgeStyle: 'neutral',
          ctaKey: 'trimCreateGif',
          items: [
            { path: '/video-trimmer', badgeKey: 'fastCut' },
            { path: '/video-to-gif', badgeKey: 'animatedGif' },
          ],
        },
        {
          id: 'audio-tools-hub',
          titleKey: 'audio',
          icon: 'music',
          gridClass: 'grid grid-cols-1 sm:grid-cols-2 gap-6',
          badgeStyle: 'neutral',
          ctaKey: 'extractTrimAudio',
          items: [
            { path: '/audio', badgeKey: 'extractAudio' },
            { path: '/audio-trimmer', badgeKey: 'visualWaveform' },
          ],
        },
      ]}
    />
  );
}
