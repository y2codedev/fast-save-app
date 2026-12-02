'use client';

import React from 'react';
import { ChevronRightIcon, HomeIcon } from '@heroicons/react/24/outline';
import { Link } from '@/i18n/routing';
import { useTranslations } from 'next-intl';

interface BreadcrumbItem {
  name: string;
  href?: string;
}

interface VisualBreadcrumbProps {
  items: BreadcrumbItem[];
  className?: string;
}

export default function VisualBreadcrumb({ items, className = '' }: VisualBreadcrumbProps) {
  const t = useTranslations('Breadcrumb');
  const homeLabel = t('home');

  return (
    <nav
      aria-label={t('ariaLabel')}
      className={`w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 ${className}`}
    >
      <ol className="flex flex-wrap items-center gap-1 text-sm text-gray-500 dark:text-gray-400">
        <li className="flex items-center gap-1">
          <Link
            href="/"
            className="flex items-center gap-1 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
            aria-label={homeLabel}
          >
            <HomeIcon
              className="h-3.5 w-3.5 flex-shrink-0"
              width={14}
              height={14}
              style={{ width: '14px', height: '14px', minWidth: '14px', minHeight: '14px' }}
              aria-hidden="true"
            />
            <span className="hidden sm:inline">{homeLabel}</span>
          </Link>
        </li>
        {items.map((item, index) => {
          if ((item.name === 'Home' || item.name === homeLabel) && item.href === '/') {
            return null;
          }

          return (
            <li key={index} className="flex items-center gap-1">
              <ChevronRightIcon
                className="h-3.5 w-3.5 flex-shrink-0 text-gray-400 dark:text-gray-600 rtl:rotate-180"
                width={14}
                height={14}
                style={{ width: '14px', height: '14px', minWidth: '14px', minHeight: '14px' }}
                aria-hidden="true"
              />
              {item.href ? (
                <Link
                  href={item.href}
                  className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors truncate max-w-[160px] sm:max-w-none"
                >
                  {item.name}
                </Link>
              ) : (
                <span
                  className="text-gray-800 dark:text-gray-200 font-medium truncate max-w-[160px] sm:max-w-none"
                  aria-current="page"
                >
                  {item.name}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
