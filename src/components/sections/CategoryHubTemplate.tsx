import React from 'react';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/routing';
import { getCanonicalUrl } from '@/lib/seo';
import { getLocaleMetadata } from '@/i18n/routing';
import { pathToToolKey } from '@/lib/tool-i18n';
import FAQSchema from '@/components/seo/FAQSchema';
import WebPageSchema from '@/components/seo/WebPageSchema';
import BreadcrumbSchema from '@/components/seo/BreadcrumbSchema';
import VisualBreadcrumb from '@/components/ui/VisualBreadcrumb';
import {
  ArrowRightIcon,
  DocumentTextIcon,
  PhotoIcon,
  FilmIcon,
  ArchiveBoxIcon,
  SparklesIcon,
  ArrowsRightLeftIcon,
  FolderIcon,
  LockClosedIcon,
  ScissorsIcon,
  AdjustmentsHorizontalIcon,
  DocumentDuplicateIcon,
  MusicalNoteIcon,
  FolderPlusIcon,
  ShieldCheckIcon,
  BoltIcon,
  CheckCircleIcon,
  DevicePhoneMobileIcon,
  ShieldExclamationIcon,
} from '@heroicons/react/24/outline';

export type HubKey = 'pdf' | 'image' | 'video' | 'archive';
export type HubIconName =
  | 'document'
  | 'photo'
  | 'film'
  | 'archive'
  | 'sparkles'
  | 'arrows'
  | 'folder'
  | 'lock'
  | 'scissors'
  | 'adjustments'
  | 'duplicate'
  | 'music'
  | 'folderPlus';

export interface HubSectionConfig {
  id: string;
  titleKey: string;
  icon: HubIconName;
  gridClass: string;
  badgeStyle: 'accent' | 'neutral';
  ctaKey: string;
  items: { path: string; badgeKey?: string }[];
}

export interface CategoryHubTemplateProps {
  hubKey: HubKey;
  path: string;
  locale: string;
  theme: 'red' | 'blue' | 'purple' | 'orange';
  heroIcon: HubIconName;
  sections: HubSectionConfig[];
  toolPathsForSchema: string[];
  faqKeys: string[];
  hasWhySection?: boolean;
}

const ICONS: Record<HubIconName, React.ComponentType<React.SVGProps<SVGSVGElement>>> = {
  document: DocumentTextIcon,
  photo: PhotoIcon,
  film: FilmIcon,
  archive: ArchiveBoxIcon,
  sparkles: SparklesIcon,
  arrows: ArrowsRightLeftIcon,
  folder: FolderIcon,
  lock: LockClosedIcon,
  scissors: ScissorsIcon,
  adjustments: AdjustmentsHorizontalIcon,
  duplicate: DocumentDuplicateIcon,
  music: MusicalNoteIcon,
  folderPlus: FolderPlusIcon,
};

const THEMES = {
  red: {
    pageBg: 'from-red-50/40 via-white to-gray-50',
    heroBadge: 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400',
    sectionIcon: 'text-red-500',
    cardHover: 'hover:border-red-500/50 dark:hover:border-red-500/50 hover:shadow-lg hover:shadow-red-500/5 dark:hover:shadow-red-500/10',
    titleHover: 'group-hover:text-red-600 dark:group-hover:text-red-400',
    badgeAccent: 'bg-red-100 dark:bg-red-900/40 text-red-700 dark:text-red-300',
    ctaText: 'text-red-600 dark:text-red-400',
    privacyIconBox: 'bg-red-500/20 border-red-500/30',
    privacyIcon: 'text-red-400',
    privacyLink: 'text-red-400 hover:underline',
    privacyCode: 'text-red-300 bg-red-950/60 px-1.5 py-0.5 rounded',
  },
  blue: {
    pageBg: 'from-indigo-50/40 via-white to-gray-50',
    heroBadge: 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400',
    sectionIcon: 'text-blue-500',
    cardHover: 'hover:border-blue-500/50 dark:hover:border-blue-500/50 hover:shadow-lg hover:shadow-blue-500/5 dark:hover:shadow-blue-500/10',
    titleHover: 'group-hover:text-blue-600 dark:group-hover:text-blue-400',
    badgeAccent: 'bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300',
    ctaText: 'text-blue-600 dark:text-blue-400',
    privacyIconBox: 'bg-blue-500/20 border-blue-500/30',
    privacyIcon: 'text-blue-400',
    privacyLink: 'text-blue-400 hover:underline',
    privacyCode: 'text-blue-300 bg-blue-950/60 px-1.5 py-0.5 rounded',
  },
  purple: {
    pageBg: 'from-blue-50/40 via-white to-gray-50',
    heroBadge: 'bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400',
    sectionIcon: 'text-purple-500',
    cardHover: 'hover:border-purple-500/50 dark:hover:border-purple-500/50 hover:shadow-lg hover:shadow-purple-500/5 dark:hover:shadow-purple-500/10',
    titleHover: 'group-hover:text-purple-600 dark:group-hover:text-purple-400',
    badgeAccent: 'bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-300',
    ctaText: 'text-purple-600 dark:text-purple-400',
    privacyIconBox: 'bg-purple-500/20 border-purple-500/30',
    privacyIcon: 'text-purple-400',
    privacyLink: 'text-purple-400 hover:underline',
    privacyCode: 'text-purple-300 bg-purple-950/60 px-1.5 py-0.5 rounded',
  },
  orange: {
    pageBg: 'from-amber-50/40 via-white to-gray-50',
    heroBadge: 'bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400',
    sectionIcon: 'text-orange-500',
    cardHover: 'hover:border-orange-500/50 dark:hover:border-orange-500/50 hover:shadow-lg hover:shadow-orange-500/5 dark:hover:shadow-orange-500/10',
    titleHover: 'group-hover:text-orange-600 dark:group-hover:text-orange-400',
    badgeAccent: 'bg-orange-100 dark:bg-orange-900/40 text-orange-700 dark:text-orange-300',
    ctaText: 'text-orange-600 dark:text-orange-400',
    privacyIconBox: 'bg-orange-500/20 border-orange-500/30',
    privacyIcon: 'text-orange-400',
    privacyLink: 'text-orange-400 hover:underline',
    privacyCode: 'text-orange-300 bg-orange-950/60 px-1.5 py-0.5 rounded',
  },
};

export default async function CategoryHubTemplate({
  hubKey,
  path,
  locale,
  theme,
  heroIcon,
  sections,
  toolPathsForSchema,
  faqKeys,
  hasWhySection = true,
}: CategoryHubTemplateProps) {
  const [hubT, sharedT, catalogT, breadcrumbT] = await Promise.all([
    getTranslations({ locale, namespace: `CategoryHubs.${hubKey}` }),
    getTranslations({ locale, namespace: 'CategoryHubs.shared' }),
    getTranslations({ locale, namespace: 'ToolsCatalog' }),
    getTranslations({ locale, namespace: 'Breadcrumb' }),
  ]);

  const colors = THEMES[theme];
  const HeroIcon = ICONS[heroIcon];
  const title = hubT('h1');
  const heading = hubT('heading');
  const subtitle = hubT('subtitle');

  const breadcrumbItems = [
    { name: breadcrumbT('home'), href: '/' },
    { name: hubT('breadcrumbLabel'), href: path },
  ];

  const faqs = faqKeys.map((key) => ({
    question: hubT(`faqs.${key}.q`),
    answer: hubT(`faqs.${key}.a`),
  }));

  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: title,
    description: subtitle,
    inLanguage: getLocaleMetadata(locale).intlTag,
    url: getCanonicalUrl(locale, path),
    hasPart: toolPathsForSchema.map((toolPath) => {
      const toolKey = pathToToolKey(toolPath);
      return {
        '@type': 'SoftwareApplication',
        name: catalogT(`${toolKey}.name`),
        url: getCanonicalUrl(locale, toolPath),
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'Web',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      };
    }),
  };

  const privacyRichTags = {
    mergeLink: (chunks: React.ReactNode) => (
      <Link href="/merge-pdf" className={colors.privacyLink}>
        {chunks}
      </Link>
    ),
    jpgLink: (chunks: React.ReactNode) => (
      <Link href="/pdf-to-jpg" className={colors.privacyLink}>
        {chunks}
      </Link>
    ),
    imgPdfLink: (chunks: React.ReactNode) => (
      <Link href="/image-to-pdf" className={colors.privacyLink}>
        {chunks}
      </Link>
    ),
    compressorLink: (chunks: React.ReactNode) => (
      <Link
        href={hubKey === 'video' ? '/video-compressor' : '/image-compressor'}
        className={colors.privacyLink}
      >
        {chunks}
      </Link>
    ),
    bgLink: (chunks: React.ReactNode) => (
      <Link href="/bg-remover" className={colors.privacyLink}>
        {chunks}
      </Link>
    ),
    trimmerLink: (chunks: React.ReactNode) => (
      <Link href="/video-trimmer" className={colors.privacyLink}>
        {chunks}
      </Link>
    ),
    createLink: (chunks: React.ReactNode) => (
      <Link href="/create-zip" className={colors.privacyLink}>
        {chunks}
      </Link>
    ),
    unzipLink: (chunks: React.ReactNode) => (
      <Link href="/unzip-zip" className={colors.privacyLink}>
        {chunks}
      </Link>
    ),
    code: (chunks: React.ReactNode) => (
      <code dir="ltr" className={colors.privacyCode}>
        {chunks}
      </code>
    ),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />
      <FAQSchema faqs={faqs} />
      <WebPageSchema
        title={hubT('metaTitle')}
        description={hubT('metaDescription')}
        path={path}
        locale={locale}
        breadcrumb={breadcrumbItems}
      />
      <BreadcrumbSchema locale={locale} items={breadcrumbItems} />

      <div className={`bg-gradient-to-b ${colors.pageBg} dark:from-gray-950 dark:via-gray-900 dark:to-gray-950 py-6 sm:py-10 px-4 sm:px-6 lg:px-8 text-start`}>
        <div className="max-w-7xl mx-auto space-y-8 sm:space-y-12">
          <VisualBreadcrumb items={breadcrumbItems} />

          {/* Hero Section */}
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <div className={`inline-flex items-center justify-center p-3.5 ${colors.heroBadge} rounded-2xl shadow-sm mb-2`}>
              <HeroIcon className="w-9 h-9" aria-hidden="true" />
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 dark:text-white tracking-tight">
              {title}
            </h1>
            <h2 className="text-xl sm:text-2xl font-semibold text-gray-700 dark:text-gray-300">
              {heading}
            </h2>
            <p className="text-base sm:text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
              {subtitle}
            </p>
          </div>

          {/* Tool Sections */}
          {sections.map((section) => {
            const SectionIcon = ICONS[section.icon];
            return (
              <section key={section.id} className="space-y-6" aria-labelledby={section.id}>
                <div className="flex items-center gap-2 border-b border-gray-200 dark:border-gray-800 pb-3">
                  <SectionIcon className={`w-6 h-6 ${colors.sectionIcon}`} aria-hidden="true" />
                  <h2 id={section.id} className="text-2xl font-bold text-gray-900 dark:text-white">
                    {hubT(`sections.${section.titleKey}`)}
                  </h2>
                </div>
                <div className={section.gridClass}>
                  {section.items.map((item) => {
                    const toolKey = pathToToolKey(item.path);
                    const toolName = catalogT(`${toolKey}.name`);
                    const toolDesc = catalogT(`${toolKey}.shortDesc`);
                    const badge = item.badgeKey ? sharedT(`badges.${item.badgeKey}`) : null;
                    return (
                      <Link
                        key={`${section.id}-${item.path}`}
                        href={item.path}
                        className={`group relative bg-white dark:bg-gray-800/80 p-6 rounded-2xl border border-gray-200 dark:border-gray-700/60 ${colors.cardHover} transition-all duration-300 flex flex-col justify-between`}
                      >
                        <div className="space-y-3">
                          <div className="flex items-center justify-between gap-2">
                            <h3 className={`font-bold text-lg sm:text-xl text-gray-900 dark:text-white ${colors.titleHover} transition-colors`}>
                              {toolName}
                            </h3>
                            {badge && (
                              <span
                                className={`text-[11px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-md ${
                                  section.badgeStyle === 'accent'
                                    ? colors.badgeAccent
                                    : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
                                }`}
                              >
                                {badge}
                              </span>
                            )}
                          </div>
                          <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                            {toolDesc}
                          </p>
                        </div>
                        <div className={`mt-6 flex items-center gap-2 text-sm font-semibold ${colors.ctaText} ltr:group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform`}>
                          <span>{sharedT(`cta.${section.ctaKey}`)}</span>
                          <ArrowRightIcon className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </section>
            );
          })}

          {/* Why Use Section */}
          {hasWhySection && (
            <section
              className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-200 dark:border-gray-800 p-8 sm:p-10 space-y-8"
              aria-labelledby={`why-${hubKey}`}
            >
              <div className="text-center max-w-2xl mx-auto space-y-2">
                <h2 id={`why-${hubKey}`} className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white">
                  {hubT('whyTitle')}
                </h2>
                <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base">
                  {hubT('whySubtitle')}
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="p-5 rounded-2xl bg-gray-50 dark:bg-gray-800/50 border border-gray-100 dark:border-gray-700/40 space-y-3">
                  <div className={`w-10 h-10 rounded-xl ${colors.heroBadge} flex items-center justify-center`}>
                    <ShieldCheckIcon className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <h3 className="font-bold text-gray-900 dark:text-white text-base">{hubT('pillars.p1.title')}</h3>
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{hubT('pillars.p1.desc')}</p>
                </div>
                <div className="p-5 rounded-2xl bg-gray-50 dark:bg-gray-800/50 border border-gray-100 dark:border-gray-700/40 space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 flex items-center justify-center">
                    <BoltIcon className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <h3 className="font-bold text-gray-900 dark:text-white text-base">{hubT('pillars.p2.title')}</h3>
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{hubT('pillars.p2.desc')}</p>
                </div>
                <div className="p-5 rounded-2xl bg-gray-50 dark:bg-gray-800/50 border border-gray-100 dark:border-gray-700/40 space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                    <CheckCircleIcon className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <h3 className="font-bold text-gray-900 dark:text-white text-base">{hubT('pillars.p3.title')}</h3>
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{hubT('pillars.p3.desc')}</p>
                </div>
                <div className="p-5 rounded-2xl bg-gray-50 dark:bg-gray-800/50 border border-gray-100 dark:border-gray-700/40 space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
                    <DevicePhoneMobileIcon className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <h3 className="font-bold text-gray-900 dark:text-white text-base">{hubT('pillars.p4.title')}</h3>
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{hubT('pillars.p4.desc')}</p>
                </div>
              </div>
            </section>
          )}

          {/* Privacy Breakdown */}
          <section
            className="bg-gradient-to-br from-gray-900 to-gray-800 text-white rounded-3xl p-8 sm:p-10 shadow-xl space-y-6"
            aria-labelledby={`privacy-${hubKey}`}
          >
            <div className="flex items-center gap-3">
              <div className={`p-3 border rounded-2xl ${colors.privacyIconBox}`}>
                <ShieldExclamationIcon className={`w-7 h-7 ${colors.privacyIcon}`} aria-hidden="true" />
              </div>
              <div>
                <h2 id={`privacy-${hubKey}`} className="text-2xl font-bold text-white">
                  {hubT('privacyTitle')}
                </h2>
                <p className="text-gray-300 text-sm">{hubT('privacySubtitle')}</p>
              </div>
            </div>
            <div className="prose prose-invert max-w-none text-gray-300 text-sm sm:text-base leading-relaxed space-y-4">
              <p>{hubT('privacyP1')}</p>
              <p>{hubT.rich('privacyP2', privacyRichTags)}</p>
              <p>{hubT('privacyP3')}</p>
            </div>
          </section>

          {/* FAQs */}
          <div className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-200 dark:border-gray-800 p-8 sm:p-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-8">
              {hubT('faqTitle')}
            </h2>
            <div className="space-y-6">
              {faqs.map((faq, index) => (
                <div key={index} className="border-b border-gray-100 dark:border-gray-800 pb-6 last:border-0 last:pb-0">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                    {faq.question}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
