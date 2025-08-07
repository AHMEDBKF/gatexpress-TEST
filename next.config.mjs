/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  experimental: {
    serverActions: {
      bodySizeLimit: '2mb'
    }
  },
  // Hide error details in production
  poweredByHeader: false,
  // Custom error handling
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: '/api/:path*',
      },
    ]
  },
  // Environment-specific settings
  env: {
    HIDE_SQL_ERRORS: process.env.NODE_ENV === 'production' ? 'true' : 'false',
  }
}

export default nextConfig
