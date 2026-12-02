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
import AudioSections from '@/components/sections/AudioSections';
import { getTranslations } from 'next-intl/server';
import { getCanonicalUrl, getAlternateLanguages, getOgLocale, TOOL_KEYWORDS, RELATED_TOOLS } from '@/lib/seo';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'VideoToAudioSEO' });
  const title = t('title');
  const description = t('description');

  return {
    title, description,
    keywords: TOOL_KEYWORDS['audio'],
    openGraph: {
      title, description,
      url: getCanonicalUrl(locale, '/audio'),
      siteName: 'ConvertAllNow', locale: getOgLocale(locale), type: 'website',
      images: [{ url: '/images/video-to-audio.png', width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: 'summary_large_image', title, description,
      images: ['/images/video-to-audio.png'],
      site: '@convertallnow', creator: '@convertallnow',
    },
    alternates: {
      canonical: getCanonicalUrl(locale, '/audio'),
      languages: getAlternateLanguages('/audio'),
    },
  };
}

const Page = async ({ params }: { params: Promise<{ locale: string }> }) => {
  const { locale } = await params;


  
  

  const t = await getTranslations({ locale, namespace: 'VideoToAudioSEO' });
  const title = t('title');
  const description = t('description');

  const schemaData = createToolSchema({
    name: t('title'), description: t('description'),
    path: '/audio', locale,
    featureList: ['Video to MP3 conversion', 'Extract audio from any video', 'High quality output', 'Browser-based processing'],
    screenshot: '/images/video-to-audio.png',
  });

  
const faqs = [
  { question: "Can I recover sound from a silent video?", answer: "The source must contain an audio track. Extracting the track cannot recreate sound that the camera did not record." },
  { question: 'Is there a file size limit?', answer: 'Long recordings need memory for decoding and encoding. Use a shorter source if processing fails.' },
];

const howToSteps = [
  { name: 'Select input', text: "Select a video up to 100 MiB." },
  { name: 'Process', text: "Choose Convert to MP3." },
  { name: 'Save output', text: "Play the downloaded MP3 and check its duration." },
];

  const breadcrumbItems = [
    { name: 'Home', href: '/' },
    { name: 'Video & Audio Tools', href: '/video-tools' },
    { name: 'Audio Converter', href: '/audio' },
  ];
  const relatedTools = RELATED_TOOLS['audio'] || [];

  return (
    <>
      <SchemaMarkup data={schemaData} />
      <HowToSchema name={`How to ${t('title')}`} description={t('description')} steps={howToSteps} totalTime="PT1M" />
      <FAQSchema faqs={faqs} />
      <WebPageSchema title={t('title')} description={t('description')} path="/audio" locale={locale} breadcrumb={breadcrumbItems} />
      <BreadcrumbSchema locale={locale} items={breadcrumbItems} />

      <ToolLayoutWithAds
        relatedTools={relatedTools}
        relatedToolsTitle="Related Tools"
        categoryName="Video & Audio Tools"
        categoryPath="/video-tools"
      >
        <div className="flex flex-col space-y-6 pb-12">
          <VisualBreadcrumb items={breadcrumbItems} />
          <AudioSections />
          <ToolContentSection
            toolName={t('title')}
            introduction={
              <>
                <p>
                  The Audio Tools suite provides professional-grade utilities to trim, cut, and convert audio files directly in your web browser. Whether you are extracting a segment for a ringtone, editing a podcast, or converting a WAV file to MP3, our tools deliver high-fidelity results instantly.
                </p>
                <p className="mt-3">
                  The FFmpeg audio engine runs in WebAssembly inside this browser tab. Selected file content is processed locally rather than uploaded to our servers; supporting FFmpeg code may be downloaded before processing begins.
                </p>
              </>
            }
            features={[
              { title: "High-Fidelity Output", description: "Maintains original audio bitrate and quality during processing." },
              { title: "Millisecond Precision", description: "Trim and cut audio tracks with extreme accuracy." },
              { title: "Local Processing", description: "Zero upload wait times and complete offline-capable privacy." },
              { title: "Format Conversion", description: "Convert freely between MP3, WAV, OGG, AAC, and FLAC." },
            ]}
            howToSteps={howToSteps}
            faqs={faqs}
            supportedFormats={["Video with an audio track", "MP3"]}
            privacyNote="Your files are completely safe. All processing happens in your browser and files are never uploaded to any server."
          />
        </div>
      </ToolLayoutWithAds>
    </>
  );
};

export default Page;
