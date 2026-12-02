'use client'

import { useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation';
import { useTranslations } from 'next-intl';
import {
  ADS_CLIENT_ID,
  canShowAds,
  COOKIE_CONSENT_EVENT,
  COOKIE_CONSENT_KEY,
} from '@/lib/advertising'
import { useInView } from 'react-intersection-observer'

type Props = {
  slot?: string
  height?: string
  className?: string
}

export default function AdsenseAd({ slot, height = 'min-h-[280px]', className = '' }: Props) {
  const t = useTranslations('Ads')
  const { ref, inView } = useInView({ triggerOnce: true, rootMargin: '200px 0px' })
  const clientId = ADS_CLIENT_ID
  const pathname = usePathname()
  const [hasConsent, setHasConsent] = useState(false)
  const allowed = hasConsent && canShowAds(pathname) && !!slot
  const adRef = useRef<HTMLModElement>(null)
  const isDevelopment = process.env.NODE_ENV === 'development'

  useEffect(() => {
    const updateConsent = () => {
      try {
        setHasConsent(localStorage.getItem(COOKIE_CONSENT_KEY) === 'accepted')
      } catch {
        setHasConsent(false)
      }
    }
    updateConsent()
    window.addEventListener(COOKIE_CONSENT_EVENT, updateConsent)
    return () => window.removeEventListener(COOKIE_CONSENT_EVENT, updateConsent)
  }, [])

  useEffect(() => {
    if (allowed && inView && clientId && !isDevelopment) {
      const timer = setTimeout(() => {
        try {
          const ad = adRef.current;
          if (ad && ad.offsetWidth > 0 && !ad.hasAttribute('data-adsbygoogle-status')) {
            (window as any).adsbygoogle = (window as any).adsbygoogle || [];
            (window as any).adsbygoogle.push({});
          }
        } catch (e) {
          console.error('Error loading AdSense:', e);
        }
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [allowed, inView, clientId, isDevelopment])

  if (!allowed) return null;

  if (isDevelopment) {
    return (
      <aside
        aria-label={t('advertisement')}
        className={`my-6 w-full ${height} ${className} flex flex-col items-center justify-center bg-gray-50 dark:bg-gray-800/50 border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-xl p-4`}
      >
        <span className="text-gray-600 dark:text-gray-300 font-medium text-center">
          {t('placeholderTitle')}
        </span>
        <span className="text-xs text-gray-500 dark:text-gray-400 mt-2 text-center leading-tight">
          {t('placeholderNote')}
        </span>
      </aside>
    )
  }

  if (!clientId || !slot) {
    return null;
  }

  return (
    <aside
      ref={ref}
      aria-label={t('advertisement')}
      className={`my-6 relative w-full ${height} ${className} flex flex-col justify-center items-center bg-gray-50/70 dark:bg-gray-900/60 border border-gray-200/80 dark:border-gray-800 rounded-xl pt-7 pb-3 px-3 overflow-hidden`}
    >
      <span className="absolute top-0 start-0 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200 text-[11px] font-medium px-2.5 py-0.5 rounded-ee-lg z-10">
        {t('advertisement')}
      </span>

      {inView && (
        <div className="w-full h-full flex items-center justify-center">
          <ins
            ref={adRef}
            className="adsbygoogle block w-full"
            style={{ display: 'block' }}
            data-ad-client={clientId}
            data-ad-slot={slot}
            data-ad-format="auto"
            data-full-width-responsive="true"
          />
        </div>
      )}
    </aside>
  )
}
