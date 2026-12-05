import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export lets the design preview be hosted anywhere during review.
  output: process.env.STATIC_EXPORT === "1" ? "export" : undefined,
  images: { unoptimized: true },
};

export default nextConfig;
