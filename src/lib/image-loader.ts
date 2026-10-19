"use client";

/**
 * Serves pre-generated AVIF sizes from /public instead of resizing on the server,
 * so Vercel does no image processing and uses no image-optimization quota.
 * Every /images/*.avif has -640 and -1080 siblings; the plain file is the 1920px version.
 */
export default function imageLoader({ src, width }: { src: string; width: number }) {
  if (!src.startsWith("/images/") || !src.endsWith(".avif")) return src;
  if (width <= 640) return src.replace(/\.avif$/, "-640.avif");
  if (width <= 1080) return src.replace(/\.avif$/, "-1080.avif");
  return src;
}
