import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'vinfastauto.com',
      },
      {
        protocol: 'https',
        hostname: 'vinuni.edu.vn',
      },
    ],
  },
};

export default nextConfig;
