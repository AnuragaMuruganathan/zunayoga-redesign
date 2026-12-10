import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // Images are pre-sized and converted to WebP by scripts/optimize-images.mjs,
  // so they are served as-is and never use the Vercel Image Optimization quota.
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
