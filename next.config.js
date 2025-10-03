/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',  // Enable static export
  images: {
    unoptimized: true,  // Disable image optimization for static export
  },
  // Experimental features to help with development issues
  experimental: {
    // Remove invalid option
  },
  // Compiler options
  compiler: {
    removeConsole: false,
  },
  // Webpack configuration to handle some module issues
  webpack: (config, { dev, isServer }) => {
    if (dev && !isServer) {
      // Help prevent some development overlay issues
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
        path: false,
      };
    }
    return config;
  },
  // Redirects for old blog posts
  async redirects() {
    return [
      // Old to new URL redirects
      {
        source: '/blog/wordpress-sites-into-reactjs-nextjs',
        destination: '/blog/transform-wordpress-to-react-nextjs',
        permanent: true,
      },
      {
        source: '/blog/figma-to-react-nextjs',
        destination: '/blog/convert-figma-designs-to-react-nextjs',
        permanent: true,
      },
      {
        source: '/blog/first-astro-app',
        destination: '/blog/beginners-guide-to-astro-framework',
        permanent: true,
      },
      {
        source: '/blog/Headless-CMS-Platforms',
        destination: '/blog/top-10-headless-cms-platforms-for-modern-web-development',
        permanent: true,
      },
      {
        source: '/blog/headless-cms-platforms',
        destination: '/blog/top-10-headless-cms-platforms-for-modern-web-development',
        permanent: true,
      },
      {
        source: '/blog/Macbook-ReactNative',
        destination: '/blog/budget-friendly-apple-products-for-react-native-developers',
        permanent: true,
      },
      {
        source: '/blog/macbook-reactnative',
        destination: '/blog/budget-friendly-apple-products-for-react-native-developers',
        permanent: true,
      },
    ];
  },
}

module.exports = nextConfig 