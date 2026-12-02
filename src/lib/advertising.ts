// Ad delivery is opt-in. Ownership verification remains in metadata and ads.txt.
// Enable only after the account's consent configuration and page review are complete.
import { stripLocalePrefix } from '@/i18n/routing';
import { NOINDEX_TOOLS } from '@/lib/constants';

export const ADS_ENABLED = process.env.NEXT_PUBLIC_ADS_ENABLED === 'true';
export const ADS_CLIENT_ID = process.env.NEXT_PUBLIC_GOOGLE_ADS_CLIENT_ID || 'ca-pub-1504999187644497';
export const CMP_SCRIPT_URL = process.env.NEXT_PUBLIC_CMP_SCRIPT_URL || '';
export const COOKIE_CONSENT_KEY = 'cookie_consent';
export const COOKIE_CONSENT_EVENT = 'convertallnow:cookie-consent';
export const COOKIE_CONSENT_OPEN_EVENT = 'convertallnow:open-cookie-consent';

const noindexSet = new Set(NOINDEX_TOOLS);

// Explicit inventory prevents ads appearing on contact, legal, noindex, downloader and error pages.
export const AD_PATHS = ['/', '/merge-pdf', '/image-compressor', '/image-to-pdf'];
export function canShowAds(pathname: string) {
  if (!ADS_ENABLED) return false;
  const canonicalPath = stripLocalePrefix(pathname);
  if (noindexSet.has(canonicalPath)) return false;
  return AD_PATHS.includes(canonicalPath);
}
