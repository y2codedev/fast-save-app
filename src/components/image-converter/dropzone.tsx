"use client";

import { FiUploadCloud } from "react-icons/fi";
import { LuFileSymlink } from "react-icons/lu";
import { MdClose } from "react-icons/md";
import { useDropzone } from "react-dropzone";
import { motion, AnimatePresence } from "framer-motion";
import fileToIcon from "@/utils/file-to-icon";
import { useState, useEffect, useRef } from "react";
import { useLocale, useTranslations } from 'next-intl';
import compressFileName from "@/utils/compress-file-name";
import { Skeleton } from "@/components/ui/skeleton";
import { MdDone } from "react-icons/md";
import { Badge } from "@/components/ui/badge";
import { BiError } from "react-icons/bi";
import { Button } from "@/components/ui/button"
import type { Action } from "@/constants/types";
import { Loader, Toast } from "@/constants";
import { formatFileSize } from "@/lib/formatters";

const extensions = {
  image: [
    "jpg",
    "jpeg",
    "png",
    "gif",
    "bmp",
    "webp",
    "ico",
    "tif",
    "tiff",
    "raw",
    "tga",
  ],
  video: [
    "mp4",
    "m4v",
    "mp4v",
    "3gp",
    "3g2",
    "avi",
    "mov",
    "wmv",
    "mkv",
    "flv",
    "ogv",
    "webm",
    "h264",
    "264",
    "hevc",
    "265",
  ],
  audio: ["mp3", "wav", "ogg", "aac", "wma", "flac", "m4a"],
};

export default function Dropzone() {
  const t = useTranslations('ImageConverter');
  const commonT = useTranslations('Common');
  const locale = useLocale();
  const units = {
    bytes: commonT('units.bytes'),
    kb: commonT('units.kb'),
    mb: commonT('units.mb'),
    gb: commonT('units.gb'),
  };
  // variables & hooks
  const [is_hover, setIsHover] = useState<boolean>(false);
  const [actions, setActions] = useState<Action[]>([]);
  const [is_ready, setIsReady] = useState<boolean>(false);
  const [files, setFiles] = useState<Array<any>>([]);
  const [is_loaded, setIsLoaded] = useState<boolean>(false);
  const [is_converting, setIsConverting] = useState<boolean>(false);
  const [is_done, setIsDone] = useState<boolean>(false);
  const resultUrls = useRef(new Set<string>());
  const ffmpegRef = useRef<any>(null);
  const [defaultValues, setDefaultValues] = useState<string>("video");
  const [selcted, setSelected] = useState<string>("...");
  const accepted_files = {
    "image/*": [
      ".jpg",
      ".jpeg",
      ".png",
      ".gif",
      ".bmp",
      ".webp",
      ".ico",
      ".tif",
      ".tiff",
      ".raw",
      ".tga",
    ],
    "audio/*": [],
    "video/*": [],
  };

  // functions
  const reset = () => {
    resultUrls.current.forEach(url => URL.revokeObjectURL(url));
    resultUrls.current.clear();
    setIsDone(false);
    setActions([]);
    setFiles([]);
    setIsReady(false);
    setIsConverting(false);
  };

  const { getRootProps, getInputProps } = useDropzone({
    onDrop: (acceptedFiles) => {
      handleUpload(acceptedFiles);
    },
    onDragEnter: () => handleHover(),
    onDragLeave: () => handleExitHover(),
    accept: accepted_files,
    onDropRejected: () => {
      handleExitHover();
      Toast("error", t('errors.uploadError'));
    },
    onError: () => {
      handleExitHover();
      Toast("error", t('errors.uploadError'));
    }
  });
  const download = (action: Action) => {
    const a = document.createElement("a");
    a.style.display = "none";
    a.href = action.url;
    a.download = action.output;

    document.body.appendChild(a);
    a.click();

    // Clean up after download
    document.body.removeChild(a);
  };
  const convert = async (): Promise<any> => {
    let tmp_actions = actions.map((elt) => ({
      ...elt,
      is_converting: true,
    }));
    setActions(tmp_actions);
    setIsConverting(true);

    const { default: convertFile } = await import("@/utils/convert");

    for (let action of tmp_actions) {
      try {
        const { url, output } = await convertFile(ffmpegRef.current, action);
        resultUrls.current.add(url);
        tmp_actions = tmp_actions.map((elt) =>
          elt === action
            ? {
              ...elt,
              is_converted: true,
              is_converting: false,
              url,
              output,
            }
            : elt
        );
        setActions(tmp_actions);
      } catch (err) {
        tmp_actions = tmp_actions.map((elt) =>
          elt === action
            ? {
              ...elt,
              is_converted: false,
              is_converting: false,
              is_error: true,
            }
            : elt
        );
        setActions(tmp_actions);
      }
    }
    setIsDone(true);
    setIsConverting(false);
  };
  const handleUpload = (data: Array<any>): void => {
    handleExitHover();
    setFiles(data);
    const tmp: Action[] = [];
    data.forEach((file: any) => {
      tmp.push({
        file_name: file.name,
        file_size: file.size,
        from: file.name.slice(((file.name.lastIndexOf(".") - 1) >>> 0) + 2),
        to: file.type.includes("image") ? extensions.image[0] : file.type.includes("video") ? extensions.video[0] : extensions.audio[0],
        file_type: file.type,
        file,
        is_converted: false,
        is_converting: false,
        is_error: false,
      });
    });
    setActions(tmp);
  };
  const handleHover = (): void => setIsHover(true);
  const handleExitHover = (): void => setIsHover(false);
  const updateAction = (file_name: String, to: String) => {
    setActions(
      actions.map((action): Action => {
        if (action.file_name === file_name) {
          console.log("FOUND");
          return {
            ...action,
            to,
          };
        }

        return action;
      })
    );
  };
  const checkIsReady = (): void => {
    let tmp_is_ready = true;
    actions.forEach((action: Action) => {
      if (!action.to) tmp_is_ready = false;
    });
    setIsReady(tmp_is_ready);
  };
  const deleteAction = (action: Action): void => {
    if (action.url) { URL.revokeObjectURL(action.url); resultUrls.current.delete(action.url); }
    setActions(actions.filter((elt) => elt !== action));
    setFiles(files.filter((elt) => elt.name !== action.file_name));
  };
  useEffect(() => {
    if (!actions.length) {
      setIsDone(false);
      setFiles([]);
      setIsReady(false);
      setIsConverting(false);
    } else checkIsReady();
  }, [actions]);
  useEffect(() => {
    let disposed = false;
    const urls = resultUrls.current;
    import("@/utils/load-ffmpeg").then(module => module.default()).then(engine => {
      if (disposed) { engine.terminate(); return; }
      ffmpegRef.current = engine;
      setIsLoaded(true);
    }).catch(() => { if (!disposed) Toast("error", t('errors.engineLoad')); });
    return () => {
      disposed = true;
      ffmpegRef.current?.terminate();
      urls.forEach(url => URL.revokeObjectURL(url));
    };
  }, []);

  // returns
  if (actions.length) {
    return (
      <div className="space-y-4">
        <AnimatePresence>
          {actions.map((action: Action, i: any) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3, delay: i * 0.1 }}
              className={`w-full relative rounded-2xl border border-white/40 dark:border-gray-700/50 bg-white/60 dark:bg-gray-800/60 backdrop-blur-md shadow-sm transition-all overflow-hidden ${
                action.is_converted 
                  ? "flex flex-col p-6 gap-6 hover:shadow-xl" 
                  : "py-4 space-y-2 lg:py-0 h-fit lg:h-24 px-4 lg:px-8 flex flex-wrap lg:flex-nowrap items-center justify-between hover:shadow-md"
              }`}
            >
              {action.is_converted ? (
                <div className="flex flex-col md:flex-row gap-6 w-full">
                  {/* Left Side: Large Preview */}
                  <div className="w-full md:w-1/2 bg-gray-100/50 dark:bg-gray-900/50 rounded-xl overflow-hidden relative aspect-video flex items-center justify-center border border-gray-200 dark:border-gray-700">
                    {action.url && action.to && extensions.image.includes(action.to.toString()) ? (
                      <img 
                        src={action.url} 
                        alt={t('convertedPreviewAlt')} 
                        className="object-contain w-full h-full p-2"
                      />
                    ) : (
                      <div className="text-6xl text-gray-400">
                        {fileToIcon(action.to ? action.to.toString() : action.file_type)}
                      </div>
                    )}
                    <div className="absolute top-3 end-3">
                      <Badge variant="default" className="bg-emerald-500 hover:bg-emerald-600 shadow-md flex gap-1.5 items-center px-3 py-1 text-sm font-medium border-0">
                        <MdDone className="w-4 h-4" /> {t('ready')}
                      </Badge>
                    </div>
                  </div>

                  {/* End Side: Details & Actions */}
                  <div className="w-full md:w-1/2 flex flex-col justify-center space-y-6 text-start">
                    <div>
                      <h3 dir="ltr" className="text-xl font-bold text-gray-900 dark:text-white truncate">
                        {compressFileName(action.output || action.file_name)}
                      </h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400 mt-1.5 flex items-center gap-2">
                        <span dir="ltr" className="bg-gray-100 dark:bg-gray-800 px-2 py-0.5 rounded text-xs font-semibold">{action.from?.toUpperCase()}</span>
                        <span className="rtl:rotate-180" aria-hidden="true">→</span>
                        <span dir="ltr" className="bg-indigo-100 text-indigo-700 dark:bg-indigo-900/50 dark:text-indigo-300 px-2 py-0.5 rounded text-xs font-semibold">{action.to?.toUpperCase()}</span>
                      </p>
                    </div>
                    
                    <div className="flex flex-col sm:flex-row gap-3 mt-auto">
                      <Button 
                        size="lg"
                        onClick={() => download(action)}
                        className="flex-1 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white rounded-xl shadow-md transition-all hover:-translate-y-0.5 hover:shadow-lg h-12"
                      >
                        {t('downloadFile')}
                      </Button>
                      <Button 
                        variant="outline" 
                        size="lg"
                        onClick={() => deleteAction(action)}
                        className="rounded-xl border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-900/20 dark:hover:text-red-400 flex-1 sm:flex-none h-12 transition-colors"
                      >
                        {t('remove')}
                      </Button>
                    </div>
                  </div>
                </div>
              ) : (
                <>
                  {!is_loaded && (
                    <Skeleton className="h-full w-full -ms-8 absolute rounded-2xl" />
                  )}
            <div className="flex gap-4 items-center">
              <span className="text-2xl text-orange-600 flex items-center justify-center">
                {action.file_type.includes("image") ? (
                  <img src={URL.createObjectURL(action.file)} alt={t('previewAlt')} className="h-10 w-10 object-cover rounded-md" />
                ) : (
                  fileToIcon(action.file_type)
                )}
              </span>
              <div className="flex items-center gap-1.5 max-w-sm">
                <span dir="ltr" className="text-md font-medium truncate">
                  {compressFileName(action.file_name)}
                </span>
                <span dir="ltr" className="text-muted-foreground text-sm shrink-0">
                  ({formatFileSize(action.file_size, locale, 2, units)})
                </span>
              </div>
            </div>

            {action.is_error ? (
              <Badge variant="destructive" className="flex gap-2">
                <span>{t('errorConverting')}</span>
                <BiError />
              </Badge>
            ) : action.is_converting ? (
              <Badge variant="default" className="flex gap-2">
                <span>{t('converting')}</span>
                <Loader />
              </Badge>
            ) : (
              <div className="text-muted-foreground text-md flex items-center gap-4">
                <span>{t('convertTo')}</span>
                <select
                  onChange={(e) => {
                    const value = e.target.value;
                    if (extensions.audio.includes(value)) {
                      setDefaultValues("audio");
                    } else if (extensions.video.includes(value)) {
                      setDefaultValues("video");
                    }
                    setSelected(value);
                    updateAction(action.file_name, value);
                  }}
                  value={action.to ? action.to.toString() : ""}
                  className="w-32 px-3 py-1 rounded-md border bg-white text-gray-900 border-gray-300 bg-background text-muted-foreground text-sm font-medium focus:outline-none "
                >
                  {/* <option value="" disabled className="rounded-md">
                    Select Format
                  </option> */}

                  {action.file_type.includes("image") &&
                    extensions.image.map((elt, i) => (
                      <option key={`img-${i}`} value={elt} className="rounded-md">
                        {elt}
                      </option>
                    ))}

                  {action.file_type.includes("video") &&
                    defaultValues === "video" &&
                    extensions.video.map((elt, i) => (
                      <option key={`vid-${i}`} value={elt} className="rounded-md">
                        {elt}
                      </option>
                    ))}

                  {action.file_type.includes("video") &&
                    defaultValues === "audio" &&
                    extensions.audio.map((elt, i) => (
                      <option key={`aud-from-vid-${i}`} value={elt} className="rounded-md">
                        {elt}
                      </option>
                    ))}

                  {action.file_type.includes("audio") &&
                    extensions.audio.map((elt, i) => (
                      <option key={`aud-${i}`} value={elt} className="rounded-md">
                        {elt}
                      </option>
                    ))}
                </select>

              </div>
            )}
              <span
                onClick={() => deleteAction(action)}
                className="cursor-pointer hover:bg-red-50 dark:hover:bg-red-900/20 text-gray-400 hover:text-red-500 rounded-full h-10 w-10 flex items-center justify-center text-2xl transition-colors"
              >
                <MdClose />
              </span>
            </>
            )}
          </motion.div>
        ))}
        </AnimatePresence>
        <div className="flex w-full justify-end mt-6">
          {is_done ? (
            <div className="space-y-4 w-fit">
              <Button
                size="lg"
                onClick={reset}
                variant="outline"
                className="rounded-xl "
              >
                {t('convertAnother')}
              </Button>
            </div>
          ) : (
            <Button
              size="lg"
              disabled={!is_ready || !is_loaded || is_converting}
              className="rounded-xl font-semibold relative py-4 text-md flex items-center min-w-44 justify-center"
              onClick={convert}
            >
              {is_converting ? (
                <Loader />
              ) : (
                <span className="px-3 cursor-pointer py-2 border border-transparent text-xs font-medium rounded-[8px] text-white bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed">{t('convertNow')}</span>
              )}
            </Button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div
      {...getRootProps()}
      className="relative group bg-white/40 dark:bg-gray-800/40 backdrop-blur-xl h-72 lg:h-80 xl:h-96 border-2 border-dashed hover:border-indigo-500 dark:hover:border-indigo-400 border-gray-300 dark:border-gray-600 rounded-3xl cursor-pointer transition-all duration-300 hover:scale-[1.01] active:scale-[0.98] flex items-center justify-center overflow-hidden shadow-sm hover:shadow-xl"
      style={{ maxHeight: '100vh' }}
    >
      {/* Subtle animated gradient background on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 via-transparent to-violet-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      <input
        {...getInputProps()}
        style={{ display: 'none' }}
      />
      <div className="space-y-4 text-foreground text-center">
        {is_hover ? (
          <>
            <div className="flex justify-center text-6xl">
              <LuFileSymlink />
            </div>
            <h3 className="font-medium text-2xl">{t('dropHoverTitle')}</h3>
          </>
        ) : (
          <>
            <div className="flex justify-center text-6xl text-gray-400">
              <FiUploadCloud />
            </div>
            <p className="mb-2 text-sm text-gray-500 dark:text-gray-400">
              <span className="font-semibold">{t('uploadTitleText')}</span> {t('uploadDragText')}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              {t('uploadSubtitle')}
            </p>
          </>
        )}
      </div>
    </div>
  );
}
