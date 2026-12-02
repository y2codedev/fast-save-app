"use client";

import { type FileRejection, useDropzone } from "react-dropzone";
import { FiUpload } from "react-icons/fi";
import { useCallback, useState } from "react";
import { useTranslations } from "next-intl";

interface FileUploaderProps {
  videoFile: File | null;
  handleFileChange: (file: File) => void;
  maxSize?: number;
  accept?: Record<string, string[]>;
  title?: string;
  subtitle?: string;
  dropText?: string;
  browseText?: string;
}

export function FileUploader({ 
  videoFile, 
  handleFileChange,
  maxSize = 100 * 1024 * 1024,
  accept = { 'video/*': [] },
  title = "Select Video File",
  subtitle = "MP4, WebM, AVI, MOV (Max 100MB)",
  dropText,
  browseText
}: FileUploaderProps) {
  const t = useTranslations('FileUploader');
  const finalDropText = dropText || t('dropText');
  const finalBrowseText = browseText || t('browseText');
  const [error, setError] = useState("");
  const onDrop = useCallback((acceptedFiles: File[], fileRejections: FileRejection[]) => {
    setError("");
    if (acceptedFiles && acceptedFiles.length > 0) {
      handleFileChange(acceptedFiles[0]); 
    } else if (fileRejections && fileRejections.length > 0) {
      const code = fileRejections[0].errors[0]?.code;
      setError(code === "file-too-large" ? `Choose a file no larger than ${maxSize / 1048576} MiB.` : code === "file-too-small" ? "The selected file is empty." : "Choose one file in a supported format.");
    }
  }, [handleFileChange, maxSize]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    multiple: false,
    accept: accept,
    minSize: 1,
    maxSize,
  });

  return (
    <div className="w-full">
      <label className="block sm:text-sm text-xs font-medium text-gray-700 dark:text-gray-300 mb-2">
        {title}
      </label>

      <div
        {...getRootProps()}
        className={`border-2 border-dashed rounded-xl p-6 sm:p-8 text-center transition-colors duration-200 cursor-pointer
          ${isDragActive ? "border-indigo-500 bg-indigo-50 dark:bg-indigo-900/10" : "border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700/50"}`}
      >
        <input {...getInputProps({ "aria-label": title })} />

        <div className="flex flex-col items-center justify-center space-y-3">
          <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gradient-to-br from-indigo-500 to-violet-500 shadow-lg inline-flex items-center whitespace-nowrap justify-center">
            <FiUpload className="text-xl sm:text-2xl text-white" />
          </div>

          <p className="text-sm text-gray-500 dark:text-gray-400">
            {videoFile ? (
              <span className="font-medium text-indigo-600 dark:text-indigo-400 truncate max-w-xs">
                {videoFile.name.length > 35 ? videoFile.name.slice(0, 35) + "..." : videoFile.name}
              </span>
            ) : (
              <>
                <span className="font-medium text-gray-700 dark:text-gray-300">{finalDropText}</span>{' '}
                <span className="text-indigo-600 dark:text-indigo-400 underline">{finalBrowseText}</span>
              </>
            )}
          </p>

          <p className="text-xs text-gray-400 dark:text-gray-500">
            {subtitle}
          </p>
        </div>
      </div>
      {error && <p role="alert" className="mt-2 text-sm text-red-600">{error}</p>}
    </div>
  );
}
