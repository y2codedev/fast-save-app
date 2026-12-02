import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { buildLocalizedMetadata } from '@/lib/seo';
import { pathToToolKey } from '@/lib/tool-i18n';

export async function buildToolPageMetadata(
  locale: string,
  path: string
): Promise<Metadata> {
  const toolKey = pathToToolKey(path);
  const [toolT, catalogT] = await Promise.all([
    getTranslations({ locale, namespace: `ToolPages.${toolKey}` }),
    getTranslations({ locale, namespace: `ToolsCatalog.${toolKey}` }),
  ]);

  const rawKeywords = catalogT.has('keywords') ? catalogT('keywords') : '';
  const keywords = rawKeywords
    ? rawKeywords
        .split(',')
        .map((k) => k.trim())
        .filter(Boolean)
    : undefined;

  return buildLocalizedMetadata({
    locale,
    path,
    title: toolT('metaTitle'),
    description: toolT('metaDescription'),
    keywords,
  });
}

export async function buildArchiveToolPageMetadata(
  locale: string,
  slug: string
): Promise<Metadata> {
  const path = `/${slug}`;
  const toolKey = pathToToolKey(path);
  const [catalogT, archiveT] = await Promise.all([
    getTranslations({ locale, namespace: `ToolsCatalog.${toolKey}` }),
    getTranslations({ locale, namespace: 'ArchiveGuidance' }),
  ]);

  const toolName = catalogT('name');
  const toolDesc = catalogT('shortDesc');
  const rawKeywords = catalogT.has('keywords') ? catalogT('keywords') : '';
  const keywords = rawKeywords
    ? rawKeywords
        .split(',')
        .map((k) => k.trim())
        .filter(Boolean)
    : undefined;

  return buildLocalizedMetadata({
    locale,
    path,
    title: archiveT('metaTitlePattern', { name: toolName }),
    description: toolDesc,
    keywords,
  });
}
