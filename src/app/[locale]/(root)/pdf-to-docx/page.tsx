import React from 'react';
import { Metadata } from 'next';
import PdfToDocxConverter from '@/components/sections/PdfToDocxConverter';
import LocalizedToolPage from '@/components/sections/LocalizedToolPage';
import { buildToolPageMetadata } from '@/lib/tool-page-helpers';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return buildToolPageMetadata(locale, '/pdf-to-docx');
}

export default async function PdfToDocxPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return (
    <LocalizedToolPage
      locale={locale}
      slug="pdf-to-docx"
      categoryPath="/pdf-tools"
      ogImage="/images/pdf-to-docx.png"
      converter={<PdfToDocxConverter />}
    />
  );
}
