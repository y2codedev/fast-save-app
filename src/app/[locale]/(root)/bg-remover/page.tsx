import React from 'react';
import { Metadata } from 'next';
import BgRemover from '@/components/sections/BgRemover';
import LocalizedToolPage from '@/components/sections/LocalizedToolPage';
import { buildToolPageMetadata } from '@/lib/tool-page-helpers';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return buildToolPageMetadata(locale, '/bg-remover');
}

export default async function BgRemoverPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return (
    <LocalizedToolPage
      locale={locale}
      slug="bg-remover"
      categoryPath="/image-tools"
      ogImage="/images/bg-remover.png"
      converter={<BgRemover />}
    />
  );
}
