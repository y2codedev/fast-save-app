import MdConverter from '@/components/sections/MdConverter';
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

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'MdConverterSEO' });
  const title = t('title');
  const description = t('description');

  return {
    title,
    description,
    keywords: TOOL_KEYWORDS['md-converter'],
    openGraph: {
      title,
      description,
      url: getCanonicalUrl(locale, '/md-converter'),
      siteName: 'ConvertAllNow',
      locale: getOgLocale(locale),
      type: 'website',
      images: [{ url: `/images/md-converter.png`, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [`/images/md-converter.png`],
      site: '@convertallnow',
      creator: '@convertallnow',
    },
    alternates: {
      canonical: getCanonicalUrl(locale, '/md-converter'),
      languages: getAlternateLanguages('/md-converter'),
    },
  };
}

const Page = async ({ params }: { params: Promise<{ locale: string }> }) => {
  const { locale } = await params;


  
  

  const t = await getTranslations({ locale, namespace: 'MdConverterSEO' });
  const title = t('title');
  const description = t('description');

  const schemaData = createToolSchema({
    name: t('title'),
    description: t('description'),
    path: '/md-converter',
    locale,
    featureList: ['Markdown to PDF', 'Markdown to Word-compatible HTML (.doc)', 'Live preview', 'Browser-based conversion'],
    screenshot: '/images/md-converter.png',
  });

  
const faqs = [
  { question: "Will the Word download be a DOCX?", answer: "The Word export is HTML saved with a .doc extension. Open it in Word and use Save As if you need DOCX." },
  { question: 'Is there a file size limit?', answer: 'The file picker accepts up to 100 MiB. Large Markdown documents and embedded images can exhaust browser memory during export. Try exporting a shorter section.' },
];

const howToSteps = [
  { name: 'Select input', text: "Select a Markdown file or paste your text." },
  { name: 'Process', text: "Preview the rendered headings, tables, and lists." },
  { name: 'Save output', text: "Choose the PDF or Word export and check page breaks." },
];

  const breadcrumbItems = [
    { name: 'Home', href: '/' },
    { name: 'PDF Tools', href: '/pdf-tools' },
    { name: 'Markdown to PDF', href: '/md-converter' },
  ];
  const relatedTools = RELATED_TOOLS['md-converter'] || [];

  return (
    <>
      <SchemaMarkup data={schemaData} />
      <HowToSchema name={`How to ${t('title')}`} description={t('description')} steps={howToSteps} totalTime="PT1M" />
      <FAQSchema faqs={faqs} />
      <WebPageSchema title={t('title')} description={t('description')} path="/md-converter" locale={locale} breadcrumb={breadcrumbItems} />
      <BreadcrumbSchema locale={locale} items={breadcrumbItems} />

      <ToolLayoutWithAds
        relatedTools={relatedTools}
        relatedToolsTitle="Related Tools"
        categoryName="PDF Tools"
        categoryPath="/pdf-tools"
      >
        <div className="flex flex-col space-y-6 pb-12">
          <VisualBreadcrumb items={breadcrumbItems} />
          <MdConverter />
          <ToolContentSection
            toolName={t('title')}
            introduction={
              <>
                <p>
                  Open a Markdown file or paste meeting notes, a README, or a draft article. Preview headings and tables before sharing the result as a PDF or opening it in Word.
                </p>
                <p className="mt-3">
                  Choose Preview after pasting text. Check wide tables and long code lines before exporting a PDF. The Word option saves formatted HTML with a .doc extension.
                </p>
              </>
            }
            features={[
              { title: "Live Preview", description: "Review the rendered document before export." },
              { title: "GitHub Flavored", description: "Full support for GFM including tables and code blocks." },
              { title: "Export Options", description: "Download a PDF or a Word-compatible .doc file." },
              { title: "No Server Lag", description: "The loaded parser processes Markdown on your device." },
            ]}
            howToSteps={howToSteps}
            faqs={faqs}
            supportedFormats={['Markdown (.md)', 'Plain text (.txt)', 'PDF export', 'Word-compatible HTML (.doc)']}
            privacyNote="The converter parses text on your device. External images referenced in Markdown may be requested from their hosts."
          />
        </div>
      </ToolLayoutWithAds>
    </>
  );
};

export default Page;
