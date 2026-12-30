/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      {
        source: '/experience',
        destination: '/',
        permanent: true,
      },
      {
        source: '/experience/index.html',
        destination: '/',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;

