import React from 'react';
import { Metadata } from 'next';
import LocalizedArchivePage from '@/components/sections/LocalizedArchivePage';
import { buildArchiveToolPageMetadata } from '@/lib/tool-page-helpers';

const SLUG = 'unlock-zip-file';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return buildArchiveToolPageMetadata(locale, SLUG);
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return <LocalizedArchivePage locale={locale} slug={SLUG} />;
}
