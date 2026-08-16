import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Anchor Turbopack's filesystem root to this project: without it, a stray
  // package-lock.json in a parent directory can be picked as the root.
  turbopack: {
    root: process.cwd(),
  },
};

export default nextConfig;
