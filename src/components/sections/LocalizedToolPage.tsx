import React from 'react';
import { getTranslations } from 'next-intl/server';
import { getLocaleMetadata } from '@/i18n/routing';
import { RELATED_TOOLS } from '@/lib/seo';
import { pathToToolKey } from '@/lib/tool-i18n';
import SchemaMarkup, { createToolSchema } from '@/components/sections/SchemaMarkup';
import BreadcrumbSchema from '@/components/seo/BreadcrumbSchema';
import HowToSchema from '@/components/seo/HowToSchema';
import FAQSchema from '@/components/seo/FAQSchema';
import WebPageSchema from '@/components/seo/WebPageSchema';
import ToolLayoutWithAds from '@/components/sections/ToolLayoutWithAds';
import ToolContentSection, {
  FAQItem,
  FeatureItem,
  HowToStep,
  RelatedLink,
} from '@/components/sections/ToolContentSection';
import VisualBreadcrumb from '@/components/ui/VisualBreadcrumb';

export interface LocalizedToolPageProps {
  locale: string;
  slug: string;
  categoryPath: '/' | '/pdf-tools' | '/image-tools' | '/video-tools' | '/archive-tools' | '/sitemap';
  ogImage?: string;
  lastUpdated?: string;
  totalTime?: string;
  srOnlyHeading?: boolean;
  converter: React.ReactNode;
}

export default async function LocalizedToolPage({
  locale,
  slug,
  categoryPath,
  ogImage = '/images/home-og.png',
  lastUpdated = '2026-09-25',
  totalTime = 'PT1M',
  srOnlyHeading = false,
  converter,
}: LocalizedToolPageProps) {
  const path = `/${slug}`;
  const toolKey = pathToToolKey(path);
  const categoryKey = pathToToolKey(categoryPath);

  const [toolT, catalogT, breadcrumbT] = await Promise.all([
    getTranslations({ locale, namespace: `ToolPages.${toolKey}` }),
    getTranslations({ locale, namespace: 'ToolsCatalog' }),
    getTranslations({ locale, namespace: 'Breadcrumb' }),
  ]);

  const toolName = catalogT(`${toolKey}.name`);
  const categoryName = categoryPath === '/' ? '' : catalogT(`${categoryKey}.name`);
  const metaTitle = toolT('metaTitle');
  const metaDescription = toolT('metaDescription');
  const h1Text = toolT('h1');

  const introduction = toolT('introduction');
  const features = toolT.raw('features') as FeatureItem[];
  const howToSteps = toolT.raw('howToSteps') as HowToStep[];
  const useCases = toolT.raw('useCases') as string[];
  const supportedFormats = toolT.raw('supportedFormats') as string[];
  const tips = toolT.raw('tips') as string[];
  const privacyNote = toolT('privacyNote');
  const faqs = toolT.raw('faqs') as FAQItem[];
  const relatedLinks = toolT.raw('relatedLinks') as RelatedLink[];
  const schemaFeatures = toolT.raw('schemaFeatures') as string[];

  const schemaData = createToolSchema({
    name: metaTitle,
    description: metaDescription,
    path,
    locale,
    featureList: schemaFeatures,
    screenshot: ogImage,
  });

  const breadcrumbItems =
    categoryPath === '/'
      ? [
          { name: breadcrumbT('home'), href: '/' },
          { name: toolName, href: path },
        ]
      : [
          { name: breadcrumbT('home'), href: '/' },
          { name: categoryName, href: categoryPath },
          { name: toolName, href: path },
        ];

  const relatedTools = RELATED_TOOLS[slug] || [];
  const inLanguage = getLocaleMetadata(locale).intlTag;

  return (
    <>
      <SchemaMarkup data={schemaData} />
      <FAQSchema faqs={faqs} />
      <HowToSchema
        name={toolT('howToName')}
        description={toolT('howToDescription')}
        steps={howToSteps}
        totalTime={totalTime}
        inLanguage={inLanguage}
      />
      <BreadcrumbSchema locale={locale} items={breadcrumbItems} />
      <WebPageSchema
        title={metaTitle}
        description={metaDescription}
        path={path}
        locale={locale}
        dateModified={lastUpdated}
        breadcrumb={breadcrumbItems}
      />

      <ToolLayoutWithAds
        relatedTools={relatedTools}
        categoryPath={categoryPath}
      >
        <div className="w-full space-y-8 pb-12">
          <VisualBreadcrumb items={breadcrumbItems} />
          {srOnlyHeading && <h1 className="sr-only">{h1Text}</h1>}
          {converter}
          <ToolContentSection
            toolName={toolName}
            introduction={<p>{introduction}</p>}
            features={features}
            howToSteps={howToSteps}
            useCases={useCases}
            supportedFormats={supportedFormats}
            tips={tips}
            privacyNote={privacyNote}
            faqs={faqs}
            relatedLinks={relatedLinks}
            lastUpdated={lastUpdated}
          />
        </div>
      </ToolLayoutWithAds>
    </>
  );
}
