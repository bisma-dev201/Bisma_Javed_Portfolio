import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/webp"],
  },
  async redirects() {
    return [{ source: "/projects/device-alfalah", destination: "/projects/alfalah", permanent: false }];
  },
};

export default nextConfig;
