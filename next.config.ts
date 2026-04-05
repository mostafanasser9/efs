import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Image optimization for production
  images: {
    unoptimized: false,
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**.supabase.co",
      },
    ],
  },

  // Compression and minification (automatic in Next.js 16)
  compress: true,

  // Generate ETags for better caching
  generateEtags: true,

  // Reduce bundle size  
  poweredByHeader: false,

  // Vercel deployment config - disable source maps in production for security
  productionBrowserSourceMaps: false,

  // Enable React strict mode for development
  reactStrictMode: true,
};

export default nextConfig;
