import React from 'react';
import { Metadata } from 'next';
import NoSSRWrapper from '@/components/sections/NoSSRWrapper';
import VideoTrimmer from '@/components/sections/VideoTrimmer';
import LocalizedToolPage from '@/components/sections/LocalizedToolPage';
import { buildToolPageMetadata } from '@/lib/tool-page-helpers';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return buildToolPageMetadata(locale, '/video-trimmer');
}

export default async function VideoTrimmerPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return (
    <LocalizedToolPage
      locale={locale}
      slug="video-trimmer"
      categoryPath="/video-tools"
      ogImage="/images/video-trimmer.png"
      srOnlyHeading
      converter={
        <NoSSRWrapper>
          <VideoTrimmer />
        </NoSSRWrapper>
      }
    />
  );
}
