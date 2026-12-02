import HowToSchema from '@/components/seo/HowToSchema';
import FAQSchema from '@/components/seo/FAQSchema';
import WebPageSchema from '@/components/seo/WebPageSchema';
import ToolContentSection from '@/components/sections/ToolContentSection';
import VisualBreadcrumb from '@/components/ui/VisualBreadcrumb';
import { Metadata } from 'next';
import React from 'react';
import SchemaMarkup, { createToolSchema } from '@/components/sections/SchemaMarkup';
import BreadcrumbSchema from '@/components/seo/BreadcrumbSchema';
import ToolLayoutWithAds from '@/components/sections/ToolLayoutWithAds';
import NoSSRWrapper from '@/components/sections/NoSSRWrapper';
import AdvancedImageEditor from '@/components/sections/AdvancedImageEditor';
import { getTranslations } from 'next-intl/server';
import { getCanonicalUrl, getAlternateLanguages, getOgLocale, TOOL_KEYWORDS, RELATED_TOOLS } from '@/lib/seo';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'ImageEditorSEO' });
  const title = t('title');
  const description = t('description');

  return {
    title, description,
    keywords: TOOL_KEYWORDS['image-editor'],
    openGraph: {
      title, description,
      url: getCanonicalUrl(locale, '/image-editor'),
      siteName: 'ConvertAllNow', locale: getOgLocale(locale), type: 'website',
      images: [{ url: '/images/home-og.png', width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: 'summary_large_image', title, description,
      images: ['/images/home-og.png'],
      site: '@convertallnow', creator: '@convertallnow',
    },
    alternates: {
      canonical: getCanonicalUrl(locale, '/image-editor'),
      languages: getAlternateLanguages('/image-editor'),
    },
  };
}

const Page = async ({ params }: { params: Promise<{ locale: string }> }) => {
  const { locale } = await params;


  
  

  const t = await getTranslations({ locale, namespace: 'ImageEditorSEO' });
  const title = t('title');
  const description = t('description');

  const schemaData = createToolSchema({
    name: t('title'), description: t('description'),
    path: '/image-editor', locale,
    featureList: ['Resize and crop images', 'Rotate and flip', 'Filters and adjustments', 'Browser-based editing'],
  });

  
const faqs = [
  { question: "How do I keep a transparent background?", answer: "Export PNG when you need transparency. JPEG cannot store an alpha channel." },
  { question: 'Is there a file size limit?', answer: 'Decoded image dimensions affect memory usage. Start with a smaller image if the browser cannot open or export it.' },
];

const howToSteps = [
  { name: 'Select input', text: "Select an image and check the preview." },
  { name: 'Process', text: "Apply the crop, resize, or rotation you need." },
  { name: 'Save output', text: "Choose an output format and download the edited image." },
];

  const breadcrumbItems = [
    { name: 'Home', href: '/' },
    { name: 'Image Tools', href: '/image-tools' },
    { name: 'Pro Image Editor', href: '/image-editor' },
  ];
  const relatedTools = RELATED_TOOLS['image-editor'] || [];

  return (
    <>
      <SchemaMarkup data={schemaData} />
      <HowToSchema name={`How to ${t('title')}`} description={t('description')} steps={howToSteps} totalTime="PT1M" />
      <FAQSchema faqs={faqs} />
      <WebPageSchema title={t('title')} description={t('description')} path="/image-editor" locale={locale} breadcrumb={breadcrumbItems} />
      <BreadcrumbSchema locale={locale} items={breadcrumbItems} />

      <ToolLayoutWithAds
        relatedTools={relatedTools}
        relatedToolsTitle="Related Tools"
        categoryName="Image Tools"
        categoryPath="/image-tools"
      >
        <div className="flex flex-col space-y-6 pb-12">
          <VisualBreadcrumb items={breadcrumbItems} />
          <AdvancedImageEditor />
          <ToolContentSection
            toolName={t('title')}
            introduction={
              <>
                <p>
                  Pro Image Editor is a comprehensive, browser-based photo manipulation suite that rivals desktop software. If you need to crop, resize, apply filters, adjust color balances, or annotate an image, you can do it all right here without installing heavy applications or registering for an account.
                </p>
                <p className="mt-3">
                  The editor leverages HTML5 Canvas and WebGL to apply real-time effects and adjustments directly on your device. This means zero upload times, no file size restrictions, and absolute privacy for your personal photos and proprietary design assets.
                </p>
              </>
            }
            features={[
              { title: "Advanced Adjustments", description: "Control brightness, contrast, saturation, and hue." },
              { title: "Filters & Effects", description: "Apply professional-grade filters and vintage effects instantly." },
              { title: "Annotation Tools", description: "Add text, draw shapes, and blur sensitive information." },
              { title: "Local Rendering", description: "Fast, hardware-accelerated rendering inside your browser." },
            ]}
            howToSteps={howToSteps}
            faqs={faqs}
            supportedFormats={["Browser-decodable raster image", "PNG, JPEG or WebP"]}
            privacyNote="Your files are completely safe. All processing happens in your browser and files are never uploaded to any server."
          />
        </div>
      </ToolLayoutWithAds>
    </>
  );
};

export default Page;
