import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Remove output: "standalone" for Vercel deployment
  // Vercel handles optimization automatically
  typescript: {
    // Set to false during development, true for production
    ignoreBuildErrors: false,
  },
  reactStrictMode: true,
  eslint: {
    ignoreDuringBuilds: false,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
};

export default nextConfig;
