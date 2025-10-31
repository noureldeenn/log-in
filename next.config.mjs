/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      {
        // Any request starting with /api will be proxied
        source: "/api/:path*",
        destination: "https://api-yeshtery.dev.meetusvr.com/v1/:path*", // backend target
      },
    ];
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
