import React from 'react';
import { Metadata } from 'next';
import NoSSRWrapper from '@/components/sections/NoSSRWrapper';
import AudioSections from '@/components/sections/AudioSections';
import LocalizedToolPage from '@/components/sections/LocalizedToolPage';
import { buildToolPageMetadata } from '@/lib/tool-page-helpers';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return buildToolPageMetadata(locale, '/audio');
}

export default async function AudioPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return (
    <LocalizedToolPage
      locale={locale}
      slug="audio"
      categoryPath="/video-tools"
      ogImage="/images/video-to-audio.png"
      srOnlyHeading
      converter={
        <NoSSRWrapper>
          <AudioSections />
        </NoSSRWrapper>
      }
    />
  );
}
