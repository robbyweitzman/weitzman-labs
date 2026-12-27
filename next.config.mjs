/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: false,
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 60,
  },
  reactStrictMode: true,
  // Links to words shared from the Dictionary app. On an iPhone with the app they
  // open the word (public/.well-known/apple-app-site-association); anywhere else they
  // go to the App Store. Links people have already sent rely on this, so keep it.
  async redirects() {
    return [
      {
        source: '/dictionary/w/:word*',
        destination: 'https://apps.apple.com/app/id6796050413',
        permanent: false,
      },
    ]
  },
  // The file has no extension, and Apple wants it as JSON.
  async headers() {
    return [
      {
        source: '/.well-known/apple-app-site-association',
        headers: [{ key: 'Content-Type', value: 'application/json' }],
      },
    ]
  },
  productionBrowserSourceMaps: false,
  experimental: {
    webpackBuildWorker: true,
    optimizePackageImports: ['react-dom', 'react'],
  },
}

export default nextConfig
