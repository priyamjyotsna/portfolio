/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 's.wordpress.com' },
      { protocol: 'https', hostname: 'is1-ssl.mzstatic.com' },
    ],
  },
};

export default nextConfig;
