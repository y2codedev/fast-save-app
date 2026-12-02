'use client';

import Script from 'next/script';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import {
  ADS_CLIENT_ID,
  ADS_ENABLED,
  CMP_SCRIPT_URL,
  canShowAds,
  COOKIE_CONSENT_EVENT,
  COOKIE_CONSENT_KEY,
} from '@/lib/advertising';

function pushConsentState(granted: boolean) {
  if (typeof window === 'undefined') return;
  const w = window as unknown as { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void };
  w.dataLayer = w.dataLayer || [];
  const gtag =
    w.gtag ||
    function gtagFn(...args: unknown[]) {
      w.dataLayer!.push(args);
    };
  w.gtag = gtag;

  gtag('consent', 'update', {
    ad_storage: granted ? 'granted' : 'denied',
    ad_user_data: granted ? 'granted' : 'denied',
    ad_personalization: granted ? 'granted' : 'denied',
    analytics_storage: granted ? 'granted' : 'denied',
  });
}

export default function AdvertisingScript() {
  const pathname = usePathname();
  const [hasConsent, setHasConsent] = useState(false);

  useEffect(() => {
    const updateConsent = () => {
      try {
        const accepted = localStorage.getItem(COOKIE_CONSENT_KEY) === 'accepted';
        setHasConsent(accepted);
        pushConsentState(accepted);
      } catch {
        setHasConsent(false);
        pushConsentState(false);
      }
    };

    updateConsent();
    window.addEventListener(COOKIE_CONSENT_EVENT, updateConsent);
    return () => window.removeEventListener(COOKIE_CONSENT_EVENT, updateConsent);
  }, []);

  const consentDefaultScript = (
    <Script id="google-consent-default" strategy="beforeInteractive">
      {`
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('consent', 'default', {
          ad_storage: 'denied',
          ad_user_data: 'denied',
          ad_personalization: 'denied',
          analytics_storage: 'denied',
          wait_for_update: 500
        });
      `}
    </Script>
  );

  return (
    <>
      {consentDefaultScript}
      {ADS_ENABLED && CMP_SCRIPT_URL && (
        <Script src={CMP_SCRIPT_URL} strategy="beforeInteractive" />
      )}
      {hasConsent && canShowAds(pathname) && (
        <Script
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADS_CLIENT_ID}`}
          strategy="afterInteractive"
          crossOrigin="anonymous"
        />
      )}
    </>
  );
}
