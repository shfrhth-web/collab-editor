import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: false,

  // ✅ allow devices on your network
  allowedDevOrigins: ["10.99.236.9"],
};

export default nextConfig;