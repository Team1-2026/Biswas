import type { NextConfig } from "next";

const backendUrl = process.env.BACKEND_API_URL
  ? process.env.BACKEND_API_URL.replace(/\/api\/?$/, '')
  : (process.env.NODE_ENV === 'production' ? 'https://api.biswaseducation.com' : 'http://127.0.0.1:8000');

const nextConfig: NextConfig = {
  devIndicators: false,
  async headers() {
    return [
      {
        source: '/images/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ];
  },
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: `${backendUrl}/api/:path*`,
      },
      {
        source: '/storage/:path*',
        destination: `${backendUrl}/storage/:path*`,
      },
    ];
  },
};

export default nextConfig;

