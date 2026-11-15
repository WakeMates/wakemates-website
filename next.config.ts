import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    // A restored Turbopack build cache once shipped an outdated globals.css to
    // Vercel. Builds are fast enough cold, so always compile from source.
    turbopackFileSystemCacheForBuild: false,
  },
};

export default nextConfig;
