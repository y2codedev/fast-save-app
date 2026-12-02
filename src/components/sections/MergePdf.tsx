'use client';

import { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { PDFDocument } from 'pdf-lib';
import { motion, AnimatePresence } from 'framer-motion';
import { Layers, UploadCloud, X, ArrowUp, ArrowDown, Download, AlertCircle, FilePlus } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import PrivacyBadge from '@/components/ui/PrivacyBadge';
import { formatFileSize, formatNumber } from '@/lib/formatters';

export default function MergePdf() {
  const t = useTranslations('MergePdf');
  const commonT = useTranslations('Common');
  const locale = useLocale();
  const units = {
    bytes: commonT('units.bytes'),
    kb: commonT('units.kb'),
    mb: commonT('units.mb'),
    gb: commonT('units.gb'),
  };
  const [files, setFiles] = useState<File[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [mergedPdfUrl, setMergedPdfUrl] = useState<string | null>(null);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    setError(null);
    setFiles(prev => [...prev, ...acceptedFiles]);
    setMergedPdfUrl(null);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'application/pdf': ['.pdf'] }
  });

  const removeFile = (index: number) => {
    setFiles(files.filter((_, i) => i !== index));
    setMergedPdfUrl(null);
  };

  const moveUp = (index: number) => {
    if (index === 0) return;
    const newFiles = [...files];
    const temp = newFiles[index];
    newFiles[index] = newFiles[index - 1];
    newFiles[index - 1] = temp;
    setFiles(newFiles);
    setMergedPdfUrl(null);
  };

  const moveDown = (index: number) => {
    if (index === files.length - 1) return;
    const newFiles = [...files];
    const temp = newFiles[index];
    newFiles[index] = newFiles[index + 1];
    newFiles[index + 1] = temp;
    setFiles(newFiles);
    setMergedPdfUrl(null);
  };

  const mergePdfs = async () => {
    if (files.length < 2) {
      setError(t('errors.minTwoFiles'));
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const mergedPdf = await PDFDocument.create();

      for (const file of files) {
        const arrayBuffer = await file.arrayBuffer();
        const pdf = await PDFDocument.load(arrayBuffer);
        const copiedPages = await mergedPdf.copyPages(pdf, pdf.getPageIndices());
        copiedPages.forEach((page) => mergedPdf.addPage(page));
      }

      const mergedPdfFile = await mergedPdf.save();
      // Cast to any to satisfy TypeScript strict ArrayBufferView check
      const blob = new Blob([mergedPdfFile as any], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      setMergedPdfUrl(url);
    } catch (err) {
      console.error(err);
      setError(t('errors.mergeFailed'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto w-full max-w-4xl space-y-5 px-4 sm:px-6 py-2">
      <div className="text-center mb-4">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-rose-100 dark:bg-rose-900/30 mb-2">
            <Layers className="w-6 h-6 text-rose-600 dark:text-rose-400" aria-hidden="true" />
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white mb-2">
            {t('titleMain')}
        </h1>
        <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-3">
            {t('subtitle')}
        </p>
        <PrivacyBadge text={t('privacyText')} />
      </div>

      {/* Dropzone */}
      <div 
        {...getRootProps()} 
        className={`relative group cursor-pointer border-2 border-dashed rounded-2xl p-6 sm:p-8 text-center transition-all duration-300 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm ${isDragActive ? 'border-rose-500 bg-rose-50/50 dark:bg-rose-900/20' : 'border-gray-300 dark:border-gray-700 hover:border-rose-400 hover:bg-rose-50/30 dark:hover:bg-rose-900/10'}`}
      >
        <input {...getInputProps({ 'aria-label': t('uploadTitle') })} />
        <div className="flex flex-col items-center justify-center space-y-2 sm:space-y-3">
          <div className={`p-3 rounded-full transition-colors duration-300 ${isDragActive ? 'bg-rose-100 dark:bg-rose-900/50 text-rose-600 dark:text-rose-400' : 'bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400 group-hover:bg-rose-50 dark:group-hover:bg-rose-900/30 group-hover:text-rose-500'}`}>
            <UploadCloud className="w-8 h-8" aria-hidden="true" />
          </div>
          <div>
            <p className="text-base sm:text-lg font-semibold text-gray-700 dark:text-gray-200">
              {isDragActive ? t('uploadDesc') : t('uploadTitle')}
            </p>
            <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-1">
              {t('onlyPdfSupported')}
            </p>
          </div>
        </div>
      </div>

      {error && (
        <div role="alert" className="bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 p-4 rounded-xl flex items-center gap-3 text-red-600 dark:text-red-400 text-start">
          <AlertCircle className="w-5 h-5 flex-shrink-0" aria-hidden="true" />
          <p className="font-medium text-sm">{error}</p>
        </div>
      )}

      {files.length > 0 && (
        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 space-y-6">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">{t('selectedFilesCount', { count: formatNumber(files.length, locale) })}</h3>
            <span className="text-sm text-gray-500 dark:text-gray-400 hidden sm:block">{t('tip1')}</span>
          </div>
          
          <div className="space-y-3">
            <AnimatePresence>
              {files.map((file, index) => (
                <motion.div 
                  key={`${file.name}-${index}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="flex items-center justify-between p-3 sm:p-4 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 gap-3"
                >
                  <div className="flex items-center gap-4 overflow-hidden min-w-0">
                    <div className="hidden sm:flex flex-col gap-1">
                      <button type="button" aria-label={t('moveUp')} onClick={() => moveUp(index)} disabled={index === 0} className="p-1 rounded bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-30 disabled:cursor-not-allowed transition-colors">
                        <ArrowUp className="w-3 h-3 text-gray-600 dark:text-gray-400" aria-hidden="true" />
                      </button>
                      <button type="button" aria-label={t('moveDown')} onClick={() => moveDown(index)} disabled={index === files.length - 1} className="p-1 rounded bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-30 disabled:cursor-not-allowed transition-colors">
                        <ArrowDown className="w-3 h-3 text-gray-600 dark:text-gray-400" aria-hidden="true" />
                      </button>
                    </div>
                    <div className="inline-flex items-center justify-center w-10 h-10 bg-rose-100 dark:bg-rose-900/30 rounded-lg shrink-0">
                      <span className="font-bold text-rose-600 dark:text-rose-400">{formatNumber(index + 1, locale)}</span>
                    </div>
                    <div className="truncate text-start">
                      <p dir="ltr" className="font-medium text-gray-900 dark:text-white truncate">{file.name}</p>
                      <p dir="ltr" className="text-xs text-gray-500 dark:text-gray-400">{formatFileSize(file.size, locale, 2, units)}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2 shrink-0">
                    <div className="sm:hidden flex flex-col gap-1 me-2">
                      <button type="button" aria-label={t('moveUp')} onClick={() => moveUp(index)} disabled={index === 0} className="p-1 disabled:opacity-30"><ArrowUp className="w-4 h-4" aria-hidden="true" /></button>
                      <button type="button" aria-label={t('moveDown')} onClick={() => moveDown(index)} disabled={index === files.length - 1} className="p-1 disabled:opacity-30"><ArrowDown className="w-4 h-4" aria-hidden="true" /></button>
                    </div>
                    <button type="button" aria-label={t('removeFile')} onClick={() => removeFile(index)} className="p-2 bg-red-50 dark:bg-red-900/20 text-red-600 hover:bg-red-100 dark:hover:bg-red-900/40 rounded-lg transition-colors">
                      <X className="w-5 h-5" aria-hidden="true" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {!mergedPdfUrl ? (
            <button 
              onClick={mergePdfs}
              disabled={files.length < 2 || loading}
              className="w-full mt-4 inline-flex items-center whitespace-nowrap justify-center gap-2 py-4 px-6 bg-gradient-to-r from-rose-600 to-pink-600 hover:from-rose-700 hover:to-pink-700 text-white font-bold rounded-xl shadow-lg transition-all hover:-translate-y-0.5 disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:translate-y-0"
            >
              {loading ? (
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>{t('mergingBtn')}</span>
                </div>
              ) : (
                <>
                  <FilePlus className="w-5 h-5" />
                  <span>{t('mergeBtn')}</span>
                </>
              )}
            </button>
          ) : (
            <div className="w-full mt-4 flex flex-col sm:flex-row items-center gap-4">
              <a 
                href={mergedPdfUrl}
                download="merged_document.pdf"
                className="w-full sm:flex-1 inline-flex items-center whitespace-nowrap justify-center gap-2 py-4 px-6 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white font-bold rounded-xl shadow-lg transition-all hover:-translate-y-0.5"
              >
                <Download className="w-5 h-5" />
                <span>{t('downloadBtn')}</span>
              </a>
              <button 
                onClick={() => { setFiles([]); setMergedPdfUrl(null); }}
                className="w-full sm:flex-1 py-4 px-6 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-800 dark:text-gray-200 font-bold rounded-xl shadow-sm transition-colors border border-gray-200 dark:border-gray-700"
              >
                {t('mergeAnother')}
              </button>
            </div>
          )}
        </div>
      )}

      {/* How to Use Section */}
      <motion.div 
        className="mt-16 mb-8 text-start max-w-3xl mx-auto"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
      >
        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">{t('howToTitle')}</h3>
        <div className="space-y-4">
          <div className="flex items-start gap-4 p-4 rounded-xl bg-white/40 dark:bg-gray-800/40 border border-gray-200/50 dark:border-gray-700/50">
            <div className=" inline-flex items-center whitespace-nowrap justify-center w-8 h-8 rounded-full bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400 font-bold shrink-0">1</div>
            <div>
              <h4 className="font-semibold text-gray-900 dark:text-white">{t('step1Title')}</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">{t('step1Desc')}</p>
            </div>
          </div>
          <div className="flex items-start gap-4 p-4 rounded-xl bg-white/40 dark:bg-gray-800/40 border border-gray-200/50 dark:border-gray-700/50">
            <div className=" inline-flex items-center whitespace-nowrap justify-center w-8 h-8 rounded-full bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400 font-bold shrink-0">2</div>
            <div>
              <h4 className="font-semibold text-gray-900 dark:text-white">{t('step2Title')}</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">{t('step2Desc')}</p>
            </div>
          </div>
          <div className="flex items-start gap-4 p-4 rounded-xl bg-white/40 dark:bg-gray-800/40 border border-gray-200/50 dark:border-gray-700/50">
            <div className=" inline-flex items-center whitespace-nowrap justify-center w-8 h-8 rounded-full bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400 font-bold shrink-0">3</div>
            <div>
              <h4 className="font-semibold text-gray-900 dark:text-white">{t('step3Title')}</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">{t('step3Desc')}</p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
