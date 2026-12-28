import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Sample images are generated at 1000x1250; serve optimised WebP.
    formats: ["image/webp"],
    deviceSizes: [360, 420, 640, 768, 1024, 1280],
  },
  experimental: {
    typedRoutes: false,
  },
};

export default nextConfig;
