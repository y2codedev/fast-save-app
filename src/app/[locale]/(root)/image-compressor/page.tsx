import React from 'react';
import { Metadata } from 'next';
import ImageCompressor from '@/components/sections/ImageCompressor';
import LocalizedToolPage from '@/components/sections/LocalizedToolPage';
import { buildToolPageMetadata } from '@/lib/tool-page-helpers';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return buildToolPageMetadata(locale, '/image-compressor');
}

export default async function ImageCompressorPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return (
    <LocalizedToolPage
      locale={locale}
      slug="image-compressor"
      categoryPath="/image-tools"
      ogImage="/images/image-compressor.png"
      converter={<ImageCompressor />}
    />
  );
}
