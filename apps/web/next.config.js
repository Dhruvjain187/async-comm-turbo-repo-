/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    turbo: false,
  },

  transpilePackages: ["@repo/db"],
};

export default nextConfig;
