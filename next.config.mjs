/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'skins.mcstats.com',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
