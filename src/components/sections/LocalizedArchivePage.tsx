import React from 'react';
import { getTranslations } from 'next-intl/server';
import { getLocaleMetadata } from '@/i18n/routing';
import { ZIP_TOOL_CONFIGS } from '@/lib/zip-tools';
import { getLocalizedArchiveGuidance } from '@/lib/archive-guidance';
import { RELATED_TOOLS } from '@/lib/seo';
import { pathToToolKey } from '@/lib/tool-i18n';
import ZipToolConverter from '@/components/sections/ZipToolConverter';
import SchemaMarkup, { createToolSchema } from '@/components/sections/SchemaMarkup';
import BreadcrumbSchema from '@/components/seo/BreadcrumbSchema';
import HowToSchema from '@/components/seo/HowToSchema';
import FAQSchema from '@/components/seo/FAQSchema';
import WebPageSchema from '@/components/seo/WebPageSchema';
import ToolLayoutWithAds from '@/components/sections/ToolLayoutWithAds';
import ToolContentSection from '@/components/sections/ToolContentSection';
import VisualBreadcrumb from '@/components/ui/VisualBreadcrumb';

export default async function LocalizedArchivePage({
  locale,
  slug,
}: {
  locale: string;
  slug: string;
}) {
  const config = ZIP_TOOL_CONFIGS[slug];
  const path = `/${slug}`;
  const toolKey = pathToToolKey(path);

  const [catalogT, archiveT, commonContentT, breadcrumbT, guidance] = await Promise.all([
    getTranslations({ locale, namespace: 'ToolsCatalog' }),
    getTranslations({ locale, namespace: 'ArchiveGuidance' }),
    getTranslations({ locale, namespace: 'CommonContent' }),
    getTranslations({ locale, namespace: 'Breadcrumb' }),
    getLocalizedArchiveGuidance(locale, config),
  ]);

  const translatedName = catalogT(`${toolKey}.name`);
  const translatedDesc = catalogT(`${toolKey}.shortDesc`);
  const archiveCategoryName = catalogT('archiveTools.name');
  const metaTitle = archiveT('metaTitlePattern', { name: translatedName });

  const schemaData = createToolSchema({
    name: metaTitle,
    description: translatedDesc,
    path,
    locale,
    featureList: guidance.features.map((f) => f.title),
    screenshot: '/images/zip-tools.png',
  });

  const breadcrumbItems = [
    { name: breadcrumbT('home'), href: '/' },
    { name: archiveCategoryName, href: '/archive-tools' },
    { name: translatedName, href: path },
  ];

  const relatedTools = RELATED_TOOLS[slug] || [];
  const supportedFormats = [config.fromFormat, config.toFormat].filter(
    (fmt, idx, arr) => arr.indexOf(fmt) === idx
  );

  return (
    <>
      <SchemaMarkup data={schemaData} />
      <HowToSchema
        name={guidance.howToTitle}
        description={translatedDesc}
        steps={guidance.steps}
        totalTime="PT1M"
        inLanguage={getLocaleMetadata(locale).intlTag}
      />
      <FAQSchema faqs={guidance.faqs} />
      <WebPageSchema
        title={metaTitle}
        description={translatedDesc}
        path={path}
        locale={locale}
        dateModified="2026-09-25"
        breadcrumb={breadcrumbItems}
      />
      <BreadcrumbSchema locale={locale} items={breadcrumbItems} />

      <ToolLayoutWithAds relatedTools={relatedTools} categoryPath="/archive-tools">
        <div className="flex flex-col space-y-6 pb-12">
          <VisualBreadcrumb items={breadcrumbItems} />
          <ZipToolConverter slug={slug} />
          <ToolContentSection
            toolName={translatedName}
            introduction={<p>{guidance.intro}</p>}
            features={guidance.features}
            howToSteps={guidance.steps}
            useCases={guidance.useCases}
            supportedFormats={supportedFormats}
            tips={guidance.tips}
            privacyNote={commonContentT('privacyNote')}
            faqs={guidance.faqs}
            relatedLinks={guidance.relatedLinks}
            lastUpdated="2026-09-25"
          />
        </div>
      </ToolLayoutWithAds>
    </>
  );
}
