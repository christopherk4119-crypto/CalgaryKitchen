import type { NextConfig } from "next";
import { legacyRedirects } from "./lib/routes";
import { site } from "./lib/site";

const apexHost = new URL(site.domain).host;

const nextConfig: NextConfig = {
  trailingSlash: false,
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [70, 75],
  },
  async redirects() {
    return [
      // www → bare domain (canonical host). Vercel's domain setting should do this too; this is the backstop.
      {
        source: "/:path*",
        has: [{ type: "host", value: `www.${apexHost}` }],
        destination: `${site.domain}/:path*`,
        statusCode: 301,
      },
      // Old URLs from the first demo build
      ...legacyRedirects.map(([source, destination]) => ({ source, destination, statusCode: 301 as const })),
    ];
  },
};

export default nextConfig;
