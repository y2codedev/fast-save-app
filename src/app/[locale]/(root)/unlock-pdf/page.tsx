import React from 'react';
import { Metadata } from 'next';
import UnlockPdf from '@/components/sections/UnlockPdf';
import LocalizedToolPage from '@/components/sections/LocalizedToolPage';
import { buildToolPageMetadata } from '@/lib/tool-page-helpers';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return buildToolPageMetadata(locale, '/unlock-pdf');
}

export default async function UnlockPdfPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return (
    <LocalizedToolPage
      locale={locale}
      slug="unlock-pdf"
      categoryPath="/pdf-tools"
      ogImage="/images/unlock-pdf.png"
      converter={<UnlockPdf />}
    />
  );
}
