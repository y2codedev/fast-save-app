'use client';

import { Clock } from 'lucide-react';
import { useTranslations } from 'next-intl';

const ComingSoonBanner = () => {
  const t = useTranslations('Common');

  return (
    <div className="w-full z-50 bg-indigo-600 text-white py-4 flex items-center justify-center">
      <Clock className="w-5 h-5 me-2" aria-hidden="true" />
      <span className="font-semibold text-sm">{t('comingSoon')}</span>
    </div>
  );
};

export default ComingSoonBanner;
