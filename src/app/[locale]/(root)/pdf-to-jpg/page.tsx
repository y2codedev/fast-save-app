import React from 'react';
import { Metadata } from 'next';
import PdfToJpg from '@/components/sections/PdfToJpg';
import LocalizedToolPage from '@/components/sections/LocalizedToolPage';
import { buildToolPageMetadata } from '@/lib/tool-page-helpers';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return buildToolPageMetadata(locale, '/pdf-to-jpg');
}

export default async function PdfToJpgPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return (
    <LocalizedToolPage
      locale={locale}
      slug="pdf-to-jpg"
      categoryPath="/pdf-tools"
      ogImage="/images/pdf-to-jpg.png"
      converter={<PdfToJpg />}
    />
  );
}
