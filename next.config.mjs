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
  // Environment-specific settings
  env: {
    HIDE_SQL_ERRORS: process.env.NODE_ENV === 'production' ? 'true' : 'false',
    // Provide default values for build time
    NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://dummy.supabase.co',
    NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'dummy-key',
    SUPABASE_SERVICE_ROLE_KEY: process.env.SUPABASE_SERVICE_ROLE_KEY || 'dummy-service-key',
    JWT_SECRET: process.env.JWT_SECRET || 'dummy-jwt-secret-for-build'
  },
  // Custom error handling
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: '/api/:path*',
      },
    ]
  },
  async redirects() {
    return [
      // FR: driver → livreur
      { source: '/fr/driver', destination: '/fr/livreur', permanent: true },
      { source: '/fr/driver/:path*', destination: '/fr/livreur/:path*', permanent: true },
    ]
  },
}

export default nextConfig
