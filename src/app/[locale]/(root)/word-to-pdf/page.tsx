import WordToPdfConverter from '@/components/sections/WordToPdfConverter';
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
import { getCanonicalUrl, getAlternateLanguages, getOgLocale, RELATED_TOOLS } from '@/lib/seo';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const title = "Free Word to PDF Converter Online - Client-Side | ConvertAllNow";
  const description = "Convert Microsoft Word documents (.docx) to high-quality PDF files in your browser. Check the exported layout before sharing.";

  return {
    title,
    description,
    keywords: ["word to pdf", "docx to pdf", "convert word to pdf free", "browser docx converter", "private word to pdf online", "doc to pdf no upload"],
    openGraph: {
      title,
      description,
      url: getCanonicalUrl(locale, '/word-to-pdf'),
      siteName: 'ConvertAllNow',
      locale: getOgLocale(locale),
      type: 'website',
      images: [{ url: '/images/word-to-pdf.png', width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ['/images/word-to-pdf.png'],
      creator: "@convertallnow",
      site: "@convertallnow",
    },
    alternates: {
      canonical: getCanonicalUrl(locale, '/word-to-pdf'),
      languages: getAlternateLanguages('/word-to-pdf'),
    },
  };
}

const Page = async ({ params }: { params: Promise<{ locale: string }> }) => {
  const { locale } = await params;
  const title = "Word to PDF Converter";
  const description = "Convert Microsoft Word documents to professional PDF archives locally in your browser without external servers.";

  const schemaData = createToolSchema({
    name: title,
    description: description,
    path: '/word-to-pdf',
    locale,
    featureList: ['Convert DOCX and DOC to high-resolution PDF', 'Preserve document formatting and tables', '100% browser-based private conversion', 'Zero server file storage'],
    screenshot: '/images/home-og.png',
  });

  
const faqs = [
  { question: "Will the PDF preserve the Word layout exactly?", answer: "Word content is converted to HTML and rendered onto PDF pages. Check pagination and tables. Text in the rendered PDF may not be selectable." },
  { question: 'Is there a file size limit?', answer: 'Select a DOCX up to 30 MiB. Large embedded images can increase memory use when rendering pages.' },
];

const howToSteps = [
  { name: 'Select input', text: "Select a .docx document." },
  { name: 'Process', text: "Choose Convert to PDF and allow the browser to render each page." },
  { name: 'Save output', text: "Open the saved PDF and inspect page breaks." },
];

  const breadcrumbItems = [
    { name: 'Home', href: '/' },
    { name: 'PDF Tools', href: '/pdf-tools' },
    { name: 'Word to PDF', href: '/word-to-pdf' },
  ];
  const relatedTools = RELATED_TOOLS['word-to-pdf'] || [];

  return (
    <>
      <SchemaMarkup data={schemaData} />
      <HowToSchema name={`How to ${title}`} description={description} steps={howToSteps} totalTime="PT1M" />
      <FAQSchema faqs={faqs} />
      <WebPageSchema title={title} description={description} path="/word-to-pdf" locale={locale} breadcrumb={breadcrumbItems} />
      <BreadcrumbSchema locale={locale} items={breadcrumbItems} />

      <ToolLayoutWithAds
        relatedTools={relatedTools}
        relatedToolsTitle="Related Tools"
        categoryName="PDF Tools"
        categoryPath="/pdf-tools"
      >
        <div className="flex flex-col space-y-6 pb-12">
          <VisualBreadcrumb items={breadcrumbItems} />
          <WordToPdfConverter />
          <ToolContentSection
            toolName={title}
            introduction={
              <>
                <p>
                  Word to PDF Converter is a secure, fast, and completely free tool to transform your Microsoft Word documents into universally compatible PDF files. Converting to PDF ensures that your document&apos;s formatting, fonts, and layout look exactly the same on any device, making it perfect for sharing professional documents.
                </p>
                <p className="mt-3">
                  Our tool processes your DOCX files locally in your web browser. This means you don&apos;t have to upload confidential business proposals, resumes, or school assignments to the cloud. You get enterprise-grade document conversion instantly, with zero privacy risks and no software installation required.
                </p>
              </>
            }
            features={[
              { title: 'Universal Compatibility', description: 'Produces standard PDF files readable on any OS or device.' },
              { title: 'Preserves Formatting', description: 'Locks in your fonts, margins, and layouts perfectly.' },
              { title: 'Browser-Based Security', description: 'Files are processed locally; no server uploads involved.' },
              { title: 'Fast & Unlimited', description: 'Convert as many Word documents as you need for free.' },
            ]}
            howToSteps={howToSteps}
            faqs={faqs}
            supportedFormats={["Word (.docx)", "PDF"]}
            privacyNote="Your files are completely safe. All processing happens in your browser and files are never uploaded to any server."
          />
        </div>
      </ToolLayoutWithAds>
    </>
  );
};

export default Page;
