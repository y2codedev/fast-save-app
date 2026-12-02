import React from 'react';
import { Metadata } from 'next';
import MergePdf from '@/components/sections/MergePdf';
import LocalizedToolPage from '@/components/sections/LocalizedToolPage';
import { buildToolPageMetadata } from '@/lib/tool-page-helpers';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return buildToolPageMetadata(locale, '/merge-pdf');
}

export default async function MergePdfPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return (
    <LocalizedToolPage
      locale={locale}
      slug="merge-pdf"
      categoryPath="/pdf-tools"
      ogImage="/images/merge-pdf.png"
      converter={<MergePdf />}
    />
  );
}
