import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "c.pxhere.com",
      },
      {
        protocol: "https",
        hostname: "pxhere.com",
      },
      {
        protocol: "https",
        hostname: "upload.wikimedia.org",
      },
      {
        protocol: "https",
        hostname: "commons.wikimedia.org",
      },
      {
        protocol: "https",
        hostname: "www.easysign.com.br",
      },
      {
        protocol: "https",
        hostname: "vectorportal.com",
      },
    ],
  },
};

export default nextConfig;
