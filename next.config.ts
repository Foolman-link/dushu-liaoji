import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    // Large JSON DB + first prototype; keep build unblocked while deps settle
    ignoreBuildErrors: false,
  },
};

export default nextConfig;
