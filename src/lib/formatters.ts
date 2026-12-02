import { getLocaleMetadata } from '@/i18n/routing';

export function formatNumber(
  value: number,
  locale: string,
  options?: Intl.NumberFormatOptions
): string {
  if (!Number.isFinite(value)) return '0';
  const { intlTag } = getLocaleMetadata(locale);
  try {
    return new Intl.NumberFormat(intlTag, options).format(value);
  } catch {
    return String(value);
  }
}

export function formatPercent(
  percentValue: number,
  locale: string,
  maximumFractionDigits = 0
): string {
  if (!Number.isFinite(percentValue)) return '0%';
  const { intlTag } = getLocaleMetadata(locale);
  try {
    return new Intl.NumberFormat(intlTag, {
      style: 'percent',
      minimumFractionDigits: 0,
      maximumFractionDigits,
    }).format(percentValue / 100);
  } catch {
    return `${percentValue}%`;
  }
}

export interface FileSizeUnits {
  bytes?: string;
  kb?: string;
  mb?: string;
  gb?: string;
}

const DEFAULT_UNITS: Required<FileSizeUnits> = {
  bytes: 'B',
  kb: 'KB',
  mb: 'MB',
  gb: 'GB',
};

export function formatFileSize(
  bytes: number,
  locale: string,
  decimals = 2,
  units: FileSizeUnits = DEFAULT_UNITS
): string {
  const safeBytes = Number.isFinite(bytes) && bytes > 0 ? bytes : 0;
  const resolvedUnits = { ...DEFAULT_UNITS, ...units };
  const unitKeys: Array<keyof Required<FileSizeUnits>> = ['bytes', 'kb', 'mb', 'gb'];

  if (safeBytes === 0) {
    return `${formatNumber(0, locale)} ${resolvedUnits.bytes}`;
  }

  const k = 1024;
  const idx = Math.min(
    Math.floor(Math.log(safeBytes) / Math.log(k)),
    unitKeys.length - 1
  );
  const scaled = safeBytes / Math.pow(k, idx);
  const formatted = formatNumber(scaled, locale, {
    minimumFractionDigits: idx === 0 ? 0 : 0,
    maximumFractionDigits: idx === 0 ? 0 : decimals,
  });

  return `${formatted} ${resolvedUnits[unitKeys[idx]]}`;
}

export function formatDate(
  dateInput: Date | number | string,
  locale: string,
  options: Intl.DateTimeFormatOptions = {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }
): string {
  const date = dateInput instanceof Date ? dateInput : new Date(dateInput);
  if (Number.isNaN(date.getTime())) return '';
  const { intlTag } = getLocaleMetadata(locale);
  try {
    return new Intl.DateTimeFormat(intlTag, options).format(date);
  } catch {
    return date.toISOString().slice(0, 10);
  }
}

export function formatDurationSeconds(totalSeconds: number, locale: string): string {
  const safe = Number.isFinite(totalSeconds) && totalSeconds > 0 ? totalSeconds : 0;
  const mins = Math.floor(safe / 60);
  const secs = Math.floor(safe % 60);
  const paddedSecs = formatNumber(secs, locale, { minimumIntegerDigits: 2 });
  return `${formatNumber(mins, locale)}:${paddedSecs}`;
}
