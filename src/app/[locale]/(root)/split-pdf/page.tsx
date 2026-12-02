import React from 'react';
import { Metadata } from 'next';
import SplitPdf from '@/components/sections/SplitPdf';
import LocalizedToolPage from '@/components/sections/LocalizedToolPage';
import { buildToolPageMetadata } from '@/lib/tool-page-helpers';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return buildToolPageMetadata(locale, '/split-pdf');
}

export default async function SplitPdfPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return (
    <LocalizedToolPage
      locale={locale}
      slug="split-pdf"
      categoryPath="/pdf-tools"
      ogImage="/images/home-og.png"
      converter={<SplitPdf />}
    />
  );
}
