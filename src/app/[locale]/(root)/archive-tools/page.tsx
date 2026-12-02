import React from 'react';
import { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { buildLocalizedMetadata, CATEGORY_TOOLS } from '@/lib/seo';
import CategoryHubTemplate from '@/components/sections/CategoryHubTemplate';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'CategoryHubs.archive' });

  return buildLocalizedMetadata({
    locale,
    path: '/archive-tools',
    title: t('metaTitle'),
    description: t('metaDescription'),
  });
}

export default async function ArchiveToolsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;

  return (
    <CategoryHubTemplate
      hubKey="archive"
      path="/archive-tools"
      locale={locale}
      theme="orange"
      heroIcon="archive"
      toolPathsForSchema={CATEGORY_TOOLS.archive.slice(0, 10).map((t) => t.path)}
      faqKeys={['f1', 'f2', 'f3', 'f4', 'f5', 'f6']}
      sections={[
        {
          id: 'create-extract-hub',
          titleKey: 'create',
          icon: 'folderPlus',
          gridClass: 'grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6',
          badgeStyle: 'accent',
          ctaKey: 'openTool',
          items: [
            { path: '/create-zip', badgeKey: 'popular' },
            { path: '/unzip-zip', badgeKey: 'fast' },
            { path: '/view-zip', badgeKey: 'inspection' },
          ],
        },
        {
          id: 'manage-secure-hub',
          titleKey: 'manage',
          icon: 'lock',
          gridClass: 'grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6',
          badgeStyle: 'neutral',
          ctaKey: 'manageArchive',
          items: [
            { path: '/protect-zip', badgeKey: 'aes256' },
            { path: '/unlock-zip-file', badgeKey: 'decryption' },
            { path: '/edit-zip', badgeKey: 'modifier' },
            { path: '/merge-zip', badgeKey: 'joiner' },
            { path: '/split-zip', badgeKey: 'splitter' },
          ],
        },
        {
          id: 'convert-archives-hub',
          titleKey: 'convert',
          icon: 'arrows',
          gridClass: 'grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6',
          badgeStyle: 'neutral',
          ctaKey: 'convertArchive',
          items: [
            { path: '/rar-to-zip', badgeKey: 'mostPopular' },
            { path: '/7z-to-zip', badgeKey: 'fast' },
            { path: '/tar-to-zip', badgeKey: 'unixLinux' },
            { path: '/tar-gz-to-zip', badgeKey: 'developer' },
            { path: '/gz-to-zip', badgeKey: 'utility' },
            { path: '/zip-to-7z', badgeKey: 'highRatio' },
            { path: '/zip-to-tar-gz', badgeKey: 'devops' },
          ],
        },
      ]}
    />
  );
}
