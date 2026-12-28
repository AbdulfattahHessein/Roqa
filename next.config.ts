import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // No sharp on the target host; images are already sized at build time.
    unoptimized: true,
  },

  experimental: {
    typedRoutes: false,
  },
};

export default nextConfig;
