import React from 'react';
import { Metadata } from 'next';
import NoSSRWrapper from '@/components/sections/NoSSRWrapper';
import VideoCompressor from '@/components/sections/VideoCompressor';
import LocalizedToolPage from '@/components/sections/LocalizedToolPage';
import { buildToolPageMetadata } from '@/lib/tool-page-helpers';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return buildToolPageMetadata(locale, '/video-compressor');
}

export default async function VideoCompressorPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return (
    <LocalizedToolPage
      locale={locale}
      slug="video-compressor"
      categoryPath="/video-tools"
      ogImage="/images/video-compressor.png"
      srOnlyHeading
      converter={
        <NoSSRWrapper>
          <VideoCompressor />
        </NoSSRWrapper>
      }
    />
  );
}
