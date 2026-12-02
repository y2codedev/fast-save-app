import type { Metadata, Viewport } from "next";
import "../globals.css";
import NextTopLoader from 'nextjs-toploader';
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import ThemeProviderWrapper from "@/components/sections/ThemeProviderWrapper";
import ToastProvider from "@/components/sections/ToastProvider";
import AdvertisingScript from "@/components/AdvertisingScript";
import AnalyticsScript from "@/components/AnalyticsScript";
import { ADS_CLIENT_ID } from "@/lib/advertising";
import { Inter, Cairo } from "next/font/google";
import Script from "next/script";
import {NextIntlClientProvider} from 'next-intl';
import {getMessages, getTranslations} from 'next-intl/server';
import {notFound} from 'next/navigation';
import {routing, indexedLocales, getDirection, isRtlLocale} from '@/i18n/routing';
import {
  getCanonicalUrl,
  getAlternateLanguages,
  getOgLocale,
  getAlternateOgLocales,
  getSiteUrl,
} from '@/lib/seo';
import OrganizationSchema from '@/components/seo/OrganizationSchema';
import CookieConsent from '@/components/ui/CookieConsent';

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8fafc" },
    { media: "(prefers-color-scheme: dark)", color: "#111827" },
  ],
};

export async function generateMetadata({ params }: { params: Promise<{locale: string}> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Layout' });
  const siteUrl = getSiteUrl();
  const pageTitle = t('siteTitle');
  const description = t('siteDescription');
  const keywords = t('siteKeywords')
    .split(',')
    .map((k) => k.trim())
    .filter(Boolean);

  return {
    metadataBase: new URL(siteUrl),
    other: {
      "google-adsense-account": ADS_CLIENT_ID,
    },
    title: {
      default: pageTitle,
      template: '%s',
    },
    description,
    keywords,

    authors: [{ name: "ConvertAllNow", url: siteUrl }],
    publisher: "ConvertAllNow",
    creator: "ConvertAllNow",
    robots: {
      index: (indexedLocales as readonly string[]).includes(locale),
      follow: true,
      nocache: false,
      "max-image-preview": "large",
      "max-video-preview": "-1",
    },

    alternates: {
      canonical: getCanonicalUrl(locale),
      languages: getAlternateLanguages(),
    },

    openGraph: {
      title: pageTitle,
      description,
      type: "website",
      url: getCanonicalUrl(locale),
      siteName: "ConvertAllNow",
      locale: getOgLocale(locale),
      alternateLocale: getAlternateOgLocales(locale),
      images: [
        {
          url: "/images/home-og.png",
          width: 1200,
          height: 630,
          alt: t('ogImageAlt'),
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description,
      images: ["/images/home-og.png"],
      creator: "@convertallnow",
      site: "@convertallnow",
    },
    category: "Technology",
    applicationName: "ConvertAllNow",
  };
};

const inter = Inter({ subsets: ["latin", "cyrillic"], display: "swap", variable: "--font-inter" });
const cairo = Cairo({ subsets: ["arabic", "latin"], display: "swap", variable: "--font-arabic" });

export default async function RootLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: Promise<{locale: string}>;
}) {
  const {locale} = await params;
  
  if (!routing.locales.includes(locale as any)) {
    notFound();
  }

  const [messages, t] = await Promise.all([
    getMessages(),
    getTranslations({ locale, namespace: 'Layout' }),
  ]);
  const SERVER_ONLY_NAMESPACES = new Set([
    'Layout',
    'ToolPages',
    'ArchiveGuidance',
    'CategoryHubs',
    'LegalPages',
    'About',
    'SitemapPage',
  ]);
  const clientMessages = Object.fromEntries(
    Object.entries(messages).filter(([key]) => !SERVER_ONLY_NAMESPACES.has(key))
  );
  const dir = getDirection(locale);
  const isRtl = isRtlLocale(locale);

  return (
  <html
    lang={locale}
    dir={dir}
    className={`${inter.variable} ${cairo.variable} ${isRtl ? cairo.className : inter.className}`}
    suppressHydrationWarning
  >
  <head>
    <link rel="manifest" href="/manifest.webmanifest" />
    {/* Ownership remains verifiable through metadata and ads.txt. Delivery is consent-gated. */}
  </head>
  <body className="overflow-x-hidden min-h-screen flex flex-col" suppressHydrationWarning>
        <Script id="register-sw" strategy="afterInteractive">
          {`
            if ('serviceWorker' in navigator) {
              window.addEventListener('load', function() {
                navigator.serviceWorker.register('/sw.js').then(function(registration) {
                  console.log('ServiceWorker registration successful with scope: ', registration.scope);
                }, function(err) {
                  console.log('ServiceWorker registration failed: ', err);
                });
              });
            }
          `}
        </Script>
        <OrganizationSchema locale={locale} />
        <ThemeProviderWrapper>
          <NextIntlClientProvider messages={clientMessages}>
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:start-2 focus:z-[100] focus:px-4 focus:py-2 focus:bg-indigo-600 focus:text-white focus:rounded-lg focus:shadow-lg focus:outline-none"
            >
              {t('skipToContent')}
            </a>
            <NextTopLoader
              color="#4f46e5"
              initialPosition={0.08}
              crawlSpeed={200}
              height={3}
              crawl={true}
              showSpinner={false}
              easing="ease"
              speed={200}
              shadow="0 0 10px #4f46e5,0 0 5px #4f46e5"
            />
            <Navbar />
            <main id="main-content" tabIndex={-1} className="outline-none flex-1 flex flex-col">
              {children}
            </main>
            <Footer />
            <ToastProvider />
            <CookieConsent />
            <AdvertisingScript />
            <AnalyticsScript />
          </NextIntlClientProvider>
        </ThemeProviderWrapper>
      </body>
    </html>
  );
}
