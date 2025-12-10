import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  experimental: {
    useLightningcss: false, // ← זה השם הנכון בגרסאות החדשות
  },
};

export default nextConfig;
