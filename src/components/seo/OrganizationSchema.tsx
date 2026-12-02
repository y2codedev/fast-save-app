import { getTranslations } from 'next-intl/server';
import { locales, LOCALE_CONFIG, defaultLocale } from '@/i18n/routing';
import { getCanonicalUrl, getSiteUrl } from '@/lib/seo';

interface OrganizationSchemaProps {
  locale?: string;
}

export default async function OrganizationSchema({
  locale = defaultLocale,
}: OrganizationSchemaProps) {
  const t = await getTranslations({ locale, namespace: 'Layout' });
  const siteUrl = getSiteUrl();
  const localizedHomeUrl = getCanonicalUrl(locale);
  const localizedContactUrl = getCanonicalUrl(locale, '/contact');

  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'ConvertAllNow',
    url: siteUrl,
    logo: `${siteUrl}/images/logo.png`,
    description: t('orgDescription'),
    sameAs: [],
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer support',
      url: localizedContactUrl,
      availableLanguage: locales.map((l) => LOCALE_CONFIG[l].englishName),
    },
    foundingDate: '2026',
    knowsAbout: t('orgKnowsAbout')
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean),
  };

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'ConvertAllNow',
    url: localizedHomeUrl,
    inLanguage: locale,
    description: t('websiteDescription'),
    publisher: {
      '@type': 'Organization',
      name: 'ConvertAllNow',
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
    </>
  );
}
