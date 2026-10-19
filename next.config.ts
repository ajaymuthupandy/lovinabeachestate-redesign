import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // Sources are already compressed AVIF at max 1920px; keep the variant set small
    // so Vercel creates and caches as few transformations as possible.
    formats: ["image/avif"],
    deviceSizes: [640, 1080, 1920],
    imageSizes: [160, 384],
    qualities: [75],
    minimumCacheTTL: 60 * 60 * 24 * 365,
  },
};

export default nextConfig;
