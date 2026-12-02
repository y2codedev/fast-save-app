import React from 'react';
import { Metadata } from 'next';
import PdfToHtmlConverter from '@/components/sections/PdfToHtmlConverter';
import LocalizedToolPage from '@/components/sections/LocalizedToolPage';
import { buildToolPageMetadata } from '@/lib/tool-page-helpers';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return buildToolPageMetadata(locale, '/pdf-to-html');
}

export default async function PdfToHtmlPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return (
    <LocalizedToolPage
      locale={locale}
      slug="pdf-to-html"
      categoryPath="/pdf-tools"
      ogImage="/images/pdf-to-html.png"
      converter={<PdfToHtmlConverter />}
    />
  );
}
