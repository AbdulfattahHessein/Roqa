import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // No sharp on the target host; images are already sized at build time.
    unoptimized: true,
  },

  // Keep the Prisma client out of the bundle: it is required at runtime from
  // node_modules, so the build never copies its engine into .next.
  serverExternalPackages: ["@prisma/client", ".prisma/client"],

  experimental: {
    typedRoutes: false,
  },
};

export default nextConfig;
