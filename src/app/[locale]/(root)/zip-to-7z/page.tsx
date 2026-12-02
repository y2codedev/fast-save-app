import React from 'react';
import { Metadata } from 'next';
import ArchiveConverter from '@/components/sections/ArchiveConverter';
import LocalizedToolPage from '@/components/sections/LocalizedToolPage';
import { buildToolPageMetadata } from '@/lib/tool-page-helpers';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return buildToolPageMetadata(locale, '/zip-to-7z');
}

export default async function ZipTo7zPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return (
    <LocalizedToolPage
      locale={locale}
      slug="zip-to-7z"
      categoryPath="/archive-tools"
      ogImage="/images/zip-tools.png"
      converter={<ArchiveConverter />}
    />
  );
}
