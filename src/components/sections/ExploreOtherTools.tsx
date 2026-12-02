'use client';

import React from 'react';
import { Link, usePathname } from '@/i18n/routing';
import { useTranslations } from 'next-intl';
import { ALL_TOOLS } from '@/lib/constants';
import { pathToToolKey } from '@/lib/tool-i18n';

export default function ExploreOtherTools() {
  const pathname = usePathname();
  const toolsToShow = ALL_TOOLS.filter((item) => item.path !== pathname);
  const t = useTranslations('Explore');
  const catalogT = useTranslations('ToolsCatalog');

  return (
    <div className="text-center mt-6 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6">
      <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-2xl border border-gray-200 dark:border-gray-700/50 p-5 md:p-6">
        <h3 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-2">
          {t('title')}
        </h3>
        <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mb-4 max-w-2xl mx-auto">
          {t('subtitle')}
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          {toolsToShow.map((tool) => {
            const key = pathToToolKey(tool.path);
            const label = catalogT.has(`${key}.name`)
              ? catalogT(`${key}.name`)
              : tool.name;
            return (
              <Link
                key={tool.path}
                href={tool.path}
                className="inline-flex items-center whitespace-nowrap gap-2 bg-white dark:bg-gray-700 hover:bg-indigo-50 dark:hover:bg-gray-600 text-gray-800 dark:text-white px-5 py-2.5 rounded-full text-sm font-medium transition-all shadow-sm border border-gray-200 dark:border-gray-600 hover:border-indigo-300 hover:-translate-y-1"
              >
                {label}
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
