'use client';

import React, { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import {
  ShieldCheck,
  Zap,
  Sparkles,
  FileText,
  Image as ImageIcon,
  Film,
  Archive,
  ChevronDown,
  ArrowRight,
} from 'lucide-react';
import { pathToToolKey } from '@/lib/tool-i18n';

const PILLAR_DEFS = [
  { id: 'local', icon: ShieldCheck },
  { id: 'speed', icon: Zap },
  { id: 'free', icon: Sparkles },
] as const;

const SUITE_DEFS = [
  {
    id: 'pdf',
    icon: FileText,
    path: '/pdf-tools',
    popularPaths: ['/merge-pdf', '/pdf-to-docx', '/split-pdf', '/protect-pdf'],
    accent: 'text-red-600 dark:text-red-400',
  },
  {
    id: 'image',
    icon: ImageIcon,
    path: '/image-tools',
    popularPaths: ['/image-compressor', '/resize-image', '/bg-remover', '/image-to-pdf'],
    accent: 'text-indigo-600 dark:text-indigo-400',
  },
  {
    id: 'video',
    icon: Film,
    path: '/video-tools',
    popularPaths: ['/video-compressor', '/video-trimmer', '/video-to-gif', '/audio-trimmer'],
    accent: 'text-blue-600 dark:text-blue-400',
  },
  {
    id: 'archive',
    icon: Archive,
    path: '/archive-tools',
    popularPaths: ['/create-zip', '/unzip-zip', '/7z-to-zip', '/protect-zip'],
    accent: 'text-amber-600 dark:text-amber-400',
  },
] as const;

const FAQ_IDS = ['privacy', 'limits', 'mobile', 'speed'] as const;

export default function HomeSEOContent() {
  const t = useTranslations('HomeSEO');
  const catalogT = useTranslations('ToolsCatalog');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16">
      {/* 3 Core Pillars */}
      <div className="space-y-8">
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">
            {t('whyChooseTitle')}
          </h2>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 leading-relaxed">
            {t('whyChooseSubtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PILLAR_DEFS.map((benefit) => {
            const Icon = benefit.icon;
            return (
              <div
                key={benefit.id}
                className="bg-white dark:bg-gray-800/90 rounded-3xl p-6 sm:p-8 border border-gray-200/80 dark:border-gray-700/80 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between space-y-4 text-start"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
                      <Icon className="w-6 h-6" aria-hidden="true" />
                    </div>
                    <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300">
                      {t(`pillars.${benefit.id}.badge`)}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                    {t(`pillars.${benefit.id}.title`)}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                    {t(`pillars.${benefit.id}.description`)}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Category Showcase Grid */}
      <div className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-gray-200/80 dark:border-gray-800 pb-4 text-start">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">
              {t('suitesTitle')}
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              {t('suitesSubtitle')}
            </p>
          </div>
          <Link
            href="/sitemap"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 transition-colors"
          >
            <span>{t('viewAllTools')}</span>
            <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SUITE_DEFS.map((cat) => {
            const Icon = cat.icon;
            return (
              <div
                key={cat.id}
                className="bg-white dark:bg-gray-800/90 rounded-3xl p-6 border border-gray-200/80 dark:border-gray-700/80 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between text-start"
              >
                <div className="space-y-4">
                  <div className="w-10 h-10 rounded-xl bg-gray-100 dark:bg-gray-700 flex items-center justify-center">
                    <Icon className={`w-5 h-5 ${cat.accent}`} aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                      {t(`suites.${cat.id}.title`)}
                    </h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 leading-relaxed">
                      {t(`suites.${cat.id}.description`)}
                    </p>
                  </div>
                  <div className="space-y-1 pt-1">
                    <p className="text-[11px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      {t('popularLabel')}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {cat.popularPaths.map((toolPath) => (
                        <Link
                          key={toolPath}
                          href={toolPath}
                          className="text-[11px] px-2 py-0.5 rounded-md bg-gray-50 dark:bg-gray-700/50 text-gray-700 dark:text-gray-300 border border-gray-200/70 dark:border-gray-700 hover:border-indigo-400 transition-colors"
                        >
                          {catalogT(`${pathToToolKey(toolPath)}.name`)}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-5 mt-5 border-t border-gray-100 dark:border-gray-700/60">
                  <Link
                    href={cat.path}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 transition-colors"
                  >
                    <span>{t(`suites.${cat.id}.browseLabel`)}</span>
                    <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Frequently Asked Questions */}
      <div className="bg-white dark:bg-gray-800/90 rounded-3xl p-6 sm:p-10 border border-gray-200/80 dark:border-gray-700/80 shadow-xs space-y-6">
        <div className="text-center space-y-2 max-w-xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">
            {t('faqTitle')}
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
            {t('faqSubtitle')}
          </p>
        </div>

        <div className="space-y-3 max-w-3xl mx-auto">
          {FAQ_IDS.map((faqId, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={faqId}
                className="border border-gray-200/80 dark:border-gray-700/80 rounded-2xl overflow-hidden transition-colors"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between gap-4 p-4 sm:p-5 text-start font-semibold text-sm sm:text-base text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-700/40 transition-colors"
                >
                  <span>{t(`faqs.${faqId}.question`)}</span>
                  <ChevronDown
                    className={`w-4 h-4 flex-shrink-0 text-gray-400 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-indigo-600' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div className="p-4 sm:p-5 pt-0 text-xs sm:text-sm text-gray-600 dark:text-gray-300 leading-relaxed border-t border-gray-100 dark:border-gray-700/50 bg-gray-50/50 dark:bg-gray-900/30 text-start">
                    {t(`faqs.${faqId}.answer`)}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
