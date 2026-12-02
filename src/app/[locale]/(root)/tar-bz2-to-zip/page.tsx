import { archiveGuidance } from '@/lib/archive-guidance';
import ZipToolConverter from '@/components/sections/ZipToolConverter';
import { ZIP_TOOL_CONFIGS } from '@/lib/zip-tools';
import SchemaMarkup, { createToolSchema } from '@/components/sections/SchemaMarkup';
import BreadcrumbSchema from '@/components/seo/BreadcrumbSchema';
import HowToSchema from '@/components/seo/HowToSchema';
import FAQSchema from '@/components/seo/FAQSchema';
import WebPageSchema from '@/components/seo/WebPageSchema';
import ToolLayoutWithAds from '@/components/sections/ToolLayoutWithAds';
import ToolContentSection from '@/components/sections/ToolContentSection';
import VisualBreadcrumb from '@/components/ui/VisualBreadcrumb';
import { Metadata } from 'next';
import React from 'react';
import { getTranslations } from 'next-intl/server';
import { getCanonicalUrl, getAlternateLanguages, getOgLocale, TOOL_KEYWORDS, RELATED_TOOLS } from '@/lib/seo';

const SLUG = 'tar-bz2-to-zip';
const config = ZIP_TOOL_CONFIGS[SLUG];

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const tNav = await getTranslations({ locale, namespace: 'Navigation' });
  const translatedName = tNav(config.toolName) || config.toolName;
  const translatedDesc = config.description;
  const title = `${translatedName} - Free Online Archive Tool | ConvertAllNow`;
  const description = translatedDesc;

  return {
    title,
    description,
    keywords: TOOL_KEYWORDS[SLUG],
    robots: {
      index: false,
      follow: true,
    },
    openGraph: {
      title,
      description,
      url: getCanonicalUrl(locale, `/${SLUG}`),
      siteName: 'ConvertAllNow',
      locale: getOgLocale(locale),
      type: 'website',
      images: [{ url: '/images/zip-tools.png', width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      creator: '@convertallnow',
      site: '@convertallnow',
      images: ['/images/zip-tools.png'],
    },
    alternates: {
      canonical: getCanonicalUrl(locale, `/${SLUG}`),
      languages: getAlternateLanguages(`/${SLUG}`),
    },
  };
}

const Page = async ({ params }: { params: Promise<{ locale: string }> }) => {
  const { locale } = await params;
  const tNav = await getTranslations({ locale, namespace: 'Navigation' });
  const tCommon = await getTranslations({ locale, namespace: 'CommonContent' });
  const translatedName = tNav(config.toolName) || config.toolName;
  const translatedDesc = config.description;
  const title = typeof config !== "undefined" && config.toolName ? `${translatedName} Converter` : "Online Tool";
  const description = typeof config !== "undefined" && config.description ? translatedDesc : "Free online tool.";

  
  


  const schemaData = createToolSchema({
    name: `${config.toolName} Converter - Free Online Tool`,
    description: config.description,
    path: `/${SLUG}`,
    locale,
    featureList: [`Convert ${config.fromFormat} to ${config.toFormat}`, 'Browser-based processing', 'No file upload to server', 'Free online tool'],
  });

  
  const { intro, faqs, steps: howToSteps } = archiveGuidance(config);

  const breadcrumbItems = [
    { name: tCommon('crumbHome'), href: '/' },
    { name: tNav('Archive Tools'), href: '/archive-tools' },
    { name: translatedName, href: `/${SLUG}` },
  ];
  const relatedTools = RELATED_TOOLS['tar-bz2-to-zip'] || [];

  return (
    <>
      <SchemaMarkup data={schemaData} />
      <HowToSchema name={`How to ${title}`} description={description} steps={howToSteps} />
      <FAQSchema faqs={faqs} />
      <WebPageSchema title={title} description={description} path="/tar-bz2-to-zip" locale={locale} breadcrumb={breadcrumbItems} />
      <BreadcrumbSchema locale={locale} items={breadcrumbItems} />

      <ToolLayoutWithAds
        relatedTools={relatedTools}
        relatedToolsTitle="Related Tools"
        categoryName="Archive Tools"
        categoryPath="/archive-tools"
      >
        <div className="flex flex-col space-y-6 pb-12">
          <VisualBreadcrumb items={breadcrumbItems} />
          
          <ZipToolConverter slug={SLUG} />
          <ToolContentSection
            toolName={translatedName}
            introduction={<p>{intro}</p>}
            howToSteps={howToSteps}
            faqs={faqs}
            supportedFormats={[config.fromFormat, config.toFormat].filter((format, i, formats) => formats.indexOf(format) === i)}
            privacyNote={tCommon('privacyNote')}
          />
        </div>
      </ToolLayoutWithAds>
    </>
  );
};

export default Page;
