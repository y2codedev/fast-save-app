import React from 'react';
import { Metadata } from 'next';
import NoSSRWrapper from '@/components/sections/NoSSRWrapper';
import AdvancedImageEditor from '@/components/sections/AdvancedImageEditor';
import LocalizedToolPage from '@/components/sections/LocalizedToolPage';
import { buildToolPageMetadata } from '@/lib/tool-page-helpers';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return buildToolPageMetadata(locale, '/image-editor');
}

export default async function ImageEditorPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return (
    <LocalizedToolPage
      locale={locale}
      slug="image-editor"
      categoryPath="/image-tools"
      ogImage="/images/home-og.png"
      srOnlyHeading
      converter={
        <NoSSRWrapper>
          <AdvancedImageEditor />
        </NoSSRWrapper>
      }
    />
  );
}
