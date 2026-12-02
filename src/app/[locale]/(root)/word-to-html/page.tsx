import React from 'react';
import { Metadata } from 'next';
import WordToHtmlConverter from '@/components/sections/WordToHtmlConverter';
import LocalizedToolPage from '@/components/sections/LocalizedToolPage';
import { buildToolPageMetadata } from '@/lib/tool-page-helpers';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return buildToolPageMetadata(locale, '/word-to-html');
}

export default async function WordToHtmlPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return (
    <LocalizedToolPage
      locale={locale}
      slug="word-to-html"
      categoryPath="/pdf-tools"
      ogImage="/images/word-to-html.png"
      converter={<WordToHtmlConverter />}
    />
  );
}
