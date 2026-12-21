/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'www.thetimesofmsme.com',
      },
      {
        protocol: 'https',
        hostname: 'thetimesofmsme.com',
      },
    ],
  },
};

export default nextConfig;
