/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: '/en-novel-hub',
  assetPrefix: '/en-novel-hub/',
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
};

module.exports = nextConfig;
