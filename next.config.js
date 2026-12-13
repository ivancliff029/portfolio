/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: [
      'banner2.cleanpng.com',
      'static.vecteezy.com',
      'upload.wikimedia.org',
      'tryhackme-badges.s3.amazonaws.com',
    ],
  },
};

module.exports = nextConfig;
  