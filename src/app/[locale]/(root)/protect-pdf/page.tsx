import React from 'react';
import { Metadata } from 'next';
import ProtectPdf from '@/components/sections/ProtectPdf';
import LocalizedToolPage from '@/components/sections/LocalizedToolPage';
import { buildToolPageMetadata } from '@/lib/tool-page-helpers';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return buildToolPageMetadata(locale, '/protect-pdf');
}

export default async function ProtectPdfPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return (
    <LocalizedToolPage
      locale={locale}
      slug="protect-pdf"
      categoryPath="/pdf-tools"
      ogImage="/images/protect-pdf.png"
      converter={<ProtectPdf />}
    />
  );
}
