'use client';

import { useState, useCallback, useEffect } from 'react';
import { useDropzone } from 'react-dropzone';
import { motion, AnimatePresence } from 'framer-motion';
import { ImagePlus, UploadCloud, Download, AlertCircle, Loader2, RefreshCcw } from 'lucide-react';
import * as pdfjsLib from 'pdfjs-dist';
import { useLocale, useTranslations } from 'next-intl';
import PrivacyBadge from '@/components/ui/PrivacyBadge';
import { formatNumber, formatPercent } from '@/lib/formatters';

export default function PdfToJpg() {
  const t = useTranslations('PdfToJpg');
  const locale = useLocale();
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [images, setImages] = useState<{ url: string; index: number }[]>([]);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // pdfjs-dist v3 has standard worker resolution
    pdfjsLib.GlobalWorkerOptions.workerSrc = new URL("pdfjs-dist/build/pdf.worker.min.js", import.meta.url).toString();
  }, []);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const selectedFile = acceptedFiles[0];
    if (selectedFile) {
      if (selectedFile.type !== 'application/pdf') {
        setError(t('errors.invalidType'));
        return;
      }
      setFile(selectedFile);
      processPdf(selectedFile);
    }
  }, [t]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'application/pdf': ['.pdf'] },
    maxFiles: 1
  });

  const processPdf = async (pdfFile: File) => {
    setLoading(true);
    setError(null);
    setImages([]);
    setProgress(0);

    try {
      const arrayBuffer = await pdfFile.arrayBuffer();
      const pdf = await pdfjsLib.getDocument({ data: arrayBuffer, isEvalSupported: false }).promise;
      const numPages = pdf.numPages;
      const extractedImages: { url: string; index: number }[] = [];

      for (let i = 1; i <= numPages; i++) {
        const page = await pdf.getPage(i);
        const viewport = page.getViewport({ scale: 2.0 }); // High quality render
        const canvas = document.createElement('canvas');
        const context = canvas.getContext('2d');
        canvas.height = viewport.height;
        canvas.width = viewport.width;

        const renderContext = {
          canvasContext: context!,
          viewport: viewport
        };

        await page.render(renderContext).promise;
        const imgUrl = canvas.toDataURL('image/jpeg', 0.9);
        extractedImages.push({ url: imgUrl, index: i });
        setProgress(Math.round((i / numPages) * 100));
      }

      setImages(extractedImages);
    } catch (err) {
      console.error(err);
      setError(t('errors.processFailed'));
      setFile(null);
    } finally {
      setLoading(false);
    }
  };

  const downloadImage = (url: string, index: number) => {
    const a = document.createElement('a');
    a.href = url;
    a.download = `${file?.name.replace('.pdf', '')}_page_${index}.jpg`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const resetState = () => {
    setFile(null);
    setImages([]);
    setError(null);
    setProgress(0);
  };

  return (
    <div className="mx-auto w-full max-w-5xl space-y-5 px-4 sm:px-6 py-2">
      <div className="text-center mb-4">
        <div className="inline-flex items-center whitespace-nowrap justify-center w-12 h-12 rounded-full bg-cyan-100 dark:bg-cyan-900/30 mb-2">
            <ImagePlus className="w-6 h-6 text-cyan-600 dark:text-cyan-400" />
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white mb-2">
            {t('titleMain')} {t('titleHighlight')}
        </h1>
        <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-3">
            {t('subtitle')}
        </p>
        <PrivacyBadge text={t('privacyText')} />
      </div>

      {!file && !loading && (
        <div 
          {...getRootProps()} 
          className={`relative group cursor-pointer border-2 border-dashed rounded-2xl p-6 sm:p-8 text-center transition-all duration-300 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm ${isDragActive ? 'border-cyan-500 bg-cyan-50/50 dark:bg-cyan-900/20' : 'border-gray-300 dark:border-gray-700 hover:border-cyan-400 hover:bg-cyan-50/30 dark:hover:bg-cyan-900/10'}`}
        >
          <input {...getInputProps({ 'aria-label': t('uploadTitle') })} />
          <div className="flex flex-col items-center justify-center space-y-2 sm:space-y-3">
            <div className={`p-3 rounded-full transition-colors duration-300 ${isDragActive ? 'bg-cyan-100 dark:bg-cyan-900/50 text-cyan-600 dark:text-cyan-400' : 'bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400 group-hover:bg-cyan-50 dark:group-hover:bg-cyan-900/30 group-hover:text-cyan-500'}`}>
              <UploadCloud className="w-8 h-8" aria-hidden="true" />
            </div>
            <div>
              <p className="text-base sm:text-lg font-semibold text-gray-700 dark:text-gray-200">
                {isDragActive ? t('uploadDesc') : t('uploadTitle')}
              </p>
              <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-1">
                {t('singlePdfHint')}
              </p>
            </div>
          </div>
        </div>
      )}

      {error && (
        <div role="alert" className="bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 p-4 rounded-xl flex items-center gap-3 text-red-600 dark:text-red-400 text-start">
          <AlertCircle className="w-5 h-5 flex-shrink-0" aria-hidden="true" />
          <p className="font-medium text-sm">{error}</p>
        </div>
      )}

      {loading && (
        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl border border-gray-200 dark:border-gray-700 rounded-2xl p-12 flex flex-col items-center justify-center">
          <Loader2 className="w-12 h-12 text-cyan-500 animate-spin mb-6" aria-hidden="true" />
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{t('convertingBtn')}</h3>
          <p className="text-gray-500 dark:text-gray-400 mb-6">{t('feature1Desc')}</p>
          
          <div className="w-full max-w-md bg-gray-200 dark:bg-gray-700 rounded-full h-3 overflow-hidden">
            <div 
              className="bg-cyan-500 h-3 rounded-full transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p dir="ltr" className="text-sm font-semibold text-cyan-600 dark:text-cyan-400 mt-2">{formatPercent(progress, locale)}</p>
        </div>
      )}

      {images.length > 0 && !loading && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl p-4 sm:p-6 rounded-2xl border border-gray-200 dark:border-gray-700">
            <div className="text-start">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">{t('resultTitle')}</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {t('resultDesc')} ({t('pagesCount', { count: images.length, formattedCount: formatNumber(images.length, locale) })})
              </p>
            </div>
            <button 
              type="button"
              onClick={resetState}
              className="w-full sm:w-auto px-6 py-2.5 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-800 dark:text-white font-medium rounded-xl transition-colors inline-flex items-center justify-center gap-2 border border-gray-200 dark:border-gray-600"
            >
              <RefreshCcw className="w-4 h-4" aria-hidden="true" />
              <span>{t('convertAnother')}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence>
              {images.map((img) => (
                <motion.div 
                  key={img.index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-lg transition-shadow group flex flex-col"
                >
                  <div className="relative aspect-[3/4] w-full bg-gray-100 dark:bg-gray-900 inline-flex items-center justify-center p-4">
                    <img src={img.url} alt={t('pageLabel', { page: formatNumber(img.index, locale) })} className="max-w-full max-h-full object-contain drop-shadow-md" />
                    <div className="absolute top-2 start-2 bg-black/60 backdrop-blur-md text-white text-xs font-bold px-2.5 py-1 rounded-md">
                      {t('pageLabel', { page: formatNumber(img.index, locale) })}
                    </div>
                  </div>
                  <div className="p-4 mt-auto">
                    <button 
                      type="button"
                      onClick={() => downloadImage(img.url, img.index)}
                      className="w-full py-2.5 bg-cyan-50 hover:bg-cyan-100 dark:bg-cyan-900/20 dark:hover:bg-cyan-900/40 text-cyan-700 dark:text-cyan-400 font-semibold rounded-xl transition-colors inline-flex items-center justify-center gap-2"
                    >
                      <Download className="w-4 h-4" aria-hidden="true" />
                      <span>{t('downloadJpgBtn')}</span>
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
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
