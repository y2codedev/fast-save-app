import React from 'react';
import { Metadata } from 'next';
import NoSSRWrapper from '@/components/sections/NoSSRWrapper';
import VideoToGifConverter from '@/components/sections/VideoToGifConverter';
import LocalizedToolPage from '@/components/sections/LocalizedToolPage';
import { buildToolPageMetadata } from '@/lib/tool-page-helpers';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return buildToolPageMetadata(locale, '/video-to-gif');
}

export default async function VideoToGifPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return (
    <LocalizedToolPage
      locale={locale}
      slug="video-to-gif"
      categoryPath="/video-tools"
      ogImage="/images/video-to-gif.png"
      srOnlyHeading
      converter={
        <NoSSRWrapper>
          <VideoToGifConverter />
        </NoSSRWrapper>
      }
    />
  );
}
