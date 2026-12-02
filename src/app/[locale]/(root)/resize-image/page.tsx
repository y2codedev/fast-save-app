import React from 'react';
import { Metadata } from 'next';
import ResizeImage from '@/components/sections/ResizeImage';
import LocalizedToolPage from '@/components/sections/LocalizedToolPage';
import { buildToolPageMetadata } from '@/lib/tool-page-helpers';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return buildToolPageMetadata(locale, '/resize-image');
}

export default async function ResizeImagePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return (
    <LocalizedToolPage
      locale={locale}
      slug="resize-image"
      categoryPath="/image-tools"
      ogImage="/images/home-og.png"
      converter={<ResizeImage />}
    />
  );
}
