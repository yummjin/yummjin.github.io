import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  reactStrictMode: true,
  images: {
    unoptimized: true,
    domains: ["picsum.photos", "velog.velcdn.com"],
  },
};

export default nextConfig;
