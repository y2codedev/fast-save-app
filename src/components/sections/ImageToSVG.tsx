'use client';

import { useRef, useState } from 'react';
import ImageTracer from 'imagetracerjs';
import { ErrorMessage, FileUploadArea, Loader } from '@/constants';
import { motion } from 'framer-motion';
import { FiDownload } from 'react-icons/fi';
import { useTranslations } from 'next-intl';

export default function ImageToSVG() {
  const t = useTranslations('ImageToSvg');
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [svg, setSvg] = useState<string | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [showCode, setShowCode] = useState<boolean>(false);

  const handleFile = (file: File) => {
    const supportedTypes = ['image/png', 'image/jpeg', 'image/webp'];
    const maxSize = 5 * 1024 * 1024;

    if (!supportedTypes.includes(file.type)) {
      setError(t('errors.invalidType'));
      return;
    }

    if (file.size > maxSize) {
      setError(t('errors.tooLarge'));
      return;
    }

    setLoading(true);
    setError(null);
    setSvg(null);
    setPreview(null);

    const reader = new FileReader();

    reader.onload = () => {
      try {
        const img = new Image();
        img.src = reader.result as string;

        img.onload = () => {
          const canvas = canvasRef.current!;
          canvas.width = img.width;
          canvas.height = img.height;

          const ctx = canvas.getContext('2d')!;
          ctx.drawImage(img, 0, 0);

          const imageData = ctx.getImageData(0, 0, img.width, img.height);
          const svgString = ImageTracer.imagedataToSVG(imageData, {
            numberofcolors: 8,
            strokewidth: 1,
            scale: 1,
          });

          setSvg(svgString);
          setPreview(img.src);
          setLoading(false);
        };

        img.onerror = () => {
          setError(t('errors.convertFailed'));
          setLoading(false);
        };
      } catch {
        setError(t('errors.convertFailed'));
        setLoading(false);
      }
    };

    reader.onerror = () => {
      setError(t('errors.readFailed'));
      setLoading(false);
    };

    reader.readAsDataURL(file);
  };

  const handleDownload = () => {
    if (!svg) return;

    const blob = new Blob([svg], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');

    a.href = url;
    a.download = 'converted-image.svg';
    a.click();

    URL.revokeObjectURL(url);
  };

  const handleCopyCode = () => {
    if (!svg) return;

    navigator.clipboard.writeText(svg);
    setShowCode(true);

    setTimeout(() => {
      setShowCode(false);
    }, 1500);
  };

  const resetWorkspace = () => {
    setSvg(null);
    setPreview(null);
  };

  return (
    <div className="mx-auto w-full space-y-6">
      {!svg && !loading && (
        <FileUploadArea onFileUpload={handleFile} loading={false} subtitle={t('uploadSubtitle')} />
      )}

      <canvas ref={canvasRef} className="hidden" />

      {loading && (
        <div className="relative bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700/50 p-12 flex flex-col items-center justify-center min-h-[300px]">
          <Loader />
          <p className="mt-6 font-medium text-gray-700 dark:text-gray-300 animate-pulse">
            {t('tracing')}
          </p>
        </div>
      )}

      {error && <ErrorMessage message={error} />}

      {svg && !loading && preview && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full relative rounded-2xl border border-white/40 dark:border-gray-700/50 bg-white/60 dark:bg-gray-800/60 backdrop-blur-md shadow-lg p-6 lg:p-8"
        >
          <div className="flex flex-col lg:flex-row gap-8 w-full mb-8">
            <div className="flex-1 bg-white dark:bg-gray-900 rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700 flex flex-col items-center p-6 shadow-inner">
              <span className="font-bold text-sm text-gray-400 mb-4 uppercase tracking-wider">
                {t('originalRaster')}
              </span>
              <div className="relative w-full h-64 inline-flex items-center justify-center bg-gray-50/50 dark:bg-gray-800/50 rounded-lg">
                <img src={preview} className="max-w-full max-h-full object-contain drop-shadow-md" alt={t('originalRasterAlt')} />
              </div>
            </div>

            <div className="flex-1 bg-white dark:bg-gray-900 rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700 flex flex-col items-center p-6 shadow-inner">
              <span className="font-bold text-sm text-indigo-500 mb-4 uppercase tracking-wider">
                {t('vectorSvg')}
              </span>
              <div className="relative w-full h-64 inline-flex items-center justify-center bg-gray-50/50 dark:bg-gray-800/50 rounded-lg overflow-hidden">
                <img
                  src={`data:image/svg+xml;utf8,${encodeURIComponent(svg)}`}
                  className="max-w-full max-h-full object-contain drop-shadow-md"
                  alt={t('vectorSvgAlt')}
                />
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row justify-center gap-4 max-w-3xl mx-auto">
            <button
              type="button"
              onClick={handleDownload}
              className="flex-1 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white font-semibold px-6 py-4 rounded-xl shadow-md transition-all hover:-translate-y-0.5 inline-flex items-center justify-center gap-2"
            >
              <FiDownload className="w-5 h-5" aria-hidden="true" />
              <span>{t('downloadSvg')}</span>
            </button>
            <button
              type="button"
              onClick={handleCopyCode}
              className="flex-1 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-800 dark:text-gray-200 border border-gray-300 dark:border-gray-600 font-semibold px-6 py-4 rounded-xl shadow-sm transition-all inline-flex items-center justify-center gap-2 hover:-translate-y-0.5"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
              <span>{showCode ? t('copiedCode') : t('copyCode')}</span>
            </button>
            <button
              type="button"
              onClick={resetWorkspace}
              className="flex-1 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 border border-transparent hover:border-red-200 dark:hover:border-red-800 font-semibold px-6 py-4 rounded-xl hover:bg-red-100 dark:hover:bg-red-900/40 transition-colors inline-flex items-center justify-center hover:-translate-y-0.5"
            >
              <span>{t('convertAnother')}</span>
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
}
