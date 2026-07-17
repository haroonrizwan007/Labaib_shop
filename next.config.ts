import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  trailingSlash: true,
  devIndicators: false,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "labaib.com" },
    ],
  },
};

export default nextConfig;
