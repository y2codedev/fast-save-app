'use client';

import React, { ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { canShowAds } from '@/lib/advertising';
import AdsenseAd from '@/components/AdsenseAd';
import RelatedTools from '@/components/sections/RelatedTools';

interface RelatedTool {
  name: string;
  path: string;
  desc: string;
}

interface ToolLayoutWithAdsProps {
  children: ReactNode;
  relatedTools?: RelatedTool[];
  relatedToolsTitle?: string;
  categoryName?: string;
  categoryPath?: string;
}

export default function ToolLayoutWithAds({
  children,
  relatedTools,
  relatedToolsTitle,
  categoryName,
  categoryPath,
}: ToolLayoutWithAdsProps) {
  const adsT = useTranslations('Ads');
  const relatedT = useTranslations('RelatedTools');
  const adsenseSlotId = process.env.NEXT_PUBLIC_GOOGLE_ADS_SLOT_ID as string;
  const pathname = usePathname();
  const showAds = canShowAds(pathname) && !!adsenseSlotId;

  return (
    <div suppressHydrationWarning className="flex flex-col py-4 sm:py-6">
      <div
        suppressHydrationWarning
        className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col xl:flex-row gap-6 lg:gap-8 flex-1"
      >
        {/* Start Sidebar (Desktop Only) */}
        {showAds && (
          <aside className="hidden xl:block w-[160px] 2xl:w-[180px] flex-shrink-0">
            <div className="pt-4 sticky top-24">
              <AdsenseAd
                height="h-[600px]"
                slot={adsenseSlotId}
                className="rounded-2xl shadow-xs border border-gray-200 dark:border-gray-800"
              />
            </div>
          </aside>
        )}

        {/* Main Content Area */}
        <div className="flex-1 min-w-0 w-full">{children}</div>

        {/* End Sidebar (Desktop Only) */}
        {showAds && (
          <aside className="hidden xl:block w-[160px] 2xl:w-[180px] flex-shrink-0">
            <div className="pt-4 sticky top-24">
              <AdsenseAd
                height="h-[600px]"
                slot={adsenseSlotId}
                className="rounded-2xl shadow-xs border border-gray-200 dark:border-gray-800"
              />
            </div>
          </aside>
        )}
      </div>

      {/* Multiplex Ad / Pre-Footer Ad */}
      {showAds && (
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 mt-12 mb-4">
          <div className="text-center text-xs text-gray-500 dark:text-gray-400 mb-2 uppercase tracking-wider font-semibold">
            {adsT('advertisement')}
          </div>
          <AdsenseAd
            height="h-[250px] sm:h-[300px]"
            slot={adsenseSlotId}
            className="rounded-2xl shadow-xs border border-gray-200 dark:border-gray-800"
          />
        </div>
      )}

      {/* Related Tools Section */}
      {relatedTools && relatedTools.length > 0 && (
        <RelatedTools
          tools={relatedTools}
          title={relatedToolsTitle || relatedT('title')}
          categoryName={categoryName}
          categoryPath={categoryPath}
        />
      )}
    </div>
  );
}
