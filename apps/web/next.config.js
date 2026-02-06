/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ['@repo/shared-types'],
  experimental: {
    typedRoutes: true,
  },
};

module.exports = nextConfig;
