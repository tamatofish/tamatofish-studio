/** @type {import('next').NextConfig} */
const nextConfig = {
  outputFileTracingIncludes: {
    "**/*": [
      "./node_modules/pg-cloudflare/dist/**",
      "./node_modules/pg-cloudflare/esm/**",
    ],
  },

  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '*.supabase.co',
        pathname: '/storage/v1/object/public/**',
      },
    ],
  },

  async rewrites() {
    return [
      // 单文件页面：/jinyuan 直接对应 public/jinyuan/index.html
      { source: '/jinyuan', destination: '/jinyuan/index.html' },
      { source: '/jinyuan/', destination: '/jinyuan/index.html' },
    ];
  },

  async headers() {
    return [
      {
        source: '/poem/:path*',
        headers: [
          { key: 'Content-Type', value: 'text/html; charset=utf-8' },
        ],
      },
      {
        source: '/jinyuan/:path*',
        headers: [
          { key: 'Content-Type', value: 'text/html; charset=utf-8' },
        ],
      },
      {
        source: '/:path*.html',
        headers: [
          { key: 'Content-Type', value: 'text/html; charset=utf-8' },
        ],
      },
    ];
  },
};

module.exports = nextConfig;