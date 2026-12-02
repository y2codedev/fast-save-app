'use client';

import React, { useState, useMemo } from 'react';
import { Link } from '@/i18n/routing';
import { useTranslations, useLocale } from 'next-intl';
import { Search, ArrowRight } from 'lucide-react';
import { pathToToolKey } from '@/lib/tool-i18n';
import { formatNumber } from '@/lib/formatters';

interface ToolMetadataItem {
  path: string;
  category: 'pdf' | 'image' | 'video' | 'archive' | 'developer';
  task: 'convert' | 'compress' | 'edit' | 'merge' | 'extract' | 'protect';
  isPopular?: boolean;
  isNew?: boolean;
}

const ALL_HUB_TOOLS: ToolMetadataItem[] = [
  { path: '/merge-pdf', category: 'pdf', task: 'merge', isPopular: true },
  { path: '/split-pdf', category: 'pdf', task: 'extract', isNew: true, isPopular: true },
  { path: '/pdf-to-jpg', category: 'pdf', task: 'convert', isPopular: true },
  { path: '/image-to-pdf', category: 'pdf', task: 'convert', isPopular: true },
  { path: '/pdf-to-docx', category: 'pdf', task: 'convert', isPopular: true },
  { path: '/word-to-pdf', category: 'pdf', task: 'convert', isNew: true, isPopular: true },
  { path: '/protect-pdf', category: 'pdf', task: 'protect', isPopular: true },
  { path: '/unlock-pdf', category: 'pdf', task: 'protect' },
  { path: '/md-converter', category: 'pdf', task: 'convert' },
  { path: '/pdf-to-html', category: 'pdf', task: 'convert', isNew: true },
  { path: '/word-to-html', category: 'pdf', task: 'convert', isNew: true },
  { path: '/image-compressor', category: 'image', task: 'compress', isPopular: true },
  { path: '/resize-image', category: 'image', task: 'edit', isPopular: true },
  { path: '/bg-remover', category: 'image', task: 'edit', isPopular: true },
  { path: '/image-editor', category: 'image', task: 'edit' },
  { path: '/photo', category: 'image', task: 'convert', isPopular: true },
  { path: '/video-compressor', category: 'video', task: 'compress', isPopular: true },
  { path: '/video-trimmer', category: 'video', task: 'edit' },
  { path: '/audio', category: 'video', task: 'extract', isPopular: true },
  { path: '/audio-trimmer', category: 'video', task: 'edit' },
  { path: '/video-to-gif', category: 'video', task: 'convert' },
  { path: '/data-formatter', category: 'developer', task: 'convert' },
  { path: '/create-zip', category: 'archive', task: 'compress', isPopular: true },
  { path: '/unzip-zip', category: 'archive', task: 'extract', isPopular: true },
  { path: '/merge-zip', category: 'archive', task: 'merge' },
  { path: '/split-zip', category: 'archive', task: 'extract' },
  { path: '/protect-zip', category: 'archive', task: 'protect' },
  { path: '/unlock-zip-file', category: 'archive', task: 'protect' },
  { path: '/view-zip', category: 'archive', task: 'edit' },
  { path: '/edit-zip', category: 'archive', task: 'edit' },
  { path: '/rar-to-zip', category: 'archive', task: 'convert' },
  { path: '/7z-to-zip', category: 'archive', task: 'convert' },
  { path: '/tar-to-zip', category: 'archive', task: 'convert' },
  { path: '/tar-gz-to-zip', category: 'archive', task: 'convert' },
  { path: '/zip-to-7z', category: 'archive', task: 'convert' },
  { path: '/zip-to-tar-gz', category: 'archive', task: 'convert' },
  { path: '/pdf-tools', category: 'pdf', task: 'convert' },
  { path: '/image-tools', category: 'image', task: 'edit' },
  { path: '/video-tools', category: 'video', task: 'convert' },
  { path: '/archive-tools', category: 'archive', task: 'compress' },
];

const TASKS = ['all', 'convert', 'compress', 'edit', 'merge', 'extract', 'protect'] as const;
const CATEGORIES = ['all', 'pdf', 'image', 'video', 'archive', 'developer'] as const;

export default function AllToolsHub() {
  const t = useTranslations('AllTools');
  const catalogT = useTranslations('ToolsCatalog');
  const locale = useLocale();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTask, setSelectedTask] = useState<string>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [filterSpecial, setFilterSpecial] = useState<'all' | 'popular' | 'new'>('all');

  const localizedTools = useMemo(() => {
    return ALL_HUB_TOOLS.map((tool) => {
      const key = pathToToolKey(tool.path);
      const name = catalogT(`${key}.name`);
      const desc = catalogT(`${key}.shortDesc`);
      const keywords = catalogT(`${key}.keywords`);
      const categoryLabel = t(`categories.${tool.category}`);
      const taskLabel = t(`tasks.${tool.task}`);
      return {
        ...tool,
        name,
        desc,
        categoryLabel,
        taskLabel,
        searchable: `${name} ${desc} ${keywords} ${categoryLabel} ${taskLabel} ${tool.path}`.toLocaleLowerCase(),
      };
    });
  }, [catalogT, t]);

  const filteredTools = useMemo(() => {
    const q = searchQuery.toLocaleLowerCase().trim();
    return localizedTools.filter((tool) => {
      if (q && !tool.searchable.includes(q)) return false;
      if (selectedTask !== 'all' && tool.task !== selectedTask) return false;
      if (selectedCategory !== 'all' && tool.category !== selectedCategory) return false;
      if (filterSpecial === 'popular' && !tool.isPopular) return false;
      if (filterSpecial === 'new' && !tool.isNew) return false;
      return true;
    });
  }, [localizedTools, searchQuery, selectedTask, selectedCategory, filterSpecial]);

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Search & Filter Controls */}
      <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-2xl p-5 sm:p-6 shadow-sm border border-gray-200/80 dark:border-gray-700/80 space-y-4">
        <div className="relative">
          <label htmlFor="all-tools-search" className="sr-only">
            {t('searchLabel')}
          </label>
          <Search
            className="pointer-events-none absolute start-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"
            aria-hidden="true"
          />
          <input
            id="all-tools-search"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t('searchPlaceholder')}
            className="w-full ps-12 pe-16 py-3 sm:py-3.5 rounded-2xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white placeholder-gray-400 text-base focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all shadow-inner"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="absolute end-4 top-1/2 -translate-y-1/2 text-xs font-semibold text-gray-500 hover:text-gray-700 dark:hover:text-gray-200 px-2 py-1 rounded-md"
            >
              {t('clear')}
            </button>
          )}
        </div>

        {/* Browse by Task Pills */}
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
              {t('browseByTask')}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setFilterSpecial(filterSpecial === 'popular' ? 'all' : 'popular')}
                aria-pressed={filterSpecial === 'popular'}
                className={`text-xs px-2.5 py-1 rounded-full font-semibold transition-colors ${
                  filterSpecial === 'popular'
                    ? 'bg-amber-500 text-white'
                    : 'bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 hover:bg-amber-100'
                }`}
              >
                ★ {t('popularTools')}
              </button>
              <button
                type="button"
                onClick={() => setFilterSpecial(filterSpecial === 'new' ? 'all' : 'new')}
                aria-pressed={filterSpecial === 'new'}
                className={`text-xs px-2.5 py-1 rounded-full font-semibold transition-colors ${
                  filterSpecial === 'new'
                    ? 'bg-emerald-500 text-white'
                    : 'bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100'
                }`}
              >
                ● {t('newTools')}
              </button>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {TASKS.map((task) => (
              <button
                key={task}
                type="button"
                onClick={() => setSelectedTask(task)}
                aria-pressed={selectedTask === task}
                className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                  selectedTask === task
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'bg-gray-100 dark:bg-gray-700/60 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                }`}
              >
                {t(`tasks.${task}`)}
              </button>
            ))}
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="space-y-2 pt-2 border-t border-gray-100 dark:border-gray-700/60">
          <span className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
            {t('filterByCategory')}
          </span>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                aria-pressed={selectedCategory === cat}
                className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                  selectedCategory === cat
                    ? 'bg-gray-900 dark:bg-white text-white dark:text-gray-900 shadow-sm'
                    : 'bg-gray-100 dark:bg-gray-700/60 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                }`}
              >
                {t(`categories.${cat}`)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-start">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white" aria-live="polite">
            {t('availableToolsHeading', {
              count: filteredTools.length,
              formattedCount: formatNumber(filteredTools.length, locale),
            })}
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
            {t('availableToolsSubtitle')}
          </p>
        </div>

        {/* Category hub shortcuts */}
        <div className="flex flex-wrap gap-2">
          <Link
            href="/pdf-tools"
            className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300 hover:underline inline-flex items-center gap-1"
          >
            <span>{t('hubLinks.pdf')}</span>
            <ArrowRight className="w-3 h-3 rtl:rotate-180" aria-hidden="true" />
          </Link>
          <Link
            href="/image-tools"
            className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-purple-50 dark:bg-purple-900/20 text-purple-700 dark:text-purple-300 hover:underline inline-flex items-center gap-1"
          >
            <span>{t('hubLinks.image')}</span>
            <ArrowRight className="w-3 h-3 rtl:rotate-180" aria-hidden="true" />
          </Link>
          <Link
            href="/video-tools"
            className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 hover:underline inline-flex items-center gap-1"
          >
            <span>{t('hubLinks.video')}</span>
            <ArrowRight className="w-3 h-3 rtl:rotate-180" aria-hidden="true" />
          </Link>
          <Link
            href="/archive-tools"
            className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-300 hover:underline inline-flex items-center gap-1"
          >
            <span>{t('hubLinks.archive')}</span>
            <ArrowRight className="w-3 h-3 rtl:rotate-180" aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* Tools Grid */}
      {filteredTools.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 text-start">
          {filteredTools.map((tool) => (
            <Link
              key={tool.path}
              href={tool.path}
              className="group relative bg-white dark:bg-gray-800/80 p-5 sm:p-6 rounded-2xl border border-gray-200 dark:border-gray-700/70 hover:border-indigo-500/50 dark:hover:border-indigo-500/50 hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-bold text-lg text-gray-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    {tool.name}
                  </h3>
                  <div className="flex items-center gap-1.5 flex-shrink-0">
                    {tool.isPopular && (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-900/40 text-amber-800 dark:text-amber-300">
                        {t('badges.popular')}
                      </span>
                    )}
                    {tool.isNew && (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-900/40 text-emerald-800 dark:text-emerald-300">
                        {t('badges.new')}
                      </span>
                    )}
                  </div>
                </div>

                <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">{tool.desc}</p>
              </div>

              <div className="mt-5 pt-4 border-t border-gray-100 dark:border-gray-700/50 flex items-center justify-between text-xs">
                <div className="flex items-center gap-1.5 text-gray-500 dark:text-gray-400 font-medium">
                  <span>{tool.categoryLabel}</span>
                  <span aria-hidden="true">•</span>
                  <span>{tool.taskLabel}</span>
                </div>
                <div className="flex items-center gap-1 font-semibold text-indigo-600 dark:text-indigo-400 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform">
                  <span>{t('openTool')}</span>
                  <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" aria-hidden="true" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-white dark:bg-gray-800 rounded-3xl border border-gray-200 dark:border-gray-700 p-8 space-y-4">
          <p className="text-lg font-semibold text-gray-700 dark:text-gray-300">
            {t('noMatchTitle', { query: searchQuery })}
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400 max-w-md mx-auto">
            {t('noMatchDescription')}
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSelectedTask('all');
              setSelectedCategory('all');
              setFilterSpecial('all');
            }}
            className="px-5 py-2.5 rounded-xl bg-indigo-600 text-white font-semibold text-sm hover:bg-indigo-700 transition-colors"
          >
            {t('resetAllFilters')}
          </button>
        </div>
      )}
    </div>
  );
}
