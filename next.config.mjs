/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ['three'],
  devIndicators: {
    appIsrStatus: false,
    buildActivity: false
  },
};

export default nextConfig;
