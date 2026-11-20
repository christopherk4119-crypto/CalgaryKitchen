import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  trailingSlash: true,
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [70, 75],
    // Photos are stored locally in /public/images. If you switch to Unsplash URLs,
    // add: remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }]
  },
};

export default nextConfig;
