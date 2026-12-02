'use client';

import { useLocale, useTranslations } from 'next-intl';
import { formatFileSize, formatPercent } from '@/lib/formatters';

interface StatsDisplayProps {
  compressionRatio: number;
  originalSize?: number;
  compressedSize?: number;
}

const StatsDisplay = ({ compressionRatio, originalSize, compressedSize }: StatsDisplayProps) => {
  const t = useTranslations('StatsDisplay');
  const commonT = useTranslations('Common');
  const locale = useLocale();

  const units = {
    bytes: commonT('units.bytes'),
    kb: commonT('units.kb'),
    mb: commonT('units.mb'),
    gb: commonT('units.gb'),
  };

  const ratioFormatted = formatPercent(Math.abs(compressionRatio), locale);

  return (
    <div className="p-4 mb-8 text-center bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm rounded-xl border border-gray-200 dark:border-gray-700 max-w-2xl mx-auto shadow-sm">
      {compressionRatio >= 0 ? (
        <p className="text-indigo-800 dark:text-gray-300 font-semibold text-lg">
          {t.rich('reducedBy', {
            percent: ratioFormatted,
            highlight: (chunks) => <span className="text-indigo-600 font-bold">{chunks}</span>,
          })}
        </p>
      ) : (
        <p className="text-orange-800 dark:text-orange-300 font-semibold text-lg">
          {t.rich('increasedBy', {
            percent: ratioFormatted,
            highlight: (chunks) => <span className="text-orange-600 font-bold">{chunks}</span>,
          })}
        </p>
      )}

      {originalSize !== undefined && compressedSize !== undefined && (
        <div className="flex items-center justify-center gap-4 mt-3 text-sm font-medium">
          <span dir="ltr" className="bg-gray-100 dark:bg-gray-700 px-3 py-1.5 rounded-md text-gray-600 dark:text-gray-300">
            {formatFileSize(originalSize, locale, 2, units)}
          </span>
          <span className="text-gray-400 rtl:rotate-180" aria-hidden="true">
            →
          </span>
          <span dir="ltr" className="bg-green-100 dark:bg-green-900/30 px-3 py-1.5 rounded-md text-green-700 dark:text-green-400">
            {formatFileSize(compressedSize, locale, 2, units)}
          </span>
        </div>
      )}

      {compressionRatio > 70 ? (
        <p className="text-green-600 dark:text-green-400 text-sm mt-3 font-medium">{t('excellent')}</p>
      ) : compressionRatio > 40 ? (
        <p className="text-blue-600 dark:text-blue-400 text-sm mt-3 font-medium">{t('good')}</p>
      ) : compressionRatio >= 0 ? (
        <p className="text-yellow-600 dark:text-yellow-400 text-sm mt-3 font-medium">{t('moderate')}</p>
      ) : (
        <p className="text-orange-600 dark:text-orange-400 text-sm mt-3 font-medium">{t('increasedNote')}</p>
      )}
    </div>
  );
};

export default StatsDisplay;
