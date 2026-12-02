import React from 'react';
import { Metadata } from 'next';
import MdConverter from '@/components/sections/MdConverter';
import LocalizedToolPage from '@/components/sections/LocalizedToolPage';
import { buildToolPageMetadata } from '@/lib/tool-page-helpers';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return buildToolPageMetadata(locale, '/md-converter');
}

export default async function MdConverterPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return (
    <LocalizedToolPage
      locale={locale}
      slug="md-converter"
      categoryPath="/pdf-tools"
      ogImage="/images/md-converter.png"
      converter={<MdConverter />}
    />
  );
}
