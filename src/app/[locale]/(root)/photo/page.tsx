import React from 'react';
import { Metadata } from 'next';
import ImageConverter from '@/components/sections/ImageConverter';
import LocalizedToolPage from '@/components/sections/LocalizedToolPage';
import { buildToolPageMetadata } from '@/lib/tool-page-helpers';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return buildToolPageMetadata(locale, '/photo');
}

export default async function PhotoConverterPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return (
    <LocalizedToolPage
      locale={locale}
      slug="photo"
      categoryPath="/image-tools"
      ogImage="/images/photo-converter.png"
      converter={<ImageConverter />}
    />
  );
}
