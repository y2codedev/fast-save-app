"use client";

import { FFmpeg } from '@ffmpeg/ffmpeg';
export async function loadMediaEngine(ffmpeg: FFmpeg) {
  const asset = (name: string) => new URL('/wasm/media/' + name, window.location.origin).href;
  await ffmpeg.load({
    classWorkerURL: asset('worker.js'),
    coreURL: asset('ffmpeg-core.js'),
    wasmURL: asset('ffmpeg-core.wasm'),
  });
}

export default async function loadFfmpeg(): Promise<FFmpeg> {
  const ffmpeg = new FFmpeg();
  await loadMediaEngine(ffmpeg);
  return ffmpeg;
}
