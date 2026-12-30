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
  // Pages that are made on request read the content files too
  outputFileTracingIncludes: { '/**/*': ['./src/content/**/*.json'] },
  // The website admin is a page of its own in public/admin
  rewrites: async () => [{ source: '/admin', destination: '/admin/index.html' }],
  headers: async () => [
    {
      source: '/admin/:path*',
      headers: [
        { key: 'X-Robots-Tag', value: 'noindex' },
        { key: 'X-Frame-Options', value: 'DENY' },
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'Referrer-Policy', value: 'same-origin' },
      ],
    },
  ],
};

export default nextConfig;
