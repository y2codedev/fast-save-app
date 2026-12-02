import React from 'react';
import { Metadata } from 'next';
import NoSSRWrapper from '@/components/sections/NoSSRWrapper';
import ImageToPdfConverter from '@/components/sections/ImageToPdfConverter';
import LocalizedToolPage from '@/components/sections/LocalizedToolPage';
import { buildToolPageMetadata } from '@/lib/tool-page-helpers';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return buildToolPageMetadata(locale, '/image-to-pdf');
}

export default async function ImageToPdfPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return (
    <LocalizedToolPage
      locale={locale}
      slug="image-to-pdf"
      categoryPath="/pdf-tools"
      ogImage="/images/image-to-pdf.png"
      srOnlyHeading
      converter={
        <NoSSRWrapper>
          <ImageToPdfConverter />
        </NoSSRWrapper>
      }
    />
  );
}
