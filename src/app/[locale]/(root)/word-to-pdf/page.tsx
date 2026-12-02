import React from 'react';
import { Metadata } from 'next';
import WordToPdfConverter from '@/components/sections/WordToPdfConverter';
import LocalizedToolPage from '@/components/sections/LocalizedToolPage';
import { buildToolPageMetadata } from '@/lib/tool-page-helpers';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return buildToolPageMetadata(locale, '/word-to-pdf');
}

export default async function WordToPdfPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return (
    <LocalizedToolPage
      locale={locale}
      slug="word-to-pdf"
      categoryPath="/pdf-tools"
      ogImage="/images/word-to-pdf.png"
      converter={<WordToPdfConverter />}
    />
  );
}
