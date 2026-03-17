import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ['@sm/servercode'],
  reactStrictMode: true,
};

export default nextConfig;
