"use client";

import HeroSection from "@/components/sections/HeroSection";
import DownloadSteps from "@/components/sections/DownloadSteps";
import DownloadForm from "@/components/sections/DownloadForm";
import HomeSEOContent from "@/components/sections/HomeSEOContent";
import AdsenseAd from "@/components/AdsenseAd";
import { usePathname } from "@/i18n/routing";

const Group = () => {
    const adsenseSlotId = process.env.NEXT_PUBLIC_GOOGLE_ADS_SLOT_ID;
    const pathName = usePathname();
    const isHome = pathName === '/';
    return (
        <div>
            <HeroSection>
                {!isHome && <DownloadForm />}
            </HeroSection>

            {/* Top Display Ad for Home Page (Above the Fold) */}
            {isHome && adsenseSlotId && (
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-6">
                    <AdsenseAd slot={adsenseSlotId} height="min-h-[100px] md:h-[280px]" className="rounded-2xl overflow-hidden shadow-xs border border-gray-200 dark:border-gray-700/50" />
                </div>
            )}

            {!isHome && <DownloadSteps />}
            {isHome && <HomeSEOContent />}
            
            {/* Bottom Display Ad */}
            {adsenseSlotId && (
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
                    <AdsenseAd slot={adsenseSlotId} height="min-h-[100px] md:h-[280px]" className="rounded-2xl overflow-hidden shadow-xs border border-gray-200 dark:border-gray-700/50" />
                </div>
            )}
        </div>
    )
}

export default Group