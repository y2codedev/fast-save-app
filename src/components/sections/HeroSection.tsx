'use client';

import TopText from '@/components/sections/TopText';
import { Link, usePathname } from '@/i18n/routing';
import {
  Archive,
  ArrowRight,
  Code,
  FileImage,
  FileText,
  Film,
  Image as ImageIcon,
  ImagePlus,
  Layers,
  Lock,
  Music,
  Scissors,
  Search,
  Shrink,
  Sparkles,
  Unlock,
  Zap,
} from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useMemo, useState } from 'react';
import { pathToToolKey } from '@/lib/tool-i18n';
import { MEGA_MENU_ITEMS, ZIP_MENU_ITEMS } from '@/constants/data';

type ToolCategory = 'all' | 'pdf' | 'image' | 'media' | 'archive' | 'developer';

const CATEGORY_IDS: ToolCategory[] = ['all', 'pdf', 'image', 'media', 'archive', 'developer'];

const FEATURED_TOOLS = [
  { href: '/image-compressor', icon: Zap, category: 'image' },
  { href: '/resize-image', icon: ImageIcon, category: 'image' },
  { href: '/bg-remover', icon: Sparkles, category: 'image' },
  { href: '/photo', icon: ImageIcon, category: 'image' },
  { href: '/image-editor', icon: Sparkles, category: 'image' },
  { href: '/image-to-pdf', icon: FileImage, category: 'pdf' },
  { href: '/merge-pdf', icon: Layers, category: 'pdf' },
  { href: '/split-pdf', icon: Scissors, category: 'pdf' },
  { href: '/pdf-to-jpg', icon: ImagePlus, category: 'pdf' },
  { href: '/pdf-to-docx', icon: FileText, category: 'pdf' },
  { href: '/word-to-pdf', icon: FileText, category: 'pdf' },
  { href: '/md-converter', icon: FileText, category: 'pdf' },
  { href: '/protect-pdf', icon: Lock, category: 'pdf' },
  { href: '/unlock-pdf', icon: Unlock, category: 'pdf' },
  { href: '/video-compressor', icon: Shrink, category: 'media' },
  { href: '/video-trimmer', icon: Scissors, category: 'media' },
  { href: '/video-to-gif', icon: Film, category: 'media' },
  { href: '/audio', icon: Music, category: 'media' },
  { href: '/audio-trimmer', icon: Scissors, category: 'media' },
  { href: '/archive-tools', icon: Archive, category: 'archive' },
  { href: '/data-formatter', icon: Code, category: 'developer' },
] as const;

const MENU_CATEGORIES: Record<string, ToolCategory> = {
  'Video & Audio': 'media',
  'Image Tools': 'image',
  'PDF Tools': 'pdf',
  'Dev Tools': 'developer',
};

// Search and category counts cover the same individual tools as the header.
// Keep the shorter featured selection for tool-page recommendations.
const HOMEPAGE_TOOLS = [
  ...MEGA_MENU_ITEMS.flatMap((group) =>
    group.items.map((tool) => ({
      href: tool.path,
      icon: tool.icon,
      category: MENU_CATEGORIES[group.category],
    }))
  ),
  ...ZIP_MENU_ITEMS.flatMap((group) =>
    group.items.map((tool) => ({
      href: tool.path,
      icon: tool.icon,
      category: 'archive' as const,
    }))
  ),
];

export default function HeroSection({ children }: { children?: React.ReactNode }) {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const t = useTranslations('Hero');
  const catalogT = useTranslations('ToolsCatalog');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<ToolCategory>('all');

  const localizedTools = useMemo(() => {
    return (isHome ? HOMEPAGE_TOOLS : FEATURED_TOOLS).map((tool) => {
      const key = pathToToolKey(tool.href);
      const title = catalogT(`${key}.name`);
      const description = catalogT(`${key}.shortDesc`);
      const keywords = catalogT(`${key}.keywords`);
      return {
        ...tool,
        title,
        description,
        searchable: `${title} ${description} ${keywords} ${tool.href.replace('/', '')}`.toLocaleLowerCase(),
      };
    });
  }, [catalogT, isHome]);

  const filteredTools = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase();
    return localizedTools.filter((tool) => {
      const matchesCategory = category === 'all' || tool.category === category;
      return matchesCategory && (!normalizedQuery || tool.searchable.includes(normalizedQuery));
    });
  }, [category, localizedTools, query]);

  const displayedTools = isHome ? filteredTools : localizedTools;

  return (
    <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-indigo-100/50 via-transparent to-transparent dark:from-indigo-900/20 -z-10 pointer-events-none" />
      <div className="relative py-6 md:py-10">
        <div className="mt-2 mb-3">
          <TopText />
        </div>
        {children && <div className="mx-auto max-w-4xl mt-6 relative z-20">{children}</div>}
      </div>

      <section className="relative w-full pb-10 pt-2" aria-labelledby="tool-grid-title">
        {isHome ? (
          <div className="mb-7 space-y-4">
            <div className="mx-auto max-w-3xl">
              <label htmlFor="tool-search" className="sr-only">
                {t('searchLabel')}
              </label>
              <div className="relative">
                <Search
                  className="pointer-events-none absolute start-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400"
                  aria-hidden="true"
                />
                <input
                  id="tool-search"
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder={t('searchPlaceholder')}
                  className="min-h-12 w-full rounded-2xl border border-gray-300 bg-white ps-12 pe-4 py-3 text-sm text-gray-900 shadow-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
                />
              </div>
            </div>
            <div className="flex flex-wrap justify-center gap-2" role="group" aria-label={t('categoryFilterLabel')}>
              {CATEGORY_IDS.map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setCategory(id)}
                  aria-pressed={category === id}
                  className={`min-h-11 rounded-full border px-4 py-2 text-sm font-semibold transition ${
                    category === id
                      ? 'border-indigo-600 bg-indigo-600 text-white shadow-sm'
                      : 'border-gray-200 bg-white text-gray-700 hover:border-indigo-400 hover:text-indigo-700 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-200'
                  }`}
                >
                  {t(`categories.${id}`)}
                </button>
              ))}
            </div>
            <p className="text-center text-sm text-gray-500 dark:text-gray-400" aria-live="polite">
              {t('toolsFound', { count: filteredTools.length })}
            </p>
          </div>
        ) : (
          <div className="text-center mb-6">
            <h2 id="tool-grid-title" className="text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-white mb-2">
              {t('exploreTitle')}
            </h2>
            <p className="text-base text-gray-500 dark:text-gray-400">{t('exploreSubtitle')}</p>
          </div>
        )}

        {isHome && (
          <h2 id="tool-grid-title" className="sr-only">
            {t('availableToolsHeading')}
          </h2>
        )}
        {displayedTools.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
            {displayedTools.map((tool) => (
              <Link
                key={tool.href}
                href={tool.href}
                className="group flex min-h-56 flex-col rounded-2xl border border-gray-200 bg-white/90 p-5 text-start shadow-sm transition hover:border-indigo-500/60 hover:shadow-md focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-indigo-500/20 dark:border-gray-800 dark:bg-gray-900/80"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-300">
                  <tool.icon className="h-6 w-6" strokeWidth={1.8} aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">{tool.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-gray-600 dark:text-gray-400">{tool.description}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 dark:text-indigo-400">
                  <span>{t('useTool')}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-gray-300 bg-white/70 px-6 py-10 text-center dark:border-gray-700 dark:bg-gray-900/60">
            <p className="font-semibold text-gray-900 dark:text-white">{t('noResults')}</p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setCategory('all');
              }}
              className="mt-3 min-h-11 rounded-xl px-4 text-sm font-semibold text-indigo-600 hover:bg-indigo-50 dark:text-indigo-400 dark:hover:bg-indigo-950/40"
            >
              {t('clearFilters')}
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
