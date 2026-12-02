import React from 'react';
import { Metadata } from 'next';
import NoSSRWrapper from '@/components/sections/NoSSRWrapper';
import AudioTrimmer from '@/components/sections/AudioTrimmer';
import LocalizedToolPage from '@/components/sections/LocalizedToolPage';
import { buildToolPageMetadata } from '@/lib/tool-page-helpers';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return buildToolPageMetadata(locale, '/audio-trimmer');
}

export default async function AudioTrimmerPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return (
    <LocalizedToolPage
      locale={locale}
      slug="audio-trimmer"
      categoryPath="/video-tools"
      ogImage="/images/audio-trimmer.png"
      srOnlyHeading
      converter={
        <NoSSRWrapper>
          <AudioTrimmer />
        </NoSSRWrapper>
      }
    />
  );
}
