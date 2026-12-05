import type { NextConfig } from "next";

/** Set when building for GitHub Pages (served from /<repo>). */
const basePath = process.env.PAGES_BASE_PATH || "";

const nextConfig: NextConfig = {
  // Static export lets the site be hosted on any static host (GitHub Pages, previews).
  output: process.env.STATIC_EXPORT === "1" ? "export" : undefined,
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  images: { unoptimized: true },
};

export default nextConfig;
