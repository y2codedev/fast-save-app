// imports
"use client";


import { Action } from '@/constants/types';
import { FFmpeg } from '@ffmpeg/ffmpeg';
import { fetchFile } from '@ffmpeg/util';

function getFileExtension(file_name: string) {
  const regex = /(?:\.([^.]+))?$/; // Matches the last dot and everything after it
  const match = regex.exec(file_name);
  if (match && match[1]) {
    return match[1];
  }
  return ''; // No file extension found
}

function removeFileExtension(file_name: string) {
  const lastDotIndex = file_name.lastIndexOf('.');
  if (lastDotIndex !== -1) {
    return file_name.slice(0, lastDotIndex);
  }
  return file_name; // No file extension found
}

export default async function convert(
  ffmpeg: FFmpeg,
  action: Action,
): Promise<any> {
  const { file, to, file_name } = action;
  const input = `source.${getFileExtension(file_name) || "bin"}`;
  const target = `result.${to}`;
  const output = removeFileExtension(file_name) + '.' + to;
  // Use the browser's still-image codecs when no animation needs to be retained.
  if (['image/png', 'image/jpeg'].includes(action.file_type) && ['jpg', 'jpeg', 'png'].includes(String(to))) {
    const bitmap = await createImageBitmap(file);
    try {
      const canvas = document.createElement('canvas');
      canvas.width = bitmap.width;
      canvas.height = bitmap.height;
      const context = canvas.getContext('2d');
      if (!context) throw new Error('The browser could not allocate the output image.');
      const mime = to === 'png' ? 'image/png' : 'image/jpeg';
      if (mime === 'image/jpeg') {
        context.fillStyle = '#fff';
        context.fillRect(0, 0, canvas.width, canvas.height);
      }
      context.drawImage(bitmap, 0, 0);
      const blob = await new Promise<Blob>((resolve, reject) => canvas.toBlob(
        result => result ? resolve(result) : reject(new Error('Image encoding failed.')), mime, 0.92
      ));
      return { url: URL.createObjectURL(blob), output };
    } finally {
      bitmap.close();
    }
  }
  await ffmpeg.writeFile(input, await fetchFile(file));

  // FFMEG COMMANDS
  let ffmpeg_cmd: any = [];
  // 3gp video
  if (to === '3gp')
    ffmpeg_cmd = [
      '-i',
      input,
      '-r',
      '20',
      '-s',
      '352x288',
      '-vb',
      '400k',
      '-acodec',
      'aac',
      '-strict',
      'experimental',
      '-ac',
      '1',
      '-ar',
      '8000',
      '-ab',
      '24k',
      target,
    ];
  else if (action.file_type.startsWith('image/') && ['jpg', 'jpeg', 'png', 'bmp', 'tif', 'tiff', 'tga', 'ico'].includes(String(to))) {
    ffmpeg_cmd = ['-threads', '1', '-i', input, '-frames:v', '1', '-threads', '1', target];
  } else ffmpeg_cmd = ['-i', input, target];

  // execute cmd
  try {
    if (await ffmpeg.exec(ffmpeg_cmd) !== 0) throw new Error('Unsupported input or output encoding.');
    const data = await ffmpeg.readFile(target);
    if (typeof data === 'string' || !data.byteLength) throw new Error('No converted file was produced.');
    const mimeTypes: Record<string, string> = {jpg:'image/jpeg',jpeg:'image/jpeg',png:'image/png',gif:'image/gif',webp:'image/webp',bmp:'image/bmp',tif:'image/tiff',tiff:'image/tiff',ico:'image/x-icon',mp4:'video/mp4',webm:'video/webm',mp3:'audio/mpeg',wav:'audio/wav'};
    const blob = new Blob([new Uint8Array(data)], {type: mimeTypes[String(to)] || 'application/octet-stream'});
    return {url: URL.createObjectURL(blob), output};
  } finally {
    await Promise.allSettled([ffmpeg.deleteFile(input), ffmpeg.deleteFile(target)]);
  }
}
