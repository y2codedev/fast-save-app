import React from 'react';
import { Metadata } from 'next';
import DataFormatter from '@/components/sections/DataFormatter';
import LocalizedToolPage from '@/components/sections/LocalizedToolPage';
import { buildToolPageMetadata } from '@/lib/tool-page-helpers';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return buildToolPageMetadata(locale, '/data-formatter');
}

export default async function DataFormatterPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return (
    <LocalizedToolPage
      locale={locale}
      slug="data-formatter"
      categoryPath="/"
      ogImage="/images/data-formatter.png"
      converter={<DataFormatter />}
    />
  );
}
