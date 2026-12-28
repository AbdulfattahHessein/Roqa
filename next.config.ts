import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // A build directory of our own: the host's staging folder has a locked
  // .next that Next cannot delete, and this keeps the build away from it.
  distDir: ".nextbuild",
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
